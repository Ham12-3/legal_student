import Link from "next/link";

const overviewCards = [
  {
    title: "Tutor agent",
    description:
      "Ask doctrine questions with retrieved sources. Get cited answers and a human reasoning outline.",
    href: "/learn",
    accent: "from-brand-500 via-brand-600 to-indigo-700",
    tag: "Explainable",
    icon: "🔎",
  },
  {
    title: "Examiner agent",
    description:
      "Generate bespoke fact patterns, draft timed answers, and submit for rubric-style grading.",
    href: "/practice",
    accent: "from-emerald-500 via-teal-500 to-cyan-600",
    tag: "Active learning",
    icon: "⚡",
  },
  {
    title: "Supervisor agent",
    description:
      "Drop in a draft for line edits, issue spotting, and partner-grade next steps.",
    href: "/review",
    accent: "from-dusk-500 via-brand-600 to-slate-900",
    tag: "Draft ready",
    icon: "✨",
  },
];

export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.15fr,0.85fr]">
        <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-7 shadow-[0_18px_82px_-46px_rgba(31,41,55,0.7)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-[0_28px_90px_-50px_rgba(0,0,0,0.9)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(107,92,255,0.25),transparent_35%),radial-gradient(circle_at_90%_0%,rgba(34,211,238,0.18),transparent_32%)]" aria-hidden />
          <div className="relative space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="pill">2025 learning ops</span>
              <span className="pill">Retrieval + Gemini</span>
              <span className="pill">Human-in-the-loop</span>
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white">
                Elegant, explainable workflows for law students and junior lawyers.
              </h2>
              <p className="max-w-3xl text-base text-slate-600 dark:text-slate-300">
                The UI pairs with the FastAPI backend in <code>PLAN.md</code>. Tutor, Examiner, and
                Supervisor modes share one design system so you can plug in real retrieval, Gemini
                models, and analytics without rethinking UX.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/60 bg-white/70 p-4 text-sm text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                  Explainability
                </p>
                <p className="mt-2 text-sm">
                  Every answer keeps citations, human reasoning steps, and RAG context visible.
                </p>
              </div>
              <div className="rounded-2xl border border-white/60 bg-white/70 p-4 text-sm text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                  Iteration speed
                </p>
                <p className="mt-2 text-sm">
                  Swap flows in as the backend ships—no new wiring needed.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/learn" className="btn-primary">
                Start with Tutor
              </Link>
              <Link href="/practice" className="btn-ghost">
                Set up active learning
              </Link>
            </div>
          </div>
        </div>
        <div className="panel relative h-full overflow-hidden rounded-3xl p-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                  Connection
                </p>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Backend + keys</h3>
              </div>
              <span className="pill">FastAPI</span>
            </div>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-200">
              <p>
                Use `.env.local` to set <code>NEXT_PUBLIC_BACKEND_URL</code> and Gemini credentials.
                The API helper in <code>src/lib/api.ts</code> already handles fetch + JSON plumbing.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-slate-200/80 bg-white/60 p-4 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/50">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                    Tutor / Library
                  </p>
                  <p className="mt-1 text-sm">RAG-backed answers and paragraph search.</p>
                </div>
                <div className="rounded-2xl border border-dashed border-slate-200/80 bg-white/60 p-4 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/50">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                    Examiner / Supervisor
                  </p>
                  <p className="mt-1 text-sm">Fact patterns, grading, and draft review.</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-white/50 bg-white/60 p-4 text-xs text-slate-600 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
              Ready to swap in new endpoints? Keep the UI but adjust API helpers. Every page is ready
              for streaming or function-calling upgrades when you are.
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {overviewCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-5 shadow-[0_16px_70px_-46px_rgba(31,41,55,0.6)] backdrop-blur transition hover:-translate-y-1 hover:shadow-brand-200/50 dark:border-white/10 dark:bg-slate-900/70"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-80 transition duration-200 group-hover:opacity-100`} aria-hidden />
            <div className="relative space-y-3 text-white drop-shadow-[0_10px_18px_rgba(0,0,0,0.25)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                <span className="rounded-full bg-white/20 px-3 py-1 text-white">{card.tag}</span>
                <span>{card.icon}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="text-sm text-white/90">{card.description}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold">
                Open <span aria-hidden>↗</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
