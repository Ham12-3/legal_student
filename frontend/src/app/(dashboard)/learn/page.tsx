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
    <section className="w-full space-y-8 animate-fade-in">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">AI Tutor</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">RAG-Powered</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Citations Included</span>
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold">
            <span className="gradient-text">Learn with AI-Powered Citations</span>
          </h1>
          <p className="max-w-3xl text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Ask complex legal questions and receive comprehensive answers backed by retrieved sources, 
            complete with human-readable reasoning and full citations.
          </p>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.05fr,0.95fr]">
        <form onSubmit={handleAsk} className="card p-7 hover:shadow-xl transition-all duration-500">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:shadow-xl hover:shadow-brand-500/40">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Ask Your Question
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Get AI-powered answers with citations
                </p>
              </div>
            </div>
            <span className="pill">
              <span className="h-2 w-2 rounded-full bg-success-500 inline-block mr-1"></span>
              Ready
            </span>
          </div>

          <div className="space-y-5">
            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2 block">
                Your Question
              </span>
              <textarea
                className="input-base"
                rows={5}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Explain the duty of care owed by auditors in Caparo v Dickman..."
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2 block">
                Topic (Optional)
              </span>
              <input
                className="input-base"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Tort / Negligence, Contract Law"
              />
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-800/50 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/70 hover:border-brand-300 dark:hover:border-brand-500/50 hover:shadow-md transition-all duration-300 hover:scale-[1.01]">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-4 focus:ring-brand-500/20 cursor-pointer transition-all duration-200"
                checked={useWeb}
                onChange={(e) => setUseWeb(e.target.checked)}
              />
              <div className="flex-1">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 block">
                  Enable web search fallback
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Expand search with external sources if needed
                </span>
              </div>
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button 
                type="submit" 
                className="btn-primary" 
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {useWeb ? 'Searching web + RAG...' : 'Analyzing...'}
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Ask Tutor
                  </>
                )}
              </button>
              {!loading && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {useWeb ? '🌐 Web search enabled + RAG' : 'Powered by Gemini AI with RAG'}
                </span>
              )}
            </div>

            {error && (
              <div className="rounded-xl border border-red-300/80 bg-red-50/90 dark:border-red-800/60 dark:bg-red-950/60 p-4 flex items-start gap-3">
                <svg className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-red-900 dark:text-red-100 mb-1">Connection Error</p>
                  <p className="text-xs text-red-700 dark:text-red-200">
                    {error}. Make sure the backend is running on <code className="font-mono bg-red-100 dark:bg-red-900/50 px-1.5 py-0.5 rounded">http://localhost:8000</code>
                  </p>
                </div>
              </div>
            )}
          </div>
        </form>

        <div className="space-y-3">
          <div className="panel rounded-3xl p-5 text-sm text-slate-600 dark:text-slate-300 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                How this works
              </span>
              <span className="pill hover:scale-105 transition-transform duration-200">RAG + Gemini</span>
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
            <div className="panel rounded-3xl p-5 hover:shadow-xl transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Citations & Sources
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {result.citations.length} source{result.citations.length !== 1 ? 's' : ''} retrieved from RAG
                  </p>
                </div>
                <span className="pill hover:scale-105 transition-transform duration-200">RAG context</span>
              </div>
              <ul className="space-y-4">
                {result.citations.map((c, idx) => (
                  <li
                    key={`${c.document_id}-${c.paragraph_id}`}
                    className="group rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white/90 to-slate-50/80 dark:from-slate-800/90 dark:to-slate-900/80 dark:border-slate-700/60 p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white text-xs font-bold shadow-md flex-shrink-0">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-900 dark:text-slate-50 mb-1">
                          {c.document_id} <span className="text-brand-600 dark:text-brand-400">¶{c.paragraph_id}</span>
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-3">{c.text}</p>
                        {c.url ? (
                          <a
                            href={c.url}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/40 hover:-translate-y-0.5 hover:scale-105 active:scale-95"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            Open External Source
                          </a>
                        ) : (
                          <div className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-100/50 dark:bg-slate-800/50 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-400">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                            No External Link Available
                          </div>
                        )}
                      </div>
                    </div>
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
