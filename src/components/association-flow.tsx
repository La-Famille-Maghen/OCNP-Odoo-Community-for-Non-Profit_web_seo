import { useEffect, useRef, useState } from "react";
import { ArrowRight, FileSignature, HandHeart, Landmark, UsersRound } from "lucide-react";

const steps = [
  {
    icon: UsersRound,
    label: "Mobiliser",
    title: "Une équipe, plusieurs engagements",
    description:
      "Salariés, bénévoles, stagiaires et réserve civique : clarifier les missions et respecter le cadre de chaque personne.",
  },
  {
    icon: HandHeart,
    label: "Financer",
    title: "Des soutiens reliés à votre action",
    description:
      "Dons, adhésions et subventions : relier les engagements à leurs interlocuteurs, projets et échéances.",
  },
  {
    icon: Landmark,
    label: "Piloter",
    title: "Une comptabilité ancrée dans l’association",
    description:
      "Comptabilité complète et plan associatif annoncés pour OCNP 19, avec des procédures et états à valider.",
  },
  {
    icon: FileSignature,
    label: "Transmettre",
    title: "Des documents qui gardent leur contexte",
    description:
      "Conventions, signatures et pièces : retrouver la bonne information et faciliter la continuité de l’équipe.",
  },
];
export function AssociationFlow() {
  const [active, setActive] = useState(0);
  // Le parcours avance seul tant que personne n’a choisi d’étape.
  const [manual, setManual] = useState(false);
  const [inView, setInView] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const current = steps[active] ?? steps[0]!;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.4 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={panelRef}
      data-reveal
      data-playing={inView}
      className="flow-panel rounded-[2rem] border border-primary/20 bg-card p-6 sm:p-10"
    >
      <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
        Un même fil conducteur
      </p>
      <div
        className="relative mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
        role="group"
        aria-label="Explorer le parcours associatif"
      >
        {steps.map((step, index) => (
          <button
            key={step.label}
            type="button"
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
              setManual(true);
            }}
            className={`flow-step relative flex flex-col items-center gap-3 rounded-2xl border p-4 transition-all ${active === index ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-secondary" : "border-border bg-background text-primary hover:bg-secondary"}`}
          >
            <step.icon className="size-7" aria-hidden="true" />
            <span className="text-xs font-bold">{step.label}</span>
            {active === index && !manual ? (
              <span
                className="flow-progress"
                aria-hidden="true"
                onAnimationEnd={() => setActive((value) => (value + 1) % steps.length)}
              />
            ) : null}
            {index < 3 ? (
              <ArrowRight
                className="flow-arrow absolute top-1/2 -right-3 z-10 hidden size-4 rounded-full bg-card text-primary sm:block"
                aria-hidden="true"
              />
            ) : null}
          </button>
        ))}
      </div>
      {/* Les quatre textes occupent la même case : la hauteur ne change pas d’une étape à l’autre. */}
      <div className="mt-7 grid rounded-3xl bg-secondary/40 p-6">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className={`col-start-1 row-start-1 grid content-start items-start gap-5 sm:grid-cols-[3rem_minmax(0,1fr)] ${active === index ? "flow-detail" : "invisible"}`}
          >
            <step.icon className="size-10 text-primary" aria-hidden="true" />
            <div>
              <h3 className="font-display text-2xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Annonce vocale seulement après un choix, jamais pendant le défilement automatique. */}
      <p className="sr-only" aria-live="polite">
        {manual ? `${current.title}. ${current.description}` : ""}
      </p>
      <p className="mt-5 text-xs text-muted-foreground">
        Schéma de parcours illustratif, non capture du logiciel.
      </p>
    </div>
  );
}
