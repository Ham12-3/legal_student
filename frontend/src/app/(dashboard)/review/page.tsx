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
    <section className="space-y-4">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold">Review (Supervisor)</h2>
        <p className="text-slate-600">Upload or paste a draft for partner-style comments.</p>
      </header>
      <form onSubmit={handleReview} className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">
          Title
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Draft text
          <textarea
            className="mt-1 w-full rounded-lg border border-slate-300 p-3"
            rows={6}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          disabled={loading}
        >
          {loading ? "Reviewing..." : "Request review"}
        </button>
      </form>
      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {result && (
        <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <div>
            <h3 className="text-lg font-semibold">Summary</h3>
            <p className="text-slate-700">{result.summary}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Comments</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {result.comments.map((c) => (
                <li key={c.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{c.section}</span>
                    <span className="text-xs uppercase tracking-wide text-slate-500">
                      {c.severity} · {c.status}
                    </span>
                  </div>
                  <p className="mt-1">{c.comment}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
