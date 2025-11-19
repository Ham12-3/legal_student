"use client";

import { useState } from "react";

import { ReviewResponse, reviewDraft } from "@/lib/api";

export default function ReviewPage() {
  const [title, setTitle] = useState("Draft memo on injunction risk");
  const [draftText, setDraftText] = useState("Client seeks to enjoin competitor for trade secret use...");
  const [result, setResult] = useState<ReviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleReview = async (evt: React.FormEvent) => {
    evt.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await reviewDraft(title, draftText);
      setResult(res);
    } catch (err) {
      setError((err as Error).message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-7 animate-fade-in">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Supervisor</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Partner-style edits</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Track revisions</span>
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Drop in a draft, receive smart, actionable review.</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Give the Supervisor a working title and the draft text. You get a concise summary plus
            issue-by-issue comments with severity and status.
          </p>
        </div>
      </header>

      <form onSubmit={handleReview} className="panel rounded-3xl p-5 lg:p-6 space-y-4 hover:shadow-xl transition-all duration-500">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">Draft intake</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upload or paste text for review.</h3>
          </div>
          <span className="pill">Ready</span>
        </div>
        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
          Title
          <input
            className="input-base mt-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
          Draft text
          <textarea
            className="input-base mt-2"
            rows={6}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
          />
        </label>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Reviewing..." : "Request review"}
        </button>
        {error && (
          <div className="rounded-2xl border border-red-200/80 bg-red-50/80 p-3 text-sm text-red-700 dark:border-red-800/60 dark:bg-red-950/60 dark:text-red-200">
            {error}
          </div>
        )}
      </form>

      {result && (
        <div className="grid gap-4 lg:grid-cols-[1.05fr,0.95fr]">
          <div className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Summary</h3>
              <span className="pill">Supervisor</span>
            </div>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{result.summary}</p>
          </div>
          <div className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Comments</h3>
              <span className="pill">Severity + status</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
              {result.comments.map((c) => (
                <li
                  key={c.id}
                  className="rounded-2xl border border-white/60 bg-white/70 p-3 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{c.section}</span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                      {c.severity} · {c.status}
                    </span>
                  </div>
                  <p className="mt-2 text-slate-700 dark:text-slate-200">{c.comment}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
