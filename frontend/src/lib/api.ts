export type TutorRequest = {
  question: string;
  topic?: string;
  use_web_fallback?: boolean;
};

export type TutorResponse = {
  summary: string;
  human_reasoning: string[];
  citations: Array<{
    document_id: string;
    paragraph_id: string;
    text: string;
    url?: string;
  }>;
};

export type RetrievalResult = {
  document_id: string;
  paragraph_id: string;
  text: string;
  score: number;
};

export type FactPatternResponse = {
  fact_pattern: string;
  rubric: Array<{ criterion: string; weight: number; expectation: string }>;
};

export type GradingResponse = {
  overall_score: number;
  criterion_scores: Array<{ criterion: string; score: number; feedback: string }>;
  follow_ups: string[];
};

export type ReviewResponse = {
  summary: string;
  comments: Array<{
    id: string;
    section: string;
    comment: string;
    severity: string;
    status: string;
  }>;
};

export type ProgressSummary = {
  learner: string;
  mastery_by_topic: Record<string, number>;
  recent_attempts: string[];
  recommended_next_steps: string[];
};

const BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8000";

async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`${path} failed: ${res.status}`);
  }
  return res.json();
}

export async function callTutorEndpoint(
  payload: TutorRequest,
): Promise<TutorResponse> {
  return postJSON<TutorResponse>("/tutor/query", payload);
}

export async function searchRetrieval(
  query: string,
  k = 5,
): Promise<RetrievalResult[]> {
  const res = await postJSON<{ results: RetrievalResult[] }>("/retrieval/search", {
    query,
    k,
  });
  return res.results;
}

export async function generateExaminerPrompt(
  topic: string,
  time_limit_minutes?: number,
): Promise<FactPatternResponse> {
  return postJSON<FactPatternResponse>("/examiner/generate", {
    topic,
    time_limit_minutes,
  });
}

export async function submitExaminerAnswer(
  fact_pattern: string,
  answer: string,
): Promise<GradingResponse> {
  return postJSON<GradingResponse>("/examiner/grade", {
    fact_pattern,
    answer,
  });
}

export async function reviewDraft(
  title: string,
  draft_text: string,
): Promise<ReviewResponse> {
  return postJSON<ReviewResponse>("/supervisor/review", { title, draft_text });
}

export async function fetchProgressSummary(
  learner = "guest",
): Promise<ProgressSummary> {
  const res = await fetch(`${BASE_URL}/progress/summary?learner=${encodeURIComponent(learner)}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Progress endpoint failed: ${res.status}`);
  }
  return res.json();
}
