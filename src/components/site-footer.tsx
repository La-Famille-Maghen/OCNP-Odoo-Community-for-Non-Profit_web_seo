import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import {
  BASE_MENTION,
  CONTACT_EMAIL,
  GITHUB_URL,
  SECOND_NAME,
  SITE_REPOSITORY_URL,
  canonicalPath,
} from "@/lib/content";

const footerGroups = [
  {
    title: "Découvrir",
    links: [
      { to: "/projet", label: "Vision et principes" },
      { to: "/autres-projets", label: "Autres Projets" },
      { to: "/association", label: "La Famille Maghen" },
      { to: "/feuille-de-route", label: "État d’avancement" },
      { to: "/par-ou-commencer", label: "Par où commencer" },
      { to: "/etat-des-fonctions", label: "Ce qui a été essayé" },
      { to: "/gouvernance", label: "Gouvernance et licences" },
    ],
  },
  {
    title: "Fonctionnalités",
    links: [
      { to: "/fonctionnalites", label: "Vue d’ensemble" },
      { to: "/fonctionnalites/dons-adhesions", label: "Dons et adhésions" },
      { to: "/fonctionnalites/benevolat-stages", label: "Bénévolat et stages" },
      { to: "/fonctionnalites/subventions-partenariats", label: "Subventions" },
      { to: "/fonctionnalites/evenements-boutique", label: "Événements et boutique" },
      { to: "/fonctionnalites/finance-documents", label: "Finance et documents" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { to: "/architecture", label: "Architecture" },
      { to: "/documentation", label: "Documentation" },
      { to: "/securite", label: "Sécurité et données" },
      { to: "/ressources", label: "Sources et liens" },
      { to: "/faq", label: "Questions fréquentes" },
    ],
  },
] as const;

// Maillage entre les sites de l’association, pour ce site seulement : la distribution d’OCNP
// n’en cite aucun. Ordre commun à tous les sites.
const familySites = [
  { href: "https://maghen.org/", label: "La Famille Maghen" },
  { href: "https://e-photo-id-express.maghen.org/", label: "e-PhotoID Express" },
  { href: "https://lien-social.maghen.org/", label: "Lien Social" },
  { href: "https://afrik-digital.maghen.org/", label: "Afrik Digital" },
  { href: "https://accounts.maghen.org/", label: "Compte Maghen" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer mx-4 mt-8 mb-8 rounded-[2rem] border border-footer-line bg-footer text-footer-foreground sm:mx-8 sm:rounded-[2.5rem] lg:mx-12">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.95fr_0.8fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/img/ocnp-icone.webp"
                width={96}
                height={96}
                alt=""
                className="size-12 rounded-xl"
              />
              <span>
                <span className="block font-display text-2xl font-semibold tracking-tight">
                  OCNP
                </span>
                <span className="block text-xs text-footer-muted">
                  Odoo Community For Non Profit
                </span>
                <span className="block text-xs text-footer-muted">{SECOND_NAME}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-footer-muted">
              Un environnement de gestion intégré, libre et auto-hébergeable, {BASE_MENTION} et
              pensé pour les réalités des associations.
            </p>
            <p className="mt-5 text-xs leading-6 text-footer-muted">
              Un projet de La Famille Maghen
              <br />
              Laboratoire d’Innovation Familiale
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-footer-foreground underline decoration-brand-magenta underline-offset-4"
            >
              <Mail className="size-4" /> {CONTACT_EMAIL}
            </a>
          </div>
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="footer-title">{group.title}</h2>
              <ul className="mt-5 space-y-3.5">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={canonicalPath(link.to)} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-5 border-t border-footer-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/contribuer/" className="footer-link font-semibold">
            Devenir contributeur
          </Link>
          <Link to="/contact/" className="footer-link font-semibold">
            Nous contacter
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="footer-link inline-flex items-center gap-2 font-semibold"
          >
            <Github className="size-4" /> Projet OCNP <ArrowUpRight className="size-3" />
          </a>
          <a
            href={SITE_REPOSITORY_URL}
            target="_blank"
            rel="noreferrer"
            className="footer-link inline-flex items-center gap-2 font-semibold"
          >
            <Github className="size-4" /> Code du site <ArrowUpRight className="size-3" />
          </a>
        </div>
        <nav aria-labelledby="footer-sites" className="mt-10 border-t border-footer-line pt-7">
          <h2 id="footer-sites" className="footer-title">
            Les sites de La Famille Maghen
          </h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3.5">
            {familySites.map((site) => (
              <li key={site.href}>
                <a href={site.href} className="footer-link">
                  {site.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 flex flex-col gap-4 border-t border-footer-line pt-7 text-xs leading-6 text-footer-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 La Famille Maghen — Association loi 1901</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/mentions-legales/" className="hover:text-footer-foreground">
              Mentions légales
            </Link>
            <Link to="/confidentialite/" className="hover:text-footer-foreground">
              Confidentialité
            </Link>
            <span>OCNP n’est ni édité ni certifié par Odoo S.A.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
