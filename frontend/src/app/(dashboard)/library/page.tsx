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
    <section className="space-y-4">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold">Library</h2>
        <p className="text-slate-600">Query the retrieval API for cited passages.</p>
      </header>
      <form onSubmit={handleSearch} className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">
          Query
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search library"}
        </button>
      </form>
      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <div className="space-y-2">
        {results.map((r) => (
          <div key={`${r.document_id}-${r.paragraph_id}`} className="rounded-xl border border-slate-200 p-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{r.document_id} ¶{r.paragraph_id}</p>
              <span className="text-xs text-slate-500">score {r.score}</span>
            </div>
            <p className="text-slate-700">{r.text}</p>
          </div>
        ))}
        {results.length === 0 && !loading && (
          <p className="text-sm text-slate-600">No results yet. Try a query above.</p>
        )}
      </div>
    </section>
  );
}
