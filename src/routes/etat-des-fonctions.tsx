import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleAlert, CircleCheck, CircleDashed, CircleX } from "lucide-react";
import { PageHero, SectionHeading, StatusPill } from "@/components/page-elements";
import { GITHUB_URL } from "@/lib/content";
import proofs from "@/lib/proofs.json";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/etat-des-fonctions")({
  staticData: { sitemap: true },
  head: () =>
    createPageHead(
      "Où en est chaque fonction d’OCNP — Essais datés",
      "Adhésion, don, événements, subventions : ce qui a été essayé sur une base Odoo neuve, avec la date, les réserves et ce qui reste à vérifier.",
      "/etat-des-fonctions",
    ),
  component: ProofsPage,
});

const statuses = {
  reussi: { label: "Essai réussi", Icon: CircleCheck, tone: "bg-secondary text-primary" },
  reserve: {
    label: "Réussi avec réserve",
    Icon: CircleAlert,
    tone: "bg-accent text-accent-foreground",
  },
  echec: { label: "En échec", Icon: CircleX, tone: "bg-muted text-muted-foreground" },
} as const;

const notTried = [
  "Le paiement en ligne et le prélèvement automatique",
  "Les droits de chaque rôle : bureau, trésorerie, bénévoles",
  "Le confort des écrans au quotidien, sur ordinateur et sur téléphone",
  "L’envoi des courriels et des relances",
  "La signature électronique",
  "Le bilan et le compte de résultat d’une association",
  "La sauvegarde et la restauration des données",
];

const sources = [
  {
    label: "Les essais rejoués sur GitHub",
    url: `${GITHUB_URL}actions/workflows/installation.yml`,
  },
  {
    label: "Le détail de chaque parcours essayé",
    url: `${GITHUB_URL}blob/main/distribution/scenarios.py`,
  },
  {
    label: "Le dernier rapport complet",
    url: `${GITHUB_URL}blob/main/distribution/resultats-installation.json`,
  },
];

function ProofsPage() {
  const succeeded = proofs.journeys.filter((journey) => journey.status !== "echec").length;
  const reserved = proofs.journeys.filter((journey) => journey.status === "reserve").length;
  const figures = [
    {
      value: `${proofs.modules.installed} sur ${proofs.modules.total}`,
      label: "modules ajoutés à Odoo s’installent sur une base neuve",
    },
    {
      value: `${succeeded} sur ${proofs.journeys.length}`,
      label: "parcours associatifs vont jusqu’au bout",
    },
    {
      value: String(reserved),
      label: `parcours ${reserved > 1 ? "demandent" : "demande"} encore une manipulation de plus`,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Preuves"
        title="Où en est chaque fonction ?"
        description={`Plutôt que des promesses, des essais datés. Voici ce qui a fonctionné le ${proofs.dateLabel}, sur une base Odoo Community 19 reconstruite à partir de rien.`}
        aside={<StatusPill />}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <dl className="grid gap-5 sm:grid-cols-3">
          {figures.map((figure) => (
            <div
              key={figure.label}
              data-reveal
              className="flex flex-col-reverse justify-end rounded-3xl border border-border bg-card p-6 sm:p-8"
            >
              <dt className="mt-3 text-sm leading-7 text-muted-foreground">{figure.label}</dt>
              <dd className="font-display text-4xl font-semibold tracking-[-0.035em] text-primary">
                {figure.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Parcours essayés"
            title="Du premier geste au résultat."
            description="Chaque parcours est joué par un programme, avec le compte administrateur, puis effacé. Il montre que l’enchaînement aboutit, pas que les écrans sont commodes."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {proofs.journeys.map((journey) => {
              const { label, Icon, tone } = statuses[journey.status as keyof typeof statuses];
              return (
                <li
                  key={journey.title}
                  data-reveal
                  className="rounded-3xl border border-border bg-card p-6"
                >
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${tone}`}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {label}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold">{journey.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{journey.text}</p>
                  {journey.note ? (
                    <p className="mt-3 border-l-2 border-primary/40 pl-3 text-sm leading-7">
                      {journey.note}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Pas encore essayé"
            title="Ce que ces essais ne disent pas."
            description="Rien de ce qui suit n’est vérifié à ce jour. La comptabilité proposée n’a pas non plus été validée par un expert-comptable."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {notTried.map((item) => (
              <li
                key={item}
                data-reveal
                className="flex gap-3 rounded-2xl border border-border bg-background p-5 text-sm leading-7"
              >
                <CircleDashed className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <SectionHeading
          eyebrow="Vérifier soi-même"
          title="Tout est public."
          description="Le code des essais et leurs résultats se consultent et se rejouent sur n’importe quel ordinateur équipé de Docker."
        />
        <ul className="mt-8 grid gap-3">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
              >
                {source.label}
                <span className="sr-only"> (nouvel onglet)</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <Link to="/contribuer/" className="button-primary mt-10">
          Aider à essayer la suite <ArrowRight className="size-4" />
        </Link>
      </section>
    </>
  );
}
