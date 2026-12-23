import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-primary uppercase">
      <span className="eyebrow-line h-px w-7 bg-primary" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div data-reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className={align === "center" ? "flex justify-center" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="font-display text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  aside,
  breadcrumb,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
  breadcrumb?: ReactNode;
  /** En-tête bas, pour les pages où l’outil doit être visible tout de suite. */
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/80">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div
        className={`relative mx-auto grid max-w-7xl px-5 sm:px-8 lg:grid-cols-[1fr_0.42fr] lg:items-end lg:px-12 ${compact ? "gap-6 py-8 sm:py-10" : "gap-12 py-16 sm:py-20 lg:py-24"}`}
      >
        <div className="hero-rise max-w-4xl">
          {breadcrumb}
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1
            className={`font-display leading-[1.04] font-semibold tracking-[-0.045em] text-balance ${compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}
          >
            {title}
          </h1>
          <p
            className={`max-w-2xl text-muted-foreground ${compact ? "mt-4 text-base leading-7" : "mt-7 text-lg leading-8"}`}
          >
            {description}
          </p>
        </div>
        {aside ? <div className="hero-rise-late lg:pb-1">{aside}</div> : null}
      </div>
    </section>
  );
}

export function StatusPill({ children = "OCNP 19 · En test interne" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-2 text-xs font-bold text-accent-foreground">
      <span className="status-glow size-2 rounded-full bg-brand-magenta" aria-hidden="true" />
      {children}
    </span>
  );
}
