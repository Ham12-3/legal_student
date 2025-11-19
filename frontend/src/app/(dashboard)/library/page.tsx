"use client";

import { useState } from "react";

import { RetrievalResult, searchRetrieval } from "@/lib/api";

export default function LibraryPage() {
  const [query, setQuery] = useState("foreseeable damages");
  const [results, setResults] = useState<RetrievalResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (evt: React.FormEvent) => {
    evt.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await searchRetrieval(query, 5);
      setResults(res);
    } catch (err) {
      setError((err as Error).message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-7 animate-fade-in">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Library</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">RAG</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Pinpoint citations</span>
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Search the library and preview cited passages.</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Issue spot like a researcher. Queries run through retrieval to return the closest
            paragraphs with similarity scores.
          </p>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[0.9fr,1.1fr]">
        <form onSubmit={handleSearch} className="panel rounded-3xl p-5 lg:p-6 space-y-4 hover:shadow-xl transition-all duration-500">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">Search</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Query RAG for context passages.</h3>
            </div>
            <span className="pill">Top 5</span>
          </div>
          <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
            Query
            <input
              className="input-base mt-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="foreseeable damages"
            />
          </label>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Searching..." : "Search library"}
          </button>
          {error && (
            <div className="rounded-2xl border border-red-200/80 bg-red-50/80 p-3 text-sm text-red-700 dark:border-red-800/60 dark:bg-red-950/60 dark:text-red-200">
              {error}
            </div>
          )}
        </form>

        <div className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Results</h3>
            <span className="pill">Similarity</span>
          </div>
          <div className="mt-3 space-y-3">
            {results.map((r) => (
              <div
                key={`${r.document_id}-${r.paragraph_id}`}
                className="rounded-2xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {r.document_id} ¶{r.paragraph_id}
                  </p>
                  <span className="rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-white dark:bg-white/10">
                    score {r.score.toFixed(3)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{r.text}</p>
              </div>
            ))}
            {results.length === 0 && !loading && (
              <p className="rounded-2xl border border-dashed border-slate-200/80 bg-white/60 p-4 text-sm text-slate-600 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/50 dark:text-slate-200">
                No results yet. Try a query above.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
