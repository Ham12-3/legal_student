# Legal Student Frontend

Next.js App Router UI for the Law Student / Junior Lawyer Copilot. It talks to the FastAPI backend for Tutor/Examiner/Supervisor workflows.

## Quickstart
1. Ensure Node.js 20+ is installed.
2. From this folder run:
   ```bash
   npm install
   npm run dev
   ```
3. Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_BACKEND_URL`.
4. Visit `http://localhost:3000`.

## Structure
```
src/
  app/
    layout.tsx            # Shell with nav + providers
    page.tsx              # Landing dashboard
    (dashboard)/*         # Learn, Practice, Review, Library, Analytics routes
  components/             # Shared UI parts (nav, cards, tables)
  lib/                    # API helpers, type definitions
  styles/                 # Tailwind helpers if needed
```
