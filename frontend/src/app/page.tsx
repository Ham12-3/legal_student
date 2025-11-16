import Link from "next/link";

const overviewCards = [
  {
    title: "Tutor agent",
    description:
      "Ask doctrine questions and receive cited explanations plus human-style reasoning outlines.",
    href: "/learn",
  },
  {
    title: "Examiner agent",
    description:
      "Generate fact patterns, submit answers, and review rubric-based feedback with follow-ups.",
    href: "/practice",
  },
  {
    title: "Supervisor agent",
    description:
      "Upload drafts for partner-style review and track revision tasks in one workspace.",
    href: "/review",
  },
];

export default function HomePage() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Law Student / Junior Lawyer Copilot
        </p>
        <h2 className="text-3xl font-bold text-slate-900">
          Explainable training flows for doctrine mastery, exam practice, and
          partner-ready work.
        </h2>
        <p className="text-slate-600">
          This Next.js UI talks to the FastAPI backend described in{" "}
          <code>PLAN.md</code>, providing a scaffold for Tutor/Examiner/Supervisor
          agents backed by Gemini and Retrieval-Augmented Generation.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {overviewCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="rounded-2xl border border-slate-200 p-5 transition hover:border-brand-200 hover:shadow"
          >
            <h3 className="text-xl font-semibold text-slate-900">
              {card.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
            <span className="mt-4 inline-flex text-sm font-semibold text-brand-600">
              Open
            </span>
          </Link>
        ))}
      </div>
      <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-600">
        Backend base URL, Gemini key, and retrieval settings are configured via
        `.env.local`. Use the provided API helper in `src/lib/api.ts` to connect
        each page flow to FastAPI endpoints as they come online.
      </div>
    </section>
  );
}
