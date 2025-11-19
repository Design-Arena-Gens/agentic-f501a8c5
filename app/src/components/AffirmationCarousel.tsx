"use client";

import { useEffect, useMemo, useState } from "react";

const ROTATE_INTERVAL = 7000;

const AFFIRMATIONS = [
  "Every sunrise is a new permission slip to begin again.",
  "I am the wisdom that bloomed from lessons I once feared.",
  "My past is a reference point, not my residence.",
  "I forgive the version of me who didn't know what I know now.",
  "Growth is the evidence that I honor every lesson I've lived.",
  "I can be worthy, imperfect, and evolving all at once.",
];

export function AffirmationCarousel() {
  const affirmations = useMemo(() => AFFIRMATIONS, []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % affirmations.length);
    }, ROTATE_INTERVAL);

    return () => clearInterval(id);
  }, [affirmations.length]);

  const goTo = (direction: "prev" | "next") => {
    setIndex((prev) => {
      if (direction === "next") {
        return (prev + 1) % affirmations.length;
      }
      return (prev - 1 + affirmations.length) % affirmations.length;
    });
  };

  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-slate-100 bg-white/90 p-8 shadow-[0_25px_65px_-35px_rgba(15,23,42,.35)] backdrop-blur-md dark:border-white/5 dark:bg-white/5">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-emerald-200/60 via-teal-200/40 to-sky-200/60 dark:from-emerald-500/15 dark:via-teal-500/15 dark:to-sky-500/15" />
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-200">
        Daily Affirmation
      </p>
      <blockquote className="mt-5 text-left text-2xl font-medium leading-snug text-slate-900 transition-all duration-500 dark:text-slate-50 sm:text-3xl">
        “{affirmations[index]}”
      </blockquote>
      <div className="mt-6 flex items-center justify-between text-sm font-medium text-slate-500 dark:text-slate-300">
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(affirmations.length).padStart(2, "0")}
        </span>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => goTo("prev")}
            className="rounded-full border border-slate-400/50 px-4 py-2 text-xs uppercase tracking-widest text-slate-600 transition hover:border-slate-600 hover:text-slate-900 dark:border-slate-300/40 dark:text-slate-200 dark:hover:border-slate-100 dark:hover:text-white"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => goTo("next")}
            className="rounded-full border border-transparent bg-slate-900 px-4 py-2 text-xs uppercase tracking-widest text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Forward
          </button>
        </div>
      </div>
    </div>
  );
}
