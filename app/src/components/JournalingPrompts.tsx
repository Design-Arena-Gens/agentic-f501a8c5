"use client";

import { useMemo, useState } from "react";

type Prompt = {
  title: string;
  question: string;
  focus: "release" | "reframe" | "renew";
};

const PROMPTS: Prompt[] = [
  {
    title: "Release the Weight",
    question:
      "What is one memory I keep replaying that no longer deserves another rerun? What would it feel like to let it fade?",
    focus: "release",
  },
  {
    title: "Reframe the Lesson",
    question:
      "How did the version of me who stumbled help the version of me who is standing right now?",
    focus: "reframe",
  },
  {
    title: "Renew the Way Forward",
    question:
      "What is a single compassionate action I can take today that future me will thank me for?",
    focus: "renew",
  },
  {
    title: "Honor the Growth",
    question:
      "Which skill, boundary, or belief did I gain because of a moment I once called a mistake?",
    focus: "reframe",
  },
  {
    title: "Invite Compassion",
    question:
      "If a friend confessed the same regret I hold, what would I tell them? What stops me from offering myself the same grace?",
    focus: "release",
  },
  {
    title: "Celebrate the Restart",
    question:
      "What sign will remind me that I've laid the past down and chosen to begin again today?",
    focus: "renew",
  },
];

const focusStyles: Record<Prompt["focus"], string> = {
  release:
    "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-100 border-rose-200/70 dark:border-rose-400/40",
  reframe:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-100 border-indigo-200/70 dark:border-indigo-400/40",
  renew:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-100 border-emerald-200/70 dark:border-emerald-400/40",
};

export function JournalingPrompts() {
  const prompts = useMemo(() => PROMPTS, []);
  const [activeFocus, setActiveFocus] = useState<Prompt["focus"] | "all">(
    "all",
  );

  const filteredPrompts =
    activeFocus === "all"
      ? prompts
      : prompts.filter((prompt) => prompt.focus === activeFocus);

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-white/50 bg-white/85 p-8 shadow-[0_25px_65px_-35px_rgba(15,23,42,.35)] backdrop-blur-md dark:border-white/10 dark:bg-slate-900/50">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-200">
            Journal Studio
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-50">
            Prompts to anchor your restart
          </h3>
        </div>
        <nav className="flex gap-2">
          {(["all", "release", "reframe", "renew"] as const).map((focus) => (
            <button
              key={focus}
              type="button"
              onClick={() => setActiveFocus(focus)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition ${
                activeFocus === focus
                  ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                  : "border-slate-300/70 text-slate-500 hover:border-slate-400 hover:text-slate-800 dark:border-white/20 dark:text-slate-300 dark:hover:border-white/40 dark:hover:text-white"
              }`}
            >
              {focus}
            </button>
          ))}
        </nav>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {filteredPrompts.map((prompt) => (
          <li
            key={prompt.title}
            className={`flex h-full flex-col justify-between rounded-2xl border bg-white/70 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-white/5 ${focusStyles[prompt.focus]}`}
          >
            <span className="text-sm font-semibold uppercase tracking-widest">
              {prompt.title}
            </span>
            <p className="mt-2 text-base leading-6 text-slate-700 dark:text-slate-100">
              {prompt.question}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
