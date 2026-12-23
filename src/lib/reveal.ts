/**
 * Apparition au défilement des éléments marqués `data-reveal`.
 *
 * La page prérendue reste entièrement visible sans JavaScript : seuls les éléments situés sous
 * l’écran sont masqués, après le chargement, puis révélés quand ils y entrent. Rien n’est masqué
 * si la personne a demandé moins d’animations.
 */
export function observeReveals(): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
    (element) => element.getBoundingClientRect().top >= window.innerHeight,
  );
  if (!targets.length) return () => {};

  const reset = (element: HTMLElement) => {
    element.removeEventListener("animationend", settle);
    element.style.removeProperty("--reveal-delay");
    delete element.dataset["revealState"];
  };

  // L’animation finie, l’élément retrouve ses transitions de survol.
  function settle(event: Event) {
    if (event.target === event.currentTarget) reset(event.currentTarget as HTMLElement);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      // Les éléments qui entrent ensemble apparaissent l’un après l’autre.
      let rank = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        // Animations en pause : l’élément est montré tel quel, sans rejouer à la reprise.
        if (document.documentElement.classList.contains("motion-paused")) {
          reset(element);
          continue;
        }
        element.addEventListener("animationend", settle);
        element.style.setProperty("--reveal-delay", `${Math.min(rank++, 5) * 90}ms`);
        element.dataset["revealState"] = "in";
      }
    },
    { rootMargin: "0px 0px -40px" },
  );

  for (const element of targets) {
    element.dataset["revealState"] = "pending";
    observer.observe(element);
  }

  return () => {
    observer.disconnect();
    targets.forEach(reset);
  };
}
