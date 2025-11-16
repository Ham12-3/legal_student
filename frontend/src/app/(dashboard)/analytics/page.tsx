"use client";

import { useEffect, useState } from "react";

import { ProgressSummary, fetchProgressSummary } from "@/lib/api";

export default function AnalyticsPage() {
  const [summary, setSummary] = useState<ProgressSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProgressSummary()
      .then(setSummary)
      .catch((err) => setError((err as Error).message));
  }, []);

  return (
    <section className="space-y-4">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold">Analytics / Active Learning</h2>
        <p className="text-slate-600">Snapshot of mastery and recommended next steps.</p>
      </header>
      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {summary ? (
        <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <div>
            <h3 className="text-lg font-semibold">Mastery by topic</h3>
            <ul className="space-y-1 text-sm text-slate-700">
              {Object.entries(summary.mastery_by_topic).map(([topic, score]) => (
                <li key={topic} className="flex justify-between">
                  <span>{topic}</span>
                  <span className="font-semibold">{Math.round(score * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Recent attempts</h3>
            <ul className="list-disc space-y-1 pl-5 text-slate-700">
              {summary.recent_attempts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Recommended next steps</h3>
            <ul className="list-disc space-y-1 pl-5 text-slate-700">
              {summary.recommended_next_steps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="text-sm text-slate-600">Loading progress...</p>
      )}
    </section>
  );
}
