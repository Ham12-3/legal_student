# Legal Student Backend

FastAPI service that orchestrates retrieval, Gemini agent workflows, and analytics for the Law Student / Junior Lawyer Copilot.

## Quickstart
1. Create and activate a Python 3.10+ virtual environment.
2. Install dependencies:
   ```bash
   pip install -e .[dev]
   ```
3. Copy `.env.example` to `.env` and fill in secrets (Gemini API key, Postgres URL, Redis URL).
4. Run the development server:
   ```bash
   uvicorn app.main:app --reload
   ```
5. Visit `http://localhost:8000/health` to confirm the service is running.

## Project structure
```
app/
  api/          # FastAPI routers
  core/         # configuration, logging, dependencies
  services/     # retrieval, agents, learning logic
  models/       # SQLModel ORM entities
  schemas/      # Pydantic request/response models
docs/
  api.md        # Human-friendly API documentation
```

For a more detailed, “modern docs” style walkthrough of the backend endpoints and roadmap, see `docs/api.md`.
