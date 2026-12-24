import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { PageHero, StatusPill } from "@/components/page-elements";
import { ProofBadge } from "@/components/proof-badge";
import { GITHUB_URL, SITE_URL } from "@/lib/content";
import {
  answersToSearch,
  needs,
  parseAnswers,
  resultsFor,
  serverAnswers,
  summaryOf,
  type Answers,
  type ServerAnswer,
} from "@/lib/diagnostic";
import proofs from "@/lib/proofs.json";
import { createPageHead } from "@/lib/seo";

export const Route = createFileRoute("/par-ou-commencer")({
  staticData: { sitemap: true },
  validateSearch: z.object({
    besoins: z.string().optional().catch(undefined),
    priorite: z.string().optional().catch(undefined),
    serveur: z.string().optional().catch(undefined),
  }),
  head: () =>
    createPageHead(
      "Par où commencer avec OCNP — Votre association en trois questions",
      "Adhérents, dons, événements, bénévoles, comptabilité : voyez ce qui a été essayé pour votre association et quoi faire ensuite. Rien n’est envoyé.",
      "/par-ou-commencer",
    ),
  component: StartPage,
});

const guideUrl = `${GITHUB_URL}blob/main/distribution/README.md`;

const choice =
  "flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm leading-6 font-semibold has-checked:border-primary has-checked:bg-secondary";

function StartPage() {
  const routeSearch = Route.useSearch();
  const hydrated = useHydrated();
  const navigate = Route.useNavigate();
  // La page préconstruite n’a pas de paramètres : même état au premier affichage, puis le lien.
  const answers = parseAnswers(hydrated ? routeSearch : {});
  const [copied, setCopied] = useState<"" | "oui" | "non">("");

  const change = (next: Partial<Answers>) => {
    setCopied("");
    void navigate({
      search: answersToSearch({ ...answers, ...next }),
      replace: true,
      resetScroll: false,
    });
  };
  const toggle = (id: string, checked: boolean) =>
    change({
      needs: needs
        .map((need) => need.id)
        .filter((other) => (other === id ? checked : answers.needs.includes(other))),
    });

  const results = resultsFor(answers);
  const shared = Object.entries(answersToSearch(answers)).filter(([, value]) => value);
  const link = `${SITE_URL}/par-ou-commencer/?${new URLSearchParams(shared as [string, string][])}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied("oui");
    } catch {
      setCopied("non");
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Par où commencer"
        title="Votre association en trois questions"
        description="Cochez ce que vous faites : vous verrez ce qui a déjà été essayé, ce qui ne l’a pas été et quoi faire ensuite. Rien n’est envoyé ni enregistré."
        aside={<StatusPill />}
      />

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-20">
        <noscript>
          <p className="mb-8 rounded-2xl border border-border bg-card p-5 text-sm leading-7">
            Ce questionnaire a besoin de JavaScript. La liste complète reste consultable dans le{" "}
            <a href="/fonctionnalites/" className="font-semibold text-primary underline">
              catalogue des fonctions
            </a>
            .
          </p>
        </noscript>

        <form onSubmit={(event) => event.preventDefault()} className="grid gap-12">
          <fieldset>
            <legend className="font-display text-xl font-semibold">
              1. Que fait votre association ?
            </legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {needs.map((need) => (
                <label key={need.id} className={choice}>
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-primary"
                    checked={answers.needs.includes(need.id)}
                    onChange={(event) => toggle(need.id, event.target.checked)}
                  />
                  {need.label}
                </label>
              ))}
            </div>
          </fieldset>

          {answers.needs.length > 1 ? (
            <fieldset>
              <legend className="font-display text-xl font-semibold">
                2. Par quoi voulez-vous commencer ?
              </legend>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {needs
                  .filter((need) => answers.needs.includes(need.id))
                  .map((need) => (
                    <label key={need.id} className={choice}>
                      <input
                        type="radio"
                        name="priorite"
                        className="mt-1 size-4 accent-primary"
                        checked={answers.first === need.id}
                        onChange={() => change({ first: need.id })}
                      />
                      {need.label}
                    </label>
                  ))}
              </div>
            </fieldset>
          ) : null}

          <fieldset>
            <legend className="font-display text-xl font-semibold">
              {answers.needs.length > 1 ? "3." : "2."} Quelqu’un chez vous peut-il installer un
              logiciel sur un serveur ?
            </legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {serverAnswers.map((answer) => (
                <label key={answer.id} className={choice}>
                  <input
                    type="radio"
                    name="serveur"
                    className="mt-1 size-4 accent-primary"
                    checked={answers.server === answer.id}
                    onChange={() => change({ server: answer.id })}
                  />
                  {answer.label}
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <p role="status" className="mt-12 text-lg leading-8 font-semibold">
          {results.length
            ? summaryOf(results)
            : "Cochez au moins une activité pour voir le résultat."}
        </p>

        {results.length ? (
          <>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Essais du {proofs.dateLabel}, joués par un programme avec le compte administrateur sur
              une base neuve. Ils montrent qu’un enchaînement aboutit, pas que les écrans sont
              commodes.
            </p>
            <ol className="mt-8 grid gap-5">
              {results.map((result) => (
                <li key={result.id} className="rounded-3xl border border-border bg-card p-6">
                  <ProofBadge status={result.status} />
                  <h2 className="mt-4 font-display text-lg font-semibold">{result.label}</h2>
                  {result.journeys.map((journey) => (
                    <p key={journey.title} className="mt-2 text-sm leading-7 text-muted-foreground">
                      <strong className="text-foreground">{journey.title}.</strong> {journey.text}{" "}
                      {journey.note}
                    </p>
                  ))}
                  <p className="mt-3 text-sm leading-7">
                    Au catalogue :{" "}
                    {result.features.map((item) => `${item.title} (${item.origin})`).join(" ; ")}.
                  </p>
                  <Link
                    to={`${result.page}/` as "/fonctionnalites/"}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary"
                  >
                    Voir ces fonctions<span className="sr-only"> : {result.label}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>

            <NextStep server={answers.server} />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" className="button-secondary" onClick={copyLink}>
                {copied === "oui" ? <Check className="size-4" /> : <Copy className="size-4" />}
                Copier le lien de ce résultat
              </button>
              <span role="status" className="text-sm break-all">
                {copied === "oui" ? "Lien copié : envoyez-le à votre bureau." : null}
                {copied === "non" ? `Copie impossible, voici le lien : ${link}` : null}
              </span>
            </div>
          </>
        ) : null}
      </section>
    </>
  );
}

function NextStep({ server }: { server: ServerAnswer }) {
  if (!server) return null;
  return (
    <div className="mt-8 rounded-3xl border border-primary/30 bg-secondary p-6 sm:p-8">
      <h2 className="font-display text-lg font-semibold">Et maintenant ?</h2>
      <p className="mt-2 text-sm leading-7">
        {server === "oui"
          ? "Vous pouvez essayer dès maintenant sur un ordinateur équipé de Docker, avec une base d’exemple. C’est un essai, pas une installation à mettre en service."
          : server === "non"
            ? "Rien à installer pour l’instant : OCNP n’est pas encore proposé comme service prêt à l’emploi. Les essais pilotes sont une étape à venir ; vous pouvez déjà nous décrire votre structure et vos besoins."
            : "Envoyez ce résultat à la personne qui s’occupe de votre informatique : le guide d’essai lui dira ce qu’il faut."}
      </p>
      {server === "non" ? (
        <Link to="/contact/" className="button-primary mt-5">
          Décrire notre structure <ArrowRight className="size-4" />
        </Link>
      ) : (
        <a href={guideUrl} target="_blank" rel="noreferrer" className="button-primary mt-5">
          Le guide d’essai
          <span className="sr-only"> (nouvel onglet)</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
