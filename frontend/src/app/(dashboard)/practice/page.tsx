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
    <section className="space-y-4">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold">Practice (Examiner)</h2>
        <p className="text-slate-600">Generate a hypo and submit an answer for rubric-style feedback.</p>
      </header>
      <form onSubmit={handleGenerate} className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">
          Topic
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate fact pattern"}
        </button>
      </form>
      {factPattern && (
        <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <div>
            <h3 className="text-lg font-semibold">Fact pattern</h3>
            <p className="whitespace-pre-line text-slate-700">{factPattern.fact_pattern}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Rubric</h3>
            <ul className="space-y-1 text-sm text-slate-700">
              {factPattern.rubric.map((item) => (
                <li key={item.criterion}>
                  <span className="font-semibold">{item.criterion}</span> ({item.weight * 100}%): {item.expectation}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <textarea
              className="w-full rounded-lg border border-slate-300 p-3"
              rows={6}
              placeholder="Draft your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <button
              type="button"
              onClick={handleGrade}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              disabled={loading}
            >
              {loading ? "Grading..." : "Submit for grading"}
            </button>
          </div>
        </div>
      )}
      {grade && (
        <div className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <h3 className="text-lg font-semibold">Results</h3>
          <p className="text-slate-700">Overall score: {grade.overall_score}</p>
          <ul className="space-y-1 text-sm text-slate-700">
            {grade.criterion_scores.map((c) => (
              <li key={c.criterion}>
                <span className="font-semibold">{c.criterion}</span>: {c.score} — {c.feedback}
              </li>
            ))}
          </ul>
          {grade.follow_ups.length > 0 && (
            <div>
              <h4 className="font-semibold">Follow-ups</h4>
              <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                {grade.follow_ups.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
    </section>
  );
}
