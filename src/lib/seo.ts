import {
  canonicalPath,
  GITHUB_URL,
  SECOND_NAME,
  SHARE_IMAGE,
  SITE_URL,
  type PagePath,
} from "@/lib/content";

// Noms courts du fil d’Ariane ; le type impose d’en donner un à chaque page.
const pageLabels: Record<PagePath, string> = {
  "/": "Accueil",
  "/projet": "Le projet",
  "/association": "L’association",
  "/autres-projets": "Autres projets",
  "/fonctionnalites": "Fonctionnalités",
  "/fonctionnalites/dons-adhesions": "Dons et adhésions",
  "/fonctionnalites/benevolat-stages": "Bénévolat et stages",
  "/fonctionnalites/subventions-partenariats": "Subventions et partenariats",
  "/fonctionnalites/evenements-boutique": "Événements et boutique",
  "/fonctionnalites/finance-documents": "Finance et documents",
  "/architecture": "Architecture",
  "/securite": "Sécurité",
  "/feuille-de-route": "Feuille de route",
  "/etat-des-fonctions": "Où en est chaque fonction",
  "/par-ou-commencer": "Par où commencer",
  "/documentation": "Documentation",
  "/contribuer": "Contribuer",
  "/gouvernance": "Gouvernance",
  "/ressources": "Ressources",
  "/faq": "Questions fréquentes",
  "/contact": "Contact",
  "/mentions-legales": "Mentions légales",
  "/confidentialite": "Confidentialité",
};

// L’identifiant que donnent à l’association son site et ses autres sites.
const ORGANIZATION_ID = "https://maghen.org/#organization";

const breadcrumb = (path: PagePath): PagePath[] =>
  path.startsWith("/fonctionnalites/") ? ["/", "/fonctionnalites", path] : ["/", path];

export function createPageHead(
  title: string,
  description: string,
  path: PagePath = "/",
  jsonLd?: Record<string, unknown>,
) {
  const canonical = `${SITE_URL}${canonicalPath(path)}`;
  const structuredData =
    jsonLd ??
    (path === "/"
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": ORGANIZATION_ID,
              name: "La Famille Maghen",
              url: "https://maghen.org/",
              identifier: ["W343027898", "883931222"],
              logo: "https://maghen.org/assets/img/logo.webp",
              sameAs: [
                "https://www.data-asso.fr/annuaire/association/W343027898",
                "https://annuaire-entreprises.data.gouv.fr/etablissement/88393122200011",
                "https://www.facebook.com/people/La-Famille-Maghen/61590771001352/",
                "https://www.linkedin.com/company/la-famille-maghen/",
              ],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#site`,
              url: `${SITE_URL}/`,
              name: "OCNP — Odoo Community For Non Profit",
              alternateName: SECOND_NAME,
              inLanguage: "fr-FR",
              publisher: { "@id": ORGANIZATION_ID },
            },
            {
              "@type": "SoftwareApplication",
              name: "OCNP — Odoo Community For Non Profit",
              alternateName: SECOND_NAME,
              applicationCategory: "BusinessApplication",
              softwareVersion: "19",
              description,
              codeRepository: GITHUB_URL,
              author: { "@id": ORGANIZATION_ID },
            },
          ],
        }
      : {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: title,
              description,
              url: canonical,
              inLanguage: "fr-FR",
              isPartOf: { "@id": `${SITE_URL}/#site` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: breadcrumb(path).map((step, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: pageLabels[step],
                item: `${SITE_URL}${canonicalPath(step)}`,
              })),
            },
          ],
        });

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Une équipe associative réunie autour de ses outils" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  };
}
