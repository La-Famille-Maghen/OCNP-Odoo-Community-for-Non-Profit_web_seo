import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  Database,
  FileText,
  FolderKanban,
  HeartHandshake,
  UsersRound,
} from "lucide-react";
import { AssociationFlow } from "@/components/association-flow";
import { Eyebrow, SectionHeading, StatusPill } from "@/components/page-elements";
import { createPageHead } from "@/lib/seo";
import { BASE_MENTION, CATALOG_SIZE, GITHUB_URL, SECOND_NAME } from "@/lib/content";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    createPageHead(
      "OCNP — La gestion associative, libre et intégrée",
      "OCNP (Odoo Community for Non Profit) est un Outil Collaboratif Numérique Partagé, basé sur Odoo Community 19, pour la gestion des associations.",
    ),
  component: HomePage,
});

const challenges = [
  {
    icon: HeartHandshake,
    title: "Collecte et relations",
    text: "Dons ponctuels ou réguliers, cotisations et adhésions : rapprochez les informations qui font vivre votre association.",
  },
  {
    icon: UsersRound,
    title: "Bénévolat et activités",
    text: "Organisez missions, disponibilités, projets et événements tout en facilitant la transmission entre bénévoles.",
  },
  {
    icon: FolderKanban,
    title: "Pilotage et continuité",
    text: "Suivez subventions, documents et échéances dans des processus lisibles, plutôt que dans des fichiers dispersés.",
  },
];

const principles = [
  {
    icon: Blocks,
    title: "S’appuyer sur l’existant",
    text: "Le cœur d’Odoo Community d’abord, l’écosystème OCA ensuite, le développement spécifique en ultime recours.",
  },
  {
    icon: Database,
    title: "Garder la maîtrise",
    text: "Votre association choisit son infrastructure, ses accès, ses sauvegardes et le rythme de ses mises à jour.",
  },
  {
    icon: FileText,
    title: "Documenter avant de promettre",
    text: "Chaque fonction, dépendance et limite est vérifiée avant d’être présentée comme disponible.",
  },
];

// Captures de la base d'exemple (module ocnp_demo du dépôt principal), en 640 × 280 et 1280 × 560 pixels.
const screens = [
  {
    name: "dons",
    title: "Dons et cotisations",
    text: "Enregistrés avec les outils de vente d’Odoo : qui, quand et combien.",
    alt: "Liste de cinq dons et cotisations d’exemple avec leur auteur, leur date et leur montant",
  },
  {
    name: "missions",
    title: "Missions bénévoles",
    text: "À pourvoir, pourvues, terminées : l’équipe voit où il manque du monde.",
    alt: "Tableau de missions bénévoles d’exemple en trois colonnes : à pourvoir, pourvue et terminée",
  },
  {
    name: "evenements",
    title: "Événements publics",
    text: "La page du site où s’annoncent les rendez-vous de l’association.",
    alt: "Page web présentant trois événements d’exemple avec leur date et leur lieu",
  },
  {
    name: "partenariats",
    title: "Subventions et partenariats",
    text: "Chaque dossier avance d’une étape à l’autre, avec son montant.",
    alt: "Suivi de quatre dossiers d’exemple : nouveau, qualifié, proposition et gagné",
  },
];

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div
          className="dot-grid absolute -inset-y-5 -right-5 hidden w-1/2 opacity-45 lg:block"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-8 sm:px-8 sm:py-20 lg:grid-cols-[1.03fr_0.97fr] lg:px-12 lg:py-24">
          <div className="hero-rise">
            <StatusPill />
            <h1 className="mt-5 font-display text-[2.35rem] leading-[1.02] font-semibold tracking-[-0.05em] sm:mt-7 sm:text-6xl sm:text-balance lg:text-[4.35rem]">
              La gestion associative,{" "}
              <span className="gradient-text">réunie autour de l’essentiel.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8">
              {/* Un seul nœud de texte : découpée, la phrase bouge à l’arrivée des polices. */}
              {`OCNP (Odoo Community for Non Profit) est un ${SECOND_NAME} : libre, auto-hébergeable et ${BASE_MENTION}.`}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <Link to="/projet/" className="button-primary">
                Découvrir le projet <ArrowRight className="size-4" />
              </Link>
              <Link to="/contribuer/" className="button-secondary">
                Apporter mes compétences <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" /> Code source ouvert à terme
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" /> Sans redevance de licence
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" /> Données chez vous
              </span>
            </div>
          </div>

          <div className="hero-illustration relative mx-auto w-full max-w-[590px] lg:mx-0">
            <div className="illustration-halo" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-card shadow-2xl shadow-secondary/70">
              <img
                src="/img/ocnp-collaboration.webp"
                srcSet="/img/ocnp-collaboration-640.webp 640w, /img/ocnp-collaboration-960.webp 960w, /img/ocnp-collaboration.webp 1472w"
                sizes="(min-width: 1280px) 548px, (min-width: 1024px) 45vw, (min-width: 654px) 590px, calc(100vw - 2.5rem)"
                alt="Illustration d’une équipe associative réunie autour de ses dons, documents et projets"
                width={1472}
                height={1104}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 text-xs font-semibold text-muted-foreground">
                <span>Des outils reliés. Des équipes réunies.</span>
                <span className="rounded-full bg-secondary px-3 py-1.5 text-primary">OCNP 19</span>
              </div>
            </div>
            <div className="hero-label absolute -top-5 right-4 rounded-2xl border border-primary/15 bg-card px-4 py-3 shadow-lg shadow-secondary/50">
              <span className="block text-xs font-bold tracking-wider text-primary uppercase">
                Première sortie prévue
              </span>
              <span className="mt-1 block font-display text-xl font-semibold">T1 2027</span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Repères sur la vie associative"
        className="border-y border-border bg-card"
      >
        <div className="mx-auto grid max-w-7xl sm:grid-cols-3">
          {[
            { value: "OCNP 19", label: "Le même numéro que sa base Odoo Community 19" },
            {
              value: String(CATALOG_SIZE),
              label: "Familles de fonctions décrites dans le catalogue, avec leur origine",
            },
            {
              value: "4 niveaux",
              label: "Odoo Community, modules OCA, modules tiers gratuits et ajouts OCNP",
            },
          ].map((stat, index) => (
            <div
              key={stat.value}
              data-reveal="pop"
              className={`px-6 py-8 text-center sm:py-10 ${index > 0 ? "border-t border-border sm:border-t-0 sm:border-l" : ""}`}
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <p className="border-t border-border px-5 py-3 text-center text-xs text-muted-foreground">
          Une version en test interne. Une échéance prévisionnelle. Aucun téléchargement public
          stable annoncé.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeading
          eyebrow="Le besoin"
          title="Moins d’outils dispersés. Plus de continuité."
          description="OCNP ne remplace pas votre projet associatif. Il aide à structurer le quotidien, à limiter les ressaisies et à rendre les informations plus faciles à transmettre."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {challenges.map((item, index) => (
            <article
              key={item.title}
              data-reveal
              className="lift-card rounded-3xl border border-border bg-card p-7"
            >
              <div className="flex items-center justify-between">
                <span className="lift-icon inline-flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <item.icon className="size-6" />
                </span>
                <span className="font-display text-sm font-semibold text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-7 font-display text-2xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/fonctionnalites/" className="button-secondary">
            Explorer le périmètre fonctionnel <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <SectionHeading
            eyebrow="Aperçu"
            title="Le logiciel, écran par écran."
            description="Une base d’exemple : les écrans d’Odoo Community 19, sans habillage propre à OCNP, avec les données publiques de La Famille Maghen et des opérations inventées. Ils peuvent changer avant la publication."
          />
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {screens.map((screen) => (
              <figure key={screen.name} data-reveal>
                <a
                  href={`/img/captures/${screen.name}-1280.webp`}
                  className="block overflow-hidden rounded-2xl border border-border bg-background shadow-lg shadow-secondary/60"
                >
                  <img
                    src={`/img/captures/${screen.name}-1280.webp`}
                    srcSet={`/img/captures/${screen.name}-640.webp 640w, /img/captures/${screen.name}-1280.webp 1280w`}
                    sizes="(min-width: 1280px) 576px, (min-width: 768px) 46vw, calc(100vw - 2.5rem)"
                    alt={screen.alt}
                    width={1280}
                    height={560}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </a>
                <figcaption className="mt-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {screen.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{screen.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/par-ou-commencer/" className="button-primary">
              Par où commencer ? <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/etat-des-fonctions/"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary"
            >
              Ce qui a été essayé, et ce qui ne l’a pas été <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/25">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-12">
          <div>
            <SectionHeading
              eyebrow="Le parcours en images"
              title="De l’engagement à la continuité."
              description="Cliquez sur chaque étape pour explorer le quotidien associatif que les outils doivent soutenir."
            />
            <Link
              to="/fonctionnalites/"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary"
            >
              Tout le catalogue OCNP 19 <ArrowRight className="size-4" />
            </Link>
          </div>
          <AssociationFlow />
        </div>
      </section>

      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
          <div>
            <SectionHeading
              eyebrow="Notre cap"
              title="Un outil libre. Une organisation plus lisible."
              description="La valeur recherchée n’est pas seulement technique : elle est humaine et organisationnelle."
            />
            <blockquote
              data-reveal
              className="mt-8 border-l-2 border-primary pl-5 font-display text-xl leading-8 font-medium text-primary"
            >
              « Les associations doivent pouvoir choisir leur infrastructure, comprendre leurs
              outils et conserver la maîtrise de leurs données. »
            </blockquote>
          </div>
          <div className="grid gap-5 sm:grid-cols-3 lg:pt-14">
            {principles.map((item) => (
              <div key={item.title} data-reveal className="lift-card rounded-3xl bg-background p-6">
                <item.icon className="lift-icon size-6 text-primary" />
                <h3 className="mt-5 font-display text-xl leading-7 font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div
          data-reveal
          className="overflow-hidden rounded-[2rem] border border-footer-line bg-footer text-footer-foreground"
        >
          <div className="grid lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 sm:p-12 lg:p-14">
              <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                Transparence par principe
              </p>
              <h2 className="mt-5 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                Une première base réelle. Pas encore un produit fini.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-footer-muted">
                OCNP 19, basé sur Odoo Community 19, est en test interne. La distribution publique
                sera construite depuis le code, avec un exemple facultatif sans données privées et
                une documentation vérifiable.
              </p>
              <Link
                to="/feuille-de-route/"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-footer-foreground underline decoration-brand-magenta underline-offset-8"
              >
                Voir les étapes de publication <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="border-t border-footer-line p-8 sm:p-12 lg:border-t-0 lg:border-l">
              {[
                "Première sortie publique après validation",
                "Aucun téléchargement public stable",
                "Aucune donnée privée de LFM dans la distribution",
              ].map((text) => (
                <div
                  key={text}
                  data-reveal
                  className="flex gap-3 border-b border-footer-line py-4 last:border-0"
                >
                  <Check className="mt-0.5 size-5 shrink-0 text-brand-magenta" />
                  <span className="text-sm leading-6 text-footer-muted">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
        <div
          data-reveal
          className="grid gap-6 rounded-[2rem] border border-border bg-card p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-center"
        >
          <div>
            <Eyebrow>Un écosystème solidaire</Eyebrow>
            <h2 className="font-display text-3xl font-semibold">OCNP n’avance pas seul.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              Laboratoire d’Innovation Familiale, e-PhotoID Express et cadre d’accueil : découvrez
              les initiatives complémentaires de La Famille Maghen.
            </p>
          </div>
          <Link to="/autres-projets/" className="button-secondary">
            Autres Projets <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="cta-band border-t border-border bg-secondary/55">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div data-reveal className="max-w-2xl">
            <Eyebrow>Un projet collectif</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Votre expérience peut faire avancer OCNP.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Développement, tests, documentation, accessibilité, comptabilité ou retours d’usage :
              la contribution ne se limite pas au code.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/contribuer/" className="button-primary">
              Voir comment contribuer <ArrowRight className="size-4" />
            </Link>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="button-secondary">
              GitHub <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
