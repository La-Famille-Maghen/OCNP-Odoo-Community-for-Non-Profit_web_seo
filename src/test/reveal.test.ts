import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { observeReveals } from "@/lib/reveal";

let notify: (targets: Element[]) => void = () => {};

class FakeObserver {
  constructor(callback: IntersectionObserverCallback) {
    notify = (targets) =>
      callback(
        targets.map((target) => ({ target, isIntersecting: true }) as IntersectionObserverEntry),
        this as unknown as IntersectionObserver,
      );
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

// jsdom n’a pas de mise en page : la position de chaque élément est fixée à la main.
function block(top: number) {
  const element = document.createElement("div");
  element.setAttribute("data-reveal", "");
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
  document.body.append(element);
  return element;
}

describe("observeReveals", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", FakeObserver);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it("ne masque que les éléments situés sous l’écran", () => {
    const visible = block(100);
    const below = block(window.innerHeight + 200);

    observeReveals();

    expect(visible.dataset["revealState"]).toBeUndefined();
    expect(below.dataset["revealState"]).toBe("pending");
  });

  it("révèle en cascade puis rend l’élément à son état normal", () => {
    const first = block(2000);
    const second = block(2000);
    observeReveals();

    notify([first, second]);

    expect(first.dataset["revealState"]).toBe("in");
    expect(second.style.getPropertyValue("--reveal-delay")).toBe("90ms");

    second.dispatchEvent(new Event("animationend"));
    expect(second.dataset["revealState"]).toBeUndefined();
  });

  it("ne masque rien quand moins d’animations sont demandées", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const below = block(2000);

    observeReveals();

    expect(below.dataset["revealState"]).toBeUndefined();
  });

  it("montre sans animer quand les animations sont en pause", () => {
    document.documentElement.classList.add("motion-paused");
    const below = block(2000);
    observeReveals();

    notify([below]);

    expect(below.dataset["revealState"]).toBeUndefined();
    document.documentElement.classList.remove("motion-paused");
  });

  it("rend tout visible quand on l’arrête", () => {
    const below = block(2000);

    observeReveals()();

    expect(below.dataset["revealState"]).toBeUndefined();
  });
});
