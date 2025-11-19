"use client";

import { useState } from "react";

import {
  FactPatternResponse,
  GradingResponse,
  generateExaminerPrompt,
  submitExaminerAnswer,
} from "@/lib/api";

export default function PracticePage() {
  const [topic, setTopic] = useState("Preliminary injunctions");
  const [factPattern, setFactPattern] = useState<FactPatternResponse | null>(null);
  const [answer, setAnswer] = useState("");
  const [grade, setGrade] = useState<GradingResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (evt: React.FormEvent) => {
    evt.preventDefault();
    setLoading(true);
    setError(null);
    setGrade(null);
    try {
      const prompt = await generateExaminerPrompt(topic, 45);
      setFactPattern(prompt);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleGrade = async () => {
    if (!factPattern) return;
    setLoading(true);
    setError(null);
    try {
      const res = await submitExaminerAnswer(factPattern.fact_pattern, answer);
      setGrade(res);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-7 animate-fade-in">
      <header className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Examiner</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Timed practice</span>
          <span className="pill hover:scale-110 transition-all duration-300 cursor-default">Rubrics as guidance</span>
        </div>
        <div className="space-y-1">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Generate hypos, write fast, get rubric feedback.</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Rehearse exam calm with bespoke fact patterns. Submit answers for rubric-style scoring and
            follow-up prompts.
          </p>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.05fr,0.95fr]">
        <form onSubmit={handleGenerate} className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">Fact pattern</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Generate a hypo calibrated to your topic.</h3>
            </div>
            <span className="pill">45 min</span>
          </div>
          <div className="mt-4 space-y-3">
            <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
              Topic
              <input
                className="input-base mt-2"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Preliminary injunctions"
              />
            </label>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Generating..." : "Generate fact pattern"}
            </button>
            {error && (
              <div className="rounded-2xl border border-red-200/80 bg-red-50/80 p-3 text-sm text-red-700 dark:border-red-800/60 dark:bg-red-950/60 dark:text-red-200">
                {error}
              </div>
            )}
          </div>
        </form>

        {factPattern ? (
          <div className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Fact pattern</h3>
              <span className="pill">Rubric attached</span>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-slate-700 dark:text-slate-200">{factPattern.fact_pattern}</p>
            <div className="mt-4 space-y-2 rounded-2xl bg-white/60 p-4 shadow-sm backdrop-blur dark:bg-slate-900/60">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Rubric</h4>
              <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-200">
                {factPattern.rubric.map((item) => (
                  <li key={item.criterion} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/90 text-[11px] font-bold text-white">
                      {(item.weight * 100).toFixed(0)}%
                    </span>
                    <div>
                      <p className="font-semibold">{item.criterion}</p>
                      <p className="text-slate-600 dark:text-slate-300">{item.expectation}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200/80 bg-white/60 p-5 text-sm text-slate-600 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/50 dark:text-slate-200">
            <p className="font-semibold">Waiting for a fact pattern…</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">Generate above to see the hypo and rubric.</p>
          </div>
        )}
      </div>

      {factPattern && (
        <div className="panel rounded-3xl p-5 lg:p-6 hover:shadow-xl transition-all duration-500">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">Your answer</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Draft quickly, then submit for grading.</h3>
            </div>
            <span className="pill">Exam mode</span>
          </div>
          <div className="mt-3 space-y-3">
            <textarea
              className="input-base"
              rows={6}
              placeholder="Draft your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <button type="button" onClick={handleGrade} className="btn-primary" disabled={loading}>
              {loading ? "Grading..." : "Submit for grading"}
            </button>
          </div>
        </div>
      )}

      {grade && (
        <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="panel rounded-3xl p-5 lg:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Results</h3>
              <span className="pill">Score</span>
            </div>
            <p className="mt-2 text-sm text-slate-700 dark:text-emerald-100">Overall score: {grade.overall_score}</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-emerald-100">
              {grade.criterion_scores.map((c) => (
                <li key={c.criterion} className="rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur dark:bg-white/5">
                  <p className="font-semibold">
                    {c.criterion} — {c.score}
                  </p>
                  <p>{c.feedback}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-emerald-200/80 bg-emerald-50/90 p-5 shadow-lg shadow-emerald-200/60 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-50">
            <h4 className="text-sm font-semibold uppercase tracking-[0.14em]">Follow-ups</h4>
            {grade.follow_ups.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                {grade.follow_ups.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm">No follow-ups for this attempt.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
