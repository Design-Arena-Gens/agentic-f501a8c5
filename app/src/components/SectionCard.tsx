import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  accent?: "sunrise" | "dusk";
};

const accentStyles: Record<NonNullable<SectionCardProps["accent"]>, string> = {
  sunrise:
    "from-orange-200/60 to-rose-200/60 dark:from-orange-500/20 dark:to-rose-500/20",
  dusk:
    "from-sky-200/60 to-violet-200/60 dark:from-sky-500/20 dark:to-violet-500/20",
};

export function SectionCard({
  title,
  eyebrow,
  children,
  accent = "sunrise",
}: SectionCardProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/50 bg-white/80 p-8 shadow-[0_25px_65px_-35px_rgba(15,23,42,.35)] backdrop-blur-md transition hover:-translate-y-1 hover:shadow-[0_35px_85px_-45px_rgba(15,23,42,.45)] dark:border-white/10 dark:bg-white/5">
      <div
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${accentStyles[accent]}`}
        aria-hidden
      />
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-200">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-200 sm:text-lg">
        {children}
      </div>
    </section>
  );
}
