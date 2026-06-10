# AGENTS.md

## Cursor Cloud specific instructions

### Repository layout

Application code lives in `lawnquote-ai/`. The `main` branch may only contain `.gitignore`; the full Next.js app is on branch `cursor/build-lawn-quote-ai-mvp-with-nextjs-gpt-5.1-codex-9764` (or a descendant feature branch).

### Services

| Service | Port | Notes |
|---------|------|-------|
| PostgreSQL 16 | 5432 | Required for Prisma |
| Next.js dev server | 3000 | `npm run dev` from `lawnquote-ai/` |

### First-time database setup (one-time per VM)

Docker is not available in this Cloud VM by default. PostgreSQL is installed via `apt` instead of `docker compose`:

```bash
sudo service postgresql start
sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'postgres';"
sudo -u postgres psql -c "CREATE DATABASE lawnquote;"  # ignore error if exists
```

Alternatively, if Docker is installed: `cd lawnquote-ai && docker compose up -d`.

### Environment variables

Create `lawnquote-ai/.env` (not committed):

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/lawnquote"
NEXTAUTH_SECRET="dev-secret-change-me-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

After `.env` exists, sync the schema once: `cd lawnquote-ai && npm run db:push`.

### Running the app

```bash
sudo service postgresql start   # if not already running
cd lawnquote-ai
npm run dev
```

Open http://localhost:3000. Use a tmux session for long-running dev servers.

### Lint / build / tests

| Command | Location | Status |
|---------|----------|--------|
| `npm run lint` | `lawnquote-ai/` | ESLint, passes |
| `npm run build` | `lawnquote-ai/` | **Fails** — TypeScript error in `app/api/auth/[...nextauth]/route.ts` (`NextAuth` callable signature) |
| Automated tests | — | **None configured** (no test script in `package.json`) |

`npm run dev` works despite the production build failure.

### Verifying core functionality (API)

The quote API is the primary backend flow and works independently of the UI postcode form:

```bash
curl -s -X POST http://localhost:3000/api/quote/estimate \
  -H "Content-Type: application/json" \
  -d '{"postcode":"SW1A1AA"}'
```

Expected: JSON with `lawnAreaSqM: 42`, `estimatedPrice: 155`, and a placeholder `imageUrl`.

### Known UI issue

`app/quote/page.tsx` treats `searchParams` as a plain object, but Next.js 16 passes it as a `Promise`. Client navigation from the homepage postcode form therefore does not render a quote. Direct API calls and server-side quote generation via `generateQuote()` still work.

### Demo contractor credentials

Auto-seeded on first quote if no contractors exist: `demo@lawnquote.ai` / `password123`.
