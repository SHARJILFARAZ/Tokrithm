# Tokrithm — LLM Cost Optimizer

Tokrithm is a free planning tool for engineering leads and founders who want to understand and reduce LLM API spend across multiple workloads. It combines editable workload intake, optional structured AI extraction, deterministic cost optimization, evidence-linked model comparisons, and shareable savings reports.

> **Status:** Local MVP implementation; CI workflow is included, but public deployment and production integrations are not yet verified. Before submitting, the owner must configure and verify Supabase, Resend, a server-side LLM key, production deployment, screenshots, demo video, real customer conversations, and their actual six-day build log. Do not claim those are complete until verified.

## Screenshots and demo

Add at least three genuine screenshots from the deployed application before submission:

- `docs/screenshots/01-landing.png` — landing page
- `docs/screenshots/02-workload-builder.png` — multi-line workload builder
- `docs/screenshots/03-results.png` — cost breakdown and recommendations

Demo video: **[ADD YOUR RECORDED DEMO URL]**. Do not submit a placeholder as if it were a recording.

## Live application

- GitHub repository: https://github.com/SHARJILFARAZ/Tokrithm
- Last-known Render URL from the project handoff: https://tokrithm.onrender.com
- API health: `https://tokrithm.onrender.com/api/health`
- Public report: `https://tokrithm.onrender.com/r/<report-id>`

**Release owner must re-open the live URL and confirm the latest commit is deployed before submission; this source audit did not perform a live deployment check.**

## CI

GitHub Actions runs `npm ci`, typecheck, lint, unit tests, and the production build for pushes and pull requests targeting `main`. A green CI run must be confirmed in the repository before submission.

## Quick start

Requirements: Node.js 20+, npm.

```bash
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`. The Vite development server serves the React app; Express runs on port 8787. For local development, configure Vite proxy if using a separate API origin, or set up a reverse proxy. In production, Express serves the built frontend and same-origin API. `/r/:id` and `/report/:id` also receive server-generated Open Graph/Twitter metadata before the SPA loads the saved report.

```bash
npm run typecheck
npm test
npm run build
npm run start
```

### Environment variables

| Variable | Required for | Notes |
|---|---|---|
| `PORT` | API | Defaults to 8787 |
| `APP_URL` | API | Public frontend origin; used in email/share URLs |
| `OPENAI_API_KEY` | AI intake | Server only; never expose to Vite |
| `OPENAI_BASE_URL` | AI intake | Groq-compatible endpoint: `https://api.groq.com/openai/v1` |
| `OPENAI_MODEL` | AI intake | For Groq, use `openai/gpt-oss-120b`; must support JSON object output |
| `DAILY_LLM_BUDGET_USD` | AI intake | Estimated daily cap; defaults to $5 and is hard-clamped to a maximum of $5 in code |
| `MAX_INTAKE_CHARS` | AI intake | Defaults to 4,000; code clamps the maximum to 4,000 |
| `LLM_INPUT_PRICE_PER_MILLION` | AI budget reservation | Set to the configured intake model input price |
| `LLM_OUTPUT_PRICE_PER_MILLION` | AI budget reservation | Set to the configured intake model output price (Groq GPT-OSS 120B default: 0.71) |
| `LLM_MAX_COMPLETION_TOKENS` | AI intake | Completion budget; default 8,000, capped at 8,000; budget reservation includes this amount |
| `SUPABASE_URL` | Leads/reports | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Leads/reports | Server-only service-role key; never commit it |
| `RESEND_API_KEY` | Email | Optional until transactional email is configured |
| `EMAIL_FROM` | Email | Verified sender identity in Resend |

### Email setup

See [`AI_AND_EMAIL_SETUP.md`](./AI_AND_EMAIL_SETUP.md) for Resend account, verified-domain DNS, API key, sender, local test, and deployment steps. Email is not considered verified until a real message arrives in a test inbox.

### Supabase setup

Run `supabase.sql` in the Supabase SQL editor. It creates report/lead tables and an atomic daily LLM budget reservation function. AI intake remains disabled unless this durable budget store is configured. Add the project URL and service-role key to the API host's environment. The service-role key bypasses RLS, so it must remain server-side. No public/anon table policies are created.

### Deploy

1. Push the repository to GitHub.
2. Deploy the single Express + Vite service to Render using the included `render.yaml` (build `npm ci && npm run build`; start `npm run start`). Ensure Node 20+ is selected.
3. Set `APP_URL` to the Render service URL. The Express process serves the built frontend, API, public report routes, OG SVG images, and per-report Open Graph/Twitter metadata on one origin.
4. Run the deployed health check, full manual workload flow, AI failure fallback, report share, lead save, and email delivery. Record the deployed URL only after this passes.

A Vercel frontend-only deployment is not a complete deployment: the Express API must also be reachable.

## Decisions — five trade-offs

1. **React + Vite instead of a full-stack framework:** the product is a compact interactive calculator, so Vite keeps the client fast and the deployment simple. An Express server gives explicit control over secrets and rate limits while serving the Vite build on the same origin. The trade-off is that static assets and API capacity scale together.
2. **Deterministic math instead of an LLM recommendation agent:** cost arithmetic is auditable and reproducible. The LLM only structures natural-language input; Zod validates it. This reduces hallucination risk but means quality tiers are screening heuristics rather than guarantees.
3. **Versioned static pricing snapshot instead of silently scraping provider pages:** every model record links to a public source and the source file states when it was checked. This avoids brittle scraping but prices can drift; operators must refresh the catalog before production use.
4. **Local-first workload persistence and email-after-results:** visitors can explore without an account and their draft stays in the browser. Saving a public report is an explicit action. The trade-off is that local drafts do not automatically sync across devices.
5. **Sequential levers and conservative routing:** model replacement precedes caching, batch, routing, and committed capacity. Each lever acts on residual spend or a disjoint request share. This is more explainable than summing independent best-case discounts, but actual provider interactions may differ and require invoice validation.

See `VERIFICATION.md` for exactly what was checked in this build session and `FINAL_SUBMISSION_CHECKLIST.md` for the candidate-owned items that must be completed before submitting.

## Product safety and limitations

- The sample workload is illustrative and must not be represented as a customer result.
- Current model pricing and availability must be reconfirmed against provider pages before submission and before production use.
- Cache write/storage charges, long-context tiers, regional premiums, tools, image/audio tokens, and negotiated prices are not modeled in this MVP.
- Model quality is task-specific. Benchmark links are evidence for a candidate tier, not a substitute for a private evaluation set.
- The daily AI budget uses an atomic, durable Supabase reservation with a conservative maximum-token estimate and 25% buffer. The default AI completion budget is 8,000 tokens; the server returns an explicit truncation error if the provider still cannot finish valid JSON. Set the two intake-model price variables accurately and configure a provider-side $5/day hard spend limit where supported as a second control. The per-IP rate limiter allows 20 API requests per IP per 60 seconds and is process-local; move it to Redis before running multiple API instances.

## Deployment

See [`DEPLOY_FREE.md`](./DEPLOY_FREE.md) for the single-service Render deployment guide. The included Render free plan may spin down after inactivity and have cold starts; verify current limits before using it for a timed assessment. Keep all service-role and provider keys in the backend host's secret environment only.


## Final setup notes
- Product name: **Tokrithm**.
- Public report links use `/r/<report-id>`; `/report/<report-id>` is accepted as a legacy SPA path. Both are frontend routes, not Express API routes.
- Download PDF: open a results page and choose **Download PDF**; the browser print dialog lets you select **Save as PDF**.
- AI is optional and server-side. Add a valid Groq API key to `OPENAI_API_KEY` (never `VITE_`), plus Supabase credentials for the daily budget reservation. Default Groq model is `openai/gpt-oss-120b`; default price reservation is $0.33/$0.71 per million input/output tokens. Restart the API and confirm `/api/health` reports `aiReady: true`, then run a real plain-English intake. A key being present alone does not prove the provider accepts it.
- Email requires Resend: configure `RESEND_API_KEY`, `EMAIL_FROM` with a verified sender, and `APP_URL`; then submit the email form and confirm delivery in Resend.
