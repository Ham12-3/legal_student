# Law Student / Junior Lawyer Copilot – Architecture Plan

## Research validation
- **Local Hybrid Retrieval-Augmented Document QA** stresses that on-prem RAG keeps legal documents confidential while still answering complex queries, so our plan mirrors its hybrid retrieval strategies and privacy guarantees.[^1]
- **Hybrid Retrieval-Augmented Generation Agent for Trustworthy Legal QA in Judicial Forensics** underlines the need for citation-grounded answers and hallucination controls, informing our scoring, provenance, and evaluator subsystems.[^2]
- **LegalWiz: A Multi-Agent Generation Framework for Contradiction Detection in Legal Documents** illustrates how specialized agents collaborate on legal tasks, validating the Tutor/Examiner/Supervisor split we propose.[^3]
- **SAMVAD: A Multi-Agent System for Simulating Judicial Deliberation Dynamics in India** shows multi-agent deliberation improves legal reasoning depth; we borrow similar conversation-level memory and critique loops for memo reviews.[^4]

[^1]: https://arxiv.org/abs/2511.10297  
[^2]: https://arxiv.org/abs/2511.01668  
[^3]: https://arxiv.org/abs/2510.03418  
[^4]: https://arxiv.org/abs/2509.03793

---

## Platform goals
- Deliver explainable answers on case law, doctrine, and firm precedents with precise paragraph citations and “how a human would reason” walkthroughs.
- Provide practice experiences (fact patterns, rubric grading, partner-style memo review) powered by multi-agent Gemini workflows.
- Capture learner progress, blind spots, and rubric-level feedback to drive active-learning loops and personalized study plans.
- Respect data governance: isolate tenant/firm libraries, log retrieval provenance, and support on-prem deployment if required.

---

## High-level architecture
```
┌────────────────────────┐      ┌────────────────────────────┐
│ Next.js App Router     │      │ FastAPI backend (Python)   │
│ • Learn / Practice /   │◄────►│ • API Gateway (REST/WebSocket)
│   Review / Library UI  │      │ • Agent Orchestrators      │
│ • Auth, session, cache │      │ • Retrieval + Embeddings   │
└──────────┬─────────────┘      │ • Active Learning + Scoring│
           │                    └────────────┬───────────────┘
           │ GraphQL/REST                    │
           ▼                                 ▼
      Client state                   Postgres + pgvector
                                       │
                               Object storage (docs)
                                       │
                                 Gemini APIs
```

---

## Backend (Python / FastAPI)

### Service decomposition
- **Gateway**: FastAPI app exposing REST + WebSocket endpoints consumed by Next.js server actions. Handles auth (JWT/Supabase), rate limits, and request validation (Pydantic).
- **Agent orchestrators**: Encapsulate Tutor/Examiner/Supervisor logic (prompt templates, tools, response schema validation) using a light-weight state machine or LangGraph-like runner.
- **Retrieval service**: Wraps pgvector search, metadata filtering (jurisdiction, topic, date), and automatic citation packaging (paragraph IDs + source text).
- **Evaluation & scoring**: Houses rubric definitions, automated grading prompts, and double-checker flows (LLM vs deterministic checks).
- **Active-learning service**: Aggregates learner errors, identifies low-confidence sections, schedules follow-up exercises, and stores analytics.
- **Background workers**: Celery/RQ jobs for ingestion, embedding generation, scheduled retraining, and analytics backfills.

### Core modules & responsibilities
| Module | Purpose |
| --- | --- |
| `api/` | FastAPI routers (`/tutor`, `/examiner`, `/supervisor`, `/retrieval`, `/progress`). |
| `models/` | SQLModel/SQLAlchemy definitions for documents, citations, attempts, annotations, tenants, rubrics. |
| `retrieval/` | Chunking utilities, pgvector queries, hybrid BM25 + dense search, rerankers. |
| `agents/` | Prompt templates, tool interfaces (retriever, grader, citation extractor), state-machine orchestrators. |
| `learning/` | Active-learning heuristics (spaced repetition scheduling, difficulty tagging, knowledge tracing). |
| `ingest/` | PDF/Word parsers (Unstructured, textract), metadata extractors, asynchronous ingestion pipelines. |
| `telemetry/` | Structured logging, OpenTelemetry traces, prompt/result redaction, quality dashboards. |

### Data ingestion pipeline
1. **Acquisition**: Upload via admin UI or S3 drop; metadata includes jurisdiction, topic, confidentiality tier.
2. **Pre-processing**: Convert to text (Unstructured), clean headings, split into paragraphs/sentences with IDs.
3. **Embedding**: Call Gemini `text-embedding-004` in batches; store vectors in pgvector (embedding dimension 768) plus metadata row.
4. **Index updates**: Hybrid retrieval maintained via `pgvector` (dense) + `pgroonga`/`tsvector` (BM25). Warm caches for frequent docs.
5. **Quality checks**: Validate chunk length, detect PII, ensure citations map back to canonical reporter references.

### Retrieval & storage choices
- **Postgres + pgvector**: single source for structured data and embeddings (simplifies transactions, multi-tenant row-level security).
- **Object storage (S3/MinIO)**: retains original PDFs for download.
- **Cache**: Redis for retrieval results, conversation state, throttling counts.
- **Document similarity service**: Optionally integrate ColBERT reranker for improved citation accuracy on long cases.

### Agent orchestration
- **Tutor agent**: 
  - Tools: `retrieve(topic, k)`, `lookup_statute(section)`, `citation_formatter`.
  - Prompt enforces answer JSON: `{"summary": "...", "human_reasoning": [...], "citations": [{"source_id": "...", "paragraph": "..."}]}`
  - Post-processor verifies each citation maps to stored paragraph text.
- **Examiner agent**:
  - Generation phase: produce fact pattern + rubric keyed by IRAC elements.
  - Grading phase: compare student answer vs rubric; compute scores + follow-up tasks; uses critique agent for plausibility review.
- **Supervisor agent**:
  - Runs `retrieve` on user-specified matter types, reads memo, highlights issues, suggests edits (structured diff).
  - Multi-turn loops with “Partner Comments” -> “Associate Revision” interplay using conversation state persisted in Postgres JSONB.

### Active learning & analytics
- Knowledge tracing vector per learner (topic mastery 0–1). Update after each attempt (Bayesian Knowledge Tracing + rubric weight).
- Difficulty modeling: tag question templates with Bloom level, doctrine, complexity; adapt next tasks accordingly.
- Feedback ingestion: store human tutor overrides to refine prompts, build dataset for future fine-tuning.

### Security & compliance
- Tenant isolation with row-level security and encryption at rest.
- Audit log (immutable) for prompts, retrieved passages, outputs, and human overrides.
- PII scrubbing job flagged by ingestion stage; allow “restricted” docs only for authorized roles.
- Optional on-prem deployment by packaging FastAPI service + Postgres in Kubernetes with sealed secrets.

### Observability & QA
- Structured logs for each agent step (retrieval, prompt, eval) with hashed user IDs.
- Offline evaluation harness: golden set of doctrine questions, expected citations, and rubric outcomes to run nightly.
- Synthetic data generation for load tests (Examiner generating batches).
- Feature flags (e.g., `EXPLAIN_MODE`, `STRICT_CITATIONS`) toggled via config service.

---

## Frontend (Next.js, App Router)

### Design pillars
- **Pedagogical clarity**: always pair responses with citations, reasoning outlines, and rubric highlights.
- **Workspace continuity**: conversation + documents + notes persist across sessions.
- **Explainability-first UI**: toggles to show/hide reasoning, highlight retrieved passages inline, and inspect rubric criteria.

### Layout & navigation
- Global shell: left nav for `Learn`, `Practice`, `Review`, `Library`, `Analytics`, `Admin`.
- Top bar shows tenant, AI status, and context selector (course, seat, matter).
- Contextual drawers for citations and document previews.

### Key flows
1. **Learn (Tutor)**
   - Chat-style interface (client component) with streaming responses.
   - Accordion for “Human reasoning outline”.
   - Citation panel listing paragraphs; hover highlights relevant snippet (client fetch `GET /documents/{id}?paragraph=42`).
   - Quick actions: “Explain like an examiner”, “Generate hypo”, “Bookmark paragraph”.
2. **Practice (Examiner)**
   - Stepper UI: (a) Prompt generation view with fact pattern + timer; (b) Editor with Markdown/Quill support; (c) Results view showing rubric scores, inline comments, recommended follow-ups.
   - Scorecard component (radar or bar) for criteria (Issue/Rule/Application/Conclusion).
   - Feedback thread enabling user to ask follow-up about rubric decisions (calls `POST /examiner/followup`).
3. **Review (Supervisor)**
   - Document upload/selection + multi-pane diff (original vs annotated).
   - Comments timeline showing partner-style remarks with severity tags.
   - Accept/resolution workflow for each comment; status stored as tasks.
4. **Library**
   - Filterable list of cases/statutes with tags, preview, search via server actions hitting `/retrieval/search`.
   - Bookmark & annotation support; cite-to-memo copy button.
5. **Analytics / Active Learning**
   - Heatmap of mastery per topic.
   - Repetition queue showing scheduled drills and recommended readings.
   - Export progress PDF for sharing with mentors.

### UX details & components
- **Citation viewer**: sticky sidebar with scroll-sync, ability to expand context ±2 paragraphs.
- **Reasoning timeline**: horizontal steps (Issue -> Rule -> Application -> Conclusion) showing agent thought process (sanitized).
- **Rubric table**: matrix with criterion, weight, score, comment, references.
- **Memo diff view**: overlay partner comments with inline highlights (similar to Google Docs suggestions).
- **Notifications**: toasts for ingestion status, asynchronous grading completion (Examiner results may stream when ready).

### Frontend architecture
- App Router with server components fetching initial data (ensures SEO for doctrine guides).
- Client components for editors, chat, diff view; use React Query for caching + optimistic updates.
- Server actions wrap FastAPI endpoints; include retries + error parsing to surface structured validation errors.
- Authentication using NextAuth or Supabase Auth; tokens forwarded to FastAPI.
- Theming with Tailwind + Radix UI for accessibility; dark mode for long study sessions.

---

## Data & infrastructure
- **Environments**: `dev`, `staging`, `prod`, with isolated Postgres + storage buckets; feature flags toggled per env.
- **CI/CD**: GitHub Actions building both apps, running tests (pytest, Playwright), pushing Docker images to registry, deploying via Terraform to AWS/GCP or fly.io.
- **Secrets**: Manage via Doppler or AWS Secrets Manager; `.env.local` for Next.js (only consumed server-side) with `GEMINI_API_KEY`, `FASTAPI_URL`.
- **Queues & schedulers**: Redis-backed RQ for ingestion jobs, APScheduler for nightly eval, Celery beat for spaced-repetition scheduling.
- **Monitoring**: Prometheus + Grafana dashboards (LLM latency, retrieval hit ratio, rubric disagreement rate).

---

## Implementation roadmap
1. **Foundation (Week 1)**
   - Scaffold FastAPI project, set up Postgres/pgvector, implement health endpoints, minimal Next.js shell.
   - Connect to Gemini using env-driven API key, add secrets management.
2. **RAG Core (Weeks 2–3)**
   - Build ingestion CLI + pipeline storing 50 sample cases.
   - Implement retrieval service + Tutor endpoint with structured answers + citations.
   - Frontend Learn page consuming Tutor endpoint.
3. **Practice & Review (Weeks 4–5)**
   - Implement Examiner generation + grading loops, rubric models, progress tracking.
   - Build Practice UI w/ editor, timers, rubric breakdown.
   - Add Supervisor memo review endpoints + diff UI.
4. **Active Learning & Analytics (Weeks 6–7)**
   - Knowledge tracing model, spaced repetition scheduler, analytics dashboards.
   - Feedback loops for human override, telemetry dashboards.
5. **Hardening (Weeks 8+)**
   - Security review, tenant isolation, offline evaluation harness, doc ingestion admin UI.
   - Expand dataset, add optional LangChain wrappers if orchestration complexity grows.

---

## Outstanding questions
- Which identity provider (Supabase, Auth0, firm SSO) will we integrate first?
- Do we require offline/air-gapped deployment from day one (affects choice of Gemini vs Vertex AI vs on-prem models)?
- What volume of proprietary precedents is expected? Determines ingestion throughput + storage sizing.
- How strict do rubric approvals need to be (can Examiner auto-grade or must humans co-sign)?

This plan keeps the Python backend responsible for all AI-heavy lifting (RAG, agents, evaluation) while Next.js focuses on UX clarity, enabling us to iterate quickly yet remain compliant with legal-data expectations.
