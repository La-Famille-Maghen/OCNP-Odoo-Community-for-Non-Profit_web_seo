import { describe, expect, it } from "vitest";
import { answersToSearch, needs, parseAnswers, resultsFor, summaryOf } from "@/lib/diagnostic";
import { featureCatalog } from "@/lib/feature-catalog";
import proofs from "@/lib/proofs.json";

describe("Votre association en trois questions", () => {
  it("ne renvoie qu’à des entrées du catalogue et à des parcours qui existent", () => {
    const features = featureCatalog.map((item) => item.title);
    const journeys = proofs.journeys.map((journey) => journey.title);
    for (const need of needs) {
      expect(features).toEqual(expect.arrayContaining(need.features));
      expect(journeys).toEqual(expect.arrayContaining(need.journeys));
    }
  });

  it("présente chaque parcours essayé dans un besoin", () => {
    const covered = needs.flatMap((need) => need.journeys);
    expect(covered.sort()).toEqual(proofs.journeys.map((journey) => journey.title).sort());
  });

  it("relit le lien qu’il a produit", () => {
    const answers = { needs: ["adherents", "dons"], first: "dons", server: "nsp" as const };
    expect(parseAnswers(answersToSearch(answers))).toEqual(answers);
  });

  it("ignore ce qu’il ne reconnaît pas dans un lien", () => {
    const search = { besoins: "dons,inconnu,dons", priorite: "ventes", serveur: "peut-etre" };
    expect(parseAnswers(search)).toEqual({ needs: ["dons"], first: "", server: "" });
    expect(parseAnswers({})).toEqual({ needs: [], first: "", server: "" });
  });

  it("met la priorité en tête et ne promet rien pour ce qui n’est pas essayé", () => {
    const results = resultsFor({ needs: ["adherents", "ventes"], first: "ventes", server: "" });
    expect(results.map((result) => result.id)).toEqual(["ventes", "adherents"]);
    expect(results[0]?.status).toBe("non-essaye");
    expect(summaryOf(results)).toContain("2 besoins");
    expect(summaryOf(results)).toContain("1 pas encore essayé");
  });
});
