"use client";

import { useState } from "react";

import { TutorRequest, TutorResponse, callTutorEndpoint } from "@/lib/api";

export default function LearnPage() {
  const [question, setQuestion] = useState("What is consideration in contract law?");
  const [topic, setTopic] = useState("Contracts");
  const [result, setResult] = useState<TutorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async (evt: React.FormEvent) => {
    evt.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload: TutorRequest = { question, topic };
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
    <section className="space-y-4">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold">Learn (Tutor)</h2>
        <p className="text-slate-600">
          Ask doctrine questions and receive cited explanations with a human reasoning outline.
        </p>
      </header>
      <form onSubmit={handleAsk} className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">
          Question
          <textarea
            className="mt-1 w-full rounded-lg border border-slate-300 p-3"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Topic (optional)
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 p-2"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Contracts"
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          disabled={loading}
        >
          {loading ? "Asking..." : "Ask Tutor"}
        </button>
      </form>
      {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {result && (
        <div className="space-y-3 rounded-2xl border border-slate-200 p-4">
          <div>
            <h3 className="text-lg font-semibold">Summary</h3>
            <p className="text-slate-700 whitespace-pre-line">{result.summary}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Human reasoning</h3>
            <ul className="list-disc space-y-1 pl-5 text-slate-700">
              {result.human_reasoning.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Citations</h3>
            <ul className="space-y-1 text-sm text-slate-700">
              {result.citations.map((c) => (
                <li key={`${c.document_id}-${c.paragraph_id}`}>
                  <span className="font-semibold">{c.document_id}</span> ¶{c.paragraph_id}: {c.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
