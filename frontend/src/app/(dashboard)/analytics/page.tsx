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
    <section className="space-y-7 animate-fade-in">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Analytics</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Active learning</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Signals</span>
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Track mastery and nudge the next best action.</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Snapshot of your progress across topics plus a shortlist of recent attempts and suggested
            drills.
          </p>
        </div>
      </header>

      {error && (
        <div className="rounded-2xl border border-red-200/80 bg-red-50/80 p-3 text-sm text-red-700 dark:border-red-800/60 dark:bg-red-950/60 dark:text-red-200">
          {error}
        </div>
      )}

      {summary ? (
        <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Mastery by topic</h3>
              <span className="pill">Live</span>
            </div>
            <ul className="mt-3 space-y-3">
              {Object.entries(summary.mastery_by_topic).map(([topic, score]) => (
                <li key={topic} className="space-y-1">
                  <div className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-200">
                    <span className="font-semibold text-slate-900 dark:text-white">{topic}</span>
                    <span>{Math.round(score * 100)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/60 shadow-inner dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 via-brand-600 to-indigo-700"
                      style={{ width: `${Math.min(100, Math.round(score * 100))}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel rounded-3xl p-5 lg:p-6 space-y-4 hover:shadow-xl transition-all duration-500">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent attempts</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {summary.recent_attempts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recommended next steps</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-200">
                {summary.recommended_next_steps.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-slate-600 dark:text-slate-300">Loading progress...</p>
      )}
    </section>
  );
}
