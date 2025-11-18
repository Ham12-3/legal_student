"use client";

import { useState } from "react";

import { TutorRequest, TutorResponse, callTutorEndpoint } from "@/lib/api";

export default function LearnPage() {
  const [question, setQuestion] = useState("Explain the duty of care in Caparo v Dickman.");
  const [topic, setTopic] = useState("Tort / negligence");
  const [result, setResult] = useState<TutorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useWeb, setUseWeb] = useState(true);

  const handleAsk = async (evt: React.FormEvent) => {
    evt.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload: TutorRequest = { question, topic, use_web_fallback: useWeb };
      const res = await callTutorEndpoint(payload);
      setResult(res);
    } catch (err) {
      setError((err as Error).message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-7">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="pill">Tutor</span>
          <span className="pill">Citations on by default</span>
          <span className="pill">Great for doctrine + hypos</span>
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">
            Ask the Tutor, see the steps, trust the citations.
          </h2>
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Blend RAG with reflective reasoning. The tutor returns a crisp summary, the human-style
            reasoning trail, and the exact passages pulled from your library.
          </p>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[1.05fr,0.95fr]">
        <form onSubmit={handleAsk} className="panel relative rounded-3xl p-5 lg:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                Prompt the tutor
              </p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Grounded answers with citations baked in.
              </h3>
            </div>
            <span className="pill">Live</span>
          </div>
          <div className="mt-4 space-y-4">
            <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
              Question
              <textarea
                className="input-base mt-2"
                rows={4}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Explain the duty of care owed by auditors in Caparo v Dickman..."
              />
            </label>
            <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
              Topic (optional)
              <input
                className="input-base mt-2"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Tort / negligence"
              />
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-400"
                checked={useWeb}
                onChange={(e) => setUseWeb(e.target.checked)}
              />
              Enable web fallback (adds URLs)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? "Thinking..." : "Ask tutor"}
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Retrieves, cites, and explains in one flow.
              </span>
            </div>
            {error && (
              <div className="rounded-2xl border border-red-200/80 bg-red-50/80 p-3 text-xs text-red-700 dark:border-red-800/60 dark:bg-red-950/60 dark:text-red-100">
                {error}. Make sure the backend is running on <code>http://localhost:8000</code>.
              </div>
            )}
          </div>
        </form>

        <div className="space-y-3">
          <div className="panel rounded-3xl p-5 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                How this works
              </span>
              <span className="pill">RAG + Gemini</span>
            </div>
            <ol className="mt-3 space-y-2">
              <li className="rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur dark:bg-white/5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300">
                  1. Embed and search
                </p>
                <p className="text-sm">Gemini embeddings find the closest paragraphs in your library.</p>
              </li>
              <li className="rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur dark:bg-white/5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300">
                  2. Constrain to sources
                </p>
                <p className="text-sm">Tutor receives the passages + question and is asked to stay grounded.</p>
              </li>
              <li className="rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur dark:bg-white/5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300">
                  3. Return the playbook
                </p>
                <p className="text-sm">You get a summary, the human reasoning outline, and citations.</p>
              </li>
            </ol>
          </div>
          <div className="rounded-3xl border border-dashed border-slate-200/80 bg-white/60 p-5 text-sm text-slate-600 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/50 dark:text-slate-200">
            <p className="font-semibold text-slate-800 dark:text-slate-100">Upgrade ideas</p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Stream tokens to render the summary in progress.</li>
              <li>Let users pin citations and export to outlines or drafts.</li>
              <li>Allow follow-up Q&A that keeps the same retrieved context.</li>
            </ul>
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="panel rounded-3xl p-5 text-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                  Summary
                </h3>
                <span className="pill">Generated</span>
              </div>
              <p className="mt-2 whitespace-pre-line text-base text-slate-800 dark:text-slate-100">
                {result.summary}
              </p>
            </div>
            {result.human_reasoning.length > 0 && (
              <div className="panel rounded-3xl p-5 text-sm">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                  How a human would reason
                </h3>
                <ol className="mt-3 space-y-2 text-slate-800 dark:text-slate-100">
                  {result.human_reasoning.map((step, idx) => (
                    <li key={step} className="rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur dark:bg-white/5">
                      <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/90 text-xs font-bold text-white shadow-sm">
                        {idx + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {result.citations.length > 0 && (
            <div className="panel rounded-3xl p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                  Citations
                </h3>
                <span className="pill">RAG context</span>
              </div>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {result.citations.map((c) => (
                  <li
                    key={`${c.document_id}-${c.paragraph_id}`}
                    className="rounded-2xl border border-white/60 bg-white/70 p-3 text-sm text-slate-800 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100"
                  >
                    <p className="mb-1 font-semibold text-slate-900 dark:text-slate-50">
                      {c.document_id} ¶{c.paragraph_id}
                    </p>
                    <p className="mb-2 text-slate-700 dark:text-slate-200">{c.text}</p>
                    {c.url ? (
                      <a
                        href={c.url}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-3 py-1 text-[12px] font-semibold text-white underline decoration-white/70 decoration-2 underline-offset-4 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-900"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open source
                        <span aria-hidden>↗</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-[12px] font-semibold text-slate-600 shadow-sm dark:bg-white/10 dark:text-slate-200">
                        No source URL provided
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
