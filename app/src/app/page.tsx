import { AffirmationCarousel } from "@/components/AffirmationCarousel";
import { JournalingPrompts } from "@/components/JournalingPrompts";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(255,125,104,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(14,165,233,0.25),_transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(255,255,255,0.1)_0%,rgba(15,23,42,0.45)_60%,rgba(30,41,59,0.9)_100%)]" />
      <main className="relative mx-auto flex max-w-5xl flex-col gap-16 px-6 pb-24 pt-32 sm:px-10 lg:px-12">
        <header className="flex flex-col gap-10 rounded-[40px] border border-white/10 bg-white/[0.04] p-10 shadow-[0_45px_95px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-sky-200">
            Begin Again
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Forgive the version of you who didn&apos;t know yet. Choose the one
            who is ready now.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            You are not your missteps. You are what rose afterward. This space
            is a dawn ritual for people who are learning to release the guilt,
            keep the lesson, and start again with softness.
          </p>
          <div className="flex flex-col gap-3 text-sm font-medium uppercase tracking-[0.35em] text-white/70 sm:flex-row">
            <span className="rounded-full border border-white/20 px-6 py-3 text-center">
              breathe
            </span>
            <span className="rounded-full border border-white/20 px-6 py-3 text-center">
              forgive
            </span>
            <span className="rounded-full border border-white/20 px-6 py-3 text-center">
              begin
            </span>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-8">
            <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-base leading-7 text-slate-200 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl sm:text-lg">
              <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Letter to the Self
              </p>
              <p className="mb-6">
                For the times you stayed silent when your voice could have held
                you. For the times you spoke when stillness would have saved
                you. Forgive yourself for trusting hearts that weren&apos;t
                ready to hold you. Forgive yourself for acting without the
                wisdom you now carry—because you could not have known better
                until you lived the lesson.
              </p>
              <p className="mb-6">
                Life is a series of classrooms. Growth happens when we stop
                turning soft warnings into life sentences. You don&apos;t have
                to serve time in guilt for every misstep. You serve time by
                evolving, changing, and choosing better in this sunrise.
              </p>
              <p className="mb-6">
                The past can&apos;t be rewritten, but today can be remixed.
                Every morning is an invitation to begin again. You are not the
                loop of your memories; you are the potential that woke up after
                the fall. You are the clarity that followed confusion. You are
                the peace on the other side of forgiveness.
              </p>
              <p>
                Release the belief that worthiness is earned through perfection.
                You have been worthy from the start—even when the ache said
                otherwise. Even when you mistook your becoming for failure.
                Breathe. Forgive. Begin.
              </p>
            </article>
            <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                How to Practice
              </p>
              <ul className="mt-6 space-y-5 text-base leading-7 text-slate-200 sm:text-lg">
                <li>
                  <span className="font-semibold text-white">1. Witness</span>{" "}
                  — Name the moment you keep replaying. Say it out loud so it no
                  longer hides inside you.
                </li>
                <li>
                  <span className="font-semibold text-white">2. Reframe</span>{" "}
                  — Ask what wisdom arrived because that moment existed.
                </li>
                <li>
                  <span className="font-semibold text-white">3. Release</span>{" "}
                  — Offer forgiveness to the version of you who didn&apos;t know
                  better.
                </li>
                <li>
                  <span className="font-semibold text-white">4. Renew</span>{" "}
                  — Choose one gentle action your future self will thank you
                  for. Then do it today.
                </li>
              </ul>
            </article>
          </div>
          <div className="flex flex-col gap-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Today&apos;s Check-In
              </p>
              <dl className="mt-6 space-y-5 text-base leading-7 text-slate-200 sm:text-lg">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                    Emotion to release
                  </dt>
                  <dd className="mt-1 text-2xl font-medium text-white">
                    Guilt you outgrew
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                    Strength that stayed
                  </dt>
                  <dd className="mt-1 text-2xl font-medium text-white">
                    The courage to evolve
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-400">
                    Intention for sunrise
                  </dt>
                  <dd className="mt-1 text-2xl font-medium text-white">
                    Begin with softness
                  </dd>
                </div>
              </dl>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Breath Pattern
              </p>
              <ol className="mt-6 space-y-4 text-base leading-7 text-slate-200 sm:text-lg">
                <li>
                  <span className="font-semibold text-white">Inhale 4</span> —
                  Welcome the light
                </li>
                <li>
                  <span className="font-semibold text-white">Hold 4</span> —
                  Honor the lesson
                </li>
                <li>
                  <span className="font-semibold text-white">Exhale 6</span> —
                  Release the sentence
                </li>
                <li>
                  Repeat for three rounds. Whisper, “I begin again.”
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <AffirmationCarousel />
          <JournalingPrompts />
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
              Remember This
            </p>
            <ul className="space-y-4 text-base leading-7 text-slate-200 sm:text-lg">
              <li>
                You are not the story you survived. You are the author writing
                the next chapter.
              </li>
              <li>
                Worthiness arrived with you. It never left, even when shame said
                otherwise.
              </li>
              <li>
                The moment you choose compassion, you stop living in the past
                tense.
              </li>
            </ul>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
              Evening Integration
            </p>
            <ul className="space-y-4 text-base leading-7 text-slate-200 sm:text-lg">
              <li>Notice one moment you chose differently. Name it out loud.</li>
              <li>Send grace to your younger self. Thank them for trying.</li>
              <li>
                Set one intention for tomorrow that aligns with who you&apos;re
                becoming.
              </li>
            </ul>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Lesson Ledger
              </p>
              <ul className="mt-6 space-y-6 text-base leading-7 text-slate-200 sm:text-lg">
                <li>
                  <span className="font-semibold text-white">Silence</span> was
                  a teacher that showed you the value of your own voice.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Misplaced trust
                  </span>{" "}
                  taught you how to build stronger boundaries without building
                  walls.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    Imperfect choices
                  </span>{" "}
                  helped you gather the clarity you now carry.
                </li>
                <li>
                  <span className="font-semibold text-white">Forgiveness</span>{" "}
                  is the bridge from regret to renewal. Cross it daily.
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Mantra
              </p>
              <p className="mt-6 text-3xl font-medium leading-tight text-white">
                “I am the strength that rose after the fall. I am the peace that
                arrived with forgiveness. I begin again, right here.”
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Self-Forgiveness Ritual
              </p>
              <ol className="mt-6 space-y-5 text-base leading-7 text-slate-200 sm:text-lg">
                <li>
                  Light a candle or imagine the first light touching your
                  windowsill.
                </li>
                <li>
                  Place your hand on your heart and apologize to yourself for
                  the times you abandoned your own knowing.
                </li>
                <li>
                  Whisper, “I forgive you for not knowing yet.” Repeat until it
                  feels true.
                </li>
                <li>
                  Close by naming one brave action you will take today to honor
                  your growth.
                </li>
              </ol>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Evening Reflection
              </p>
              <p className="mt-6 text-base leading-7 text-slate-200 sm:text-lg">
                “Today, I honored myself by…”<br />
                “Tomorrow, I will continue by…”<br />
                “I am proud of the courage it took to…”
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Words to Carry
              </p>
              <p className="mt-6 text-base leading-7 text-slate-200 sm:text-lg">
                Allow these truths to sit in your pocket: You don&apos;t have to
                redeem your worth through performance. You reclaim it by
                remembering it was never gone. Life will keep offering lessons.
                Let them refine you, not confine you.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Identity Statements
              </p>
              <ul className="mt-6 space-y-4 text-base leading-7 text-slate-200 sm:text-lg">
                <li>You are not your past. You are your potential.</li>
                <li>
                  You are the clarity that settled after confusion and the peace
                  that arrived after forgiveness.
                </li>
                <li>You have always been worthy, even in the becoming.</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                Daily Completion
              </p>
              <ol className="mt-6 space-y-4 text-base leading-7 text-slate-200 sm:text-lg">
                <li>Name one lesson you learned today.</li>
                <li>Thank the version of you who made it possible.</li>
                <li>
                  Rest knowing you get to begin again when the sun returns.
                </li>
              </ol>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-[0_35px_65px_-55px_rgba(148,163,184,0.7)] backdrop-blur-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-300">
                A Note for Tomorrow
              </p>
              <p className="mt-6 text-base leading-7 text-slate-200 sm:text-lg">
                Even when the past echoes loudly, your future is tuned to the
                sound of your next courageous choice. Keep walking toward it.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
