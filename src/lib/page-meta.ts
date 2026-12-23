// Titres et descriptions seuls : chaque route en a besoin dès le premier chargement, alors que
// le texte des pages (editorial-pages.ts) n’est chargé que sur les pages qui l’affichent.
import type { PagePath } from "./content";

export const pageMeta = {
  association: {
    path: "/association",
    seoTitle: "La Famille Maghen — Porteuse du projet OCNP",
    seoDescription:
      "Découvrez La Famille Maghen, son Laboratoire d’Innovation Familiale, ses trois piliers, ses cinq divisions et les autres projets solidaires qui entourent OCNP.",
  },
  architecture: {
    path: "/architecture",
    seoTitle: "Architecture OCNP — Odoo Community, OCA et extensions",
    seoDescription:
      "Comprenez l’architecture visée par OCNP : Odoo Community 19, absence de modification du cœur, modules OCA, dépendances et distribution reproductible.",
  },
  securite: {
    path: "/securite",
    seoTitle: "Sécurité OCNP — Données, hébergement et signalement",
    seoDescription:
      "Hébergement, droits d’accès, sauvegardes, RGPD, données d’exemple et signalement de vulnérabilités : découvrez les responsabilités liées à OCNP.",
  },
  documentation: {
    path: "/documentation",
    seoTitle: "Documentation OCNP — Prérequis, guides et glossaire",
    seoDescription:
      "Site statique sans compte : polices auto-hébergées, messages préparés dans votre navigateur. Traitements liés à GitHub Pages et aux e-mails.",
  },
  ressources: {
    path: "/ressources",
    seoTitle: "Ressources OCNP — Documentation, sources et études",
    seoDescription:
      "Accédez aux documents OCNP, à la documentation Odoo 19, aux dépôts OCA, aux registres de La Famille Maghen et aux études sur le numérique associatif.",
  },
  gouvernance: {
    path: "/gouvernance",
    seoTitle: "Gouvernance OCNP — Contributions, licences et décisions",
    seoDescription:
      "Découvrez la gouvernance d’OCNP, le rôle de La Famille Maghen, l’examen des contributions, la gestion des licences et l’indépendance par rapport à Odoo S.A.",
  },
  "mentions-legales": {
    path: "/mentions-legales",
    seoTitle: "Mentions légales — Site OCNP",
    seoDescription:
      "Consultez les mentions légales du site OCNP : éditeur La Famille Maghen, hébergement GitHub Pages, propriété intellectuelle et contact.",
  },
  confidentialite: {
    path: "/confidentialite",
    seoTitle: "Confidentialité — Site OCNP",
    seoDescription:
      "Données traitées par le site OCNP et par les courriels : base légale, durée de conservation, destinataires, vos droits et réclamation auprès de la CNIL.",
  },
  "dons-adhesions": {
    path: "/fonctionnalites/dons-adhesions",
    seoTitle: "Dons et adhésions avec OCNP — Parcours étudiés",
    seoDescription:
      "Dons ponctuels et réguliers, cotisations, renouvellements et relation donateurs : découvrez les parcours étudiés par OCNP et leurs limites de validation.",
  },
  "benevolat-stages": {
    path: "/fonctionnalites/benevolat-stages",
    seoTitle: "Bénévolat et stages avec OCNP — Missions et conventions",
    seoDescription:
      "Missions bénévoles, disponibilités, projets, stages, conventions et bilans : explorez les scénarios et limites étudiés par OCNP.",
  },
  "subventions-partenariats": {
    path: "/fonctionnalites/subventions-partenariats",
    seoTitle: "Subventions et partenariats avec OCNP — Suivi étudié",
    seoDescription:
      "Demandes de subvention, échéances, partenaires, versements, projets et justificatifs : découvrez le parcours de pilotage étudié par OCNP.",
  },
  "evenements-boutique": {
    path: "/fonctionnalites/evenements-boutique",
    seoTitle: "Événements et boutique avec OCNP — Parcours étudiés",
    seoDescription:
      "Événements, inscriptions, billetterie, ventes et boutique associative : découvrez les scénarios OCNP, leurs dépendances et leurs limites.",
  },
  "finance-documents": {
    path: "/fonctionnalites/finance-documents",
    seoTitle: "Finance, documents et signature avec OCNP — Limites",
    seoDescription:
      "Comptabilité associative, analytique, pièces, documents et signature électronique : découvrez les pistes OCNP et les validations indispensables.",
  },
} as const satisfies Record<string, { path: PagePath; seoTitle: string; seoDescription: string }>;
