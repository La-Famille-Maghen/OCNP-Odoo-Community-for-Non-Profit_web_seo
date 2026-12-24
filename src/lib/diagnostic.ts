// « Votre association en trois questions » : chaque besoin renvoie à des entrées du catalogue et à des
// parcours réellement essayés. Les titres sont vérifiés par les tests : un renommage les fait échouer.
import type { PagePath } from "./content";
import { featureCatalog } from "./feature-catalog";
import proofs from "./proofs.json";

export type Need = {
  id: string;
  label: string;
  journeys: string[];
  features: string[];
  page: PagePath;
};

export const needs: Need[] = [
  {
    id: "adherents",
    label: "Nous avons des adhérents et des cotisations",
    journeys: ["Adhésion et cotisation"],
    features: ["Contacts et répertoire partagé", "Adhésions communautaires"],
    page: "/fonctionnalites/dons-adhesions",
  },
  {
    id: "dons",
    label: "Nous recevons des dons",
    journeys: ["Don", "Don régulier"],
    features: ["Dons et collecte associative", "Dons et cotisations récurrents"],
    page: "/fonctionnalites/dons-adhesions",
  },
  {
    id: "evenements",
    label: "Nous organisons des événements",
    journeys: ["Événements"],
    features: ["Événements, inscriptions et billetterie", "Site web et portail"],
    page: "/fonctionnalites/evenements-boutique",
  },
  {
    id: "ventes",
    label: "Nous vendons des articles",
    journeys: [],
    features: [
      "Commerce en ligne",
      "Point de vente et boutique physique",
      "Stocks, inventaires et livraisons",
    ],
    page: "/fonctionnalites/evenements-boutique",
  },
  {
    id: "benevoles",
    label: "Nous comptons sur des bénévoles",
    journeys: ["Missions bénévoles"],
    features: [
      "RH : salariés, bénévoles, stagiaires, réserve civique",
      "Accueil et cadre d’engagement",
    ],
    page: "/fonctionnalites/benevolat-stages",
  },
  {
    id: "subventions",
    label: "Nous demandons des subventions",
    journeys: ["Subventions"],
    features: ["Subventions et partenariats associatifs", "Projets, tâches et activités"],
    page: "/fonctionnalites/subventions-partenariats",
  },
  {
    id: "comptabilite",
    label: "Nous tenons une comptabilité",
    journeys: ["Rapprochement bancaire"],
    features: [
      "Comptabilité complète et plan associatif",
      "Relevés et rapprochement bancaires",
      "Notes de frais",
    ],
    page: "/fonctionnalites/finance-documents",
  },
  {
    id: "aide",
    label: "Nous recevons des demandes d’aide",
    journeys: ["Demandes d’aide"],
    features: ["Assistance et demandes"],
    page: "/fonctionnalites",
  },
  {
    id: "documents",
    label: "Nous rangeons et partageons des documents",
    journeys: ["Documents"],
    features: ["Gestion documentaire DMS", "Base documentaire"],
    page: "/fonctionnalites/finance-documents",
  },
];

export const serverAnswers = [
  { id: "oui", label: "Oui" },
  { id: "non", label: "Non" },
  { id: "nsp", label: "Je ne sais pas" },
] as const;

export type ServerAnswer = (typeof serverAnswers)[number]["id"] | "";
export type Answers = { needs: string[]; first: string; server: ServerAnswer };
/** Les réponses telles qu’elles voyagent dans l’adresse de la page. */
export type AnswersSearch = {
  besoins?: string | undefined;
  priorite?: string | undefined;
  serveur?: string | undefined;
};

/** Lit un lien partagé ; tout ce qui n’est pas reconnu est ignoré. */
export function parseAnswers(search: AnswersSearch): Answers {
  const asked = (search.besoins ?? "").split(",");
  const chosen = needs.filter((need) => asked.includes(need.id)).map((need) => need.id);
  const first = chosen.find((id) => id === search.priorite) ?? "";
  const server = serverAnswers.find((answer) => answer.id === search.serveur)?.id ?? "";
  return { needs: chosen, first, server };
}

export function answersToSearch({ needs: chosen, first, server }: Answers): AnswersSearch {
  return {
    besoins: chosen.length ? chosen.join(",") : undefined,
    priorite: chosen.includes(first) ? first : undefined,
    serveur: server || undefined,
  };
}

export type NeedStatus = "reussi" | "reserve" | "echec" | "non-essaye";

/** Résultats des besoins cochés, la priorité en tête. */
export function resultsFor({ needs: chosen, first }: Answers) {
  return needs
    .filter((need) => chosen.includes(need.id))
    .sort((a, b) => Number(b.id === first) - Number(a.id === first))
    .map((need) => {
      const journeys = proofs.journeys.filter((journey) => need.journeys.includes(journey.title));
      const features = featureCatalog.filter((item) => need.features.includes(item.title));
      // Le besoin vaut ce que vaut son parcours le moins abouti.
      const status: NeedStatus = !journeys.length
        ? "non-essaye"
        : ((["echec", "reserve"] as const).find((level) =>
            journeys.some((journey) => journey.status === level),
          ) ?? "reussi");
      return { ...need, journeys, features, status };
    });
}

export function summaryOf(results: ReturnType<typeof resultsFor>): string {
  const count = (status: NeedStatus) => results.filter((result) => result.status === status).length;
  const parts = [
    [count("reussi"), "essayé jusqu’au bout", "essayés jusqu’au bout"],
    [count("reserve"), "réussi avec une réserve", "réussis avec une réserve"],
    [count("echec"), "en échec", "en échec"],
    [count("non-essaye"), "pas encore essayé", "pas encore essayés"],
  ] as const;
  const total = `${results.length} ${results.length > 1 ? "besoins" : "besoin"}`;
  const detail = parts
    .filter(([n]) => n > 0)
    .map(([n, one, many]) => `${n} ${n > 1 ? many : one}`)
    .join(", ");
  return `${total} : ${detail}.`;
}
