# Tokrithm — LLM Cost Optimizer

Tokrithm is a workload-level planning tool for engineering teams that want to understand and reduce LLM API spend without treating the cheapest model as the automatic choice. Users can describe workloads in plain English or enter them manually, review extracted fields, compare eligible model options, inspect sequential savings levers, and generate a shareable report.

## Product links

- **Live application:** https://tokrithm.onrender.com
- **Source repository:** https://github.com/SHARJILFARAZ/Tokrithm
- **Product demo:** https://youtu.be/0bKitVCB9Ew
- **API health:** https://tokrithm.onrender.com/api/health

## Product walkthrough

The following screenshots are genuine captures from the deployed application and are included in this repository.

| Screen | What it demonstrates |
|---|---|
| Landing page | Product positioning, primary actions and feature overview |
| Workload intake | Plain-English intake and editable workload fields |
| Optimization results | Monthly spend, projected savings, lever breakdown and model comparison |
| Recommendations detail | Savings contribution chart and actionable recommendations |

![Tokrithm landing page](docs/screenshots/01-landing.png)

![Workload intake](docs/screenshots/02-workload-intake.png)

![Optimization results](docs/screenshots/03-optimization-results.png)

![Detailed recommendations](docs/screenshots/04-recommendations.png)

**Privacy before publishing:** redact personal email addresses, company names, report identifiers that should not be public, and any credentials from screenshots. Do not include a screenshot filename until the corresponding image exists in the repository.

## Core capabilities

- Six provider ecosystems represented in the model catalogue.
- Multiple workloads with request volume, token usage, task type, quality requirement and repeated-prefix assumptions.
- Optional natural-language intake that returns structured workload drafts; inferred fields are marked for user review.
- Manual editing remains available if AI extraction is unavailable or produces invalid output.
- Deterministic cost calculations; the language model does not calculate savings.
- Sequential savings levers for model right-sizing, prompt caching, batch processing, smart routing and an illustrative 20% Meterline committed-capacity scenario.
- Model comparisons constrained by task eligibility and the selected quality floor.
- Public report links, PDF/print export, lead capture and transactional email integration.

## How the calculation works

Tokrithm calculates baseline spend from request volume, average input/output tokens and the selected model's catalogue rates. Optimization levers are applied sequentially to residual eligible spend. This design is intended to avoid stacking discounts on the same traffic where the provider's pricing rules do not permit it. The results are planning estimates, not invoice guarantees.

The Meterline capacity scenario is displayed as a separately identified assumption. It is not a claim that a customer has received an offer or that every workload qualifies for committed capacity.

## Architecture

- **Frontend:** React, TypeScript, Vite and Recharts.
- **API:** Express and TypeScript.
- **Validation:** Zod schemas for structured intake and API inputs.
- **Persistence:** Supabase Postgres for saved reports, leads and daily AI-budget reservations.
- **AI intake:** server-side OpenAI-compatible provider endpoint; the model structures input only.
- **Email:** Resend transactional email.
- **Deployment:** single-origin Render service serving the built frontend and API.

See [ARCHITECTURE.md](ARCHITECTURE.md), [SECURITY.md](SECURITY.md) and [AI_AND_EMAIL_SETUP.md](AI_AND_EMAIL_SETUP.md).

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm ci
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`. The Vite frontend runs on port 5173 and the Express API runs on port 8787. The Vite development proxy forwards `/api` and `/og` requests to the API.

Useful commands:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run start
```

## Environment configuration

Copy `.env.example` to `.env` and set only the integrations you intend to exercise. Never commit `.env`, provider keys, Supabase service-role keys or Resend secrets.

| Variable | Purpose |
|---|---|
| `PORT` | Express port; defaults to 8787 |
| `APP_URL` | Public application origin used in report and email links |
| `OPENAI_API_KEY` | Server-side key for the configured OpenAI-compatible intake provider |
| `OPENAI_BASE_URL` | Provider-compatible API base URL |
| `OPENAI_MODEL` | Model used for structured intake |
| `DAILY_LLM_BUDGET_USD` | Daily intake budget; application code caps it at USD 5 |
| `MAX_INTAKE_CHARS` | Intake length; application code caps it at 4,000 characters |
| `LLM_INPUT_PRICE_PER_MILLION` / `LLM_OUTPUT_PRICE_PER_MILLION` | Rates used for conservative budget reservation |
| `LLM_MAX_COMPLETION_TOKENS` | Maximum completion-token reservation |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Server-side report, lead and budget storage |
| `RESEND_API_KEY` / `EMAIL_FROM` | Transactional email configuration |

Run `supabase.sql` in the Supabase SQL editor before enabling database-backed features. Keep the service-role key exclusively on the server.

## Quality and verification

The latest Windows working-copy run recorded:

- `npm test`: 50 tests passed across 2 test files.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- `npm audit`: zero vulnerabilities reported at the time of that check.
- Lighthouse mobile: Performance 86, Accessibility 100, Best Practices 100, SEO 91.

These are dated observations, not permanent guarantees. Lighthouse scores vary by run and environment. See [TESTS.md](TESTS.md) and [VERIFICATION.md](VERIFICATION.md).

## Important assumptions and limitations

- The model catalogue is a maintained pricing snapshot, not a live pricing API. Confirm provider prices, model availability, cache rules, batch eligibility, region and context-tier pricing before making production changes.
- Model tiers are screening heuristics, not guarantees of equivalent output quality. Evaluate candidates on representative prompts and a task-specific test set.
- The calculation does not cover every provider-specific fee, including all cache-write/storage, tools, image/audio, regional, long-context or negotiated-price variations.
- The 20% Meterline committed-capacity lever is an illustrative scenario and must be validated against commercial eligibility and a real offer.
- AI intake is optional. The user reviews extracted values; deterministic code calculates costs.
- The per-IP rate limiter is process-local. A multi-instance deployment should use a shared rate-limit store.
- Email delivery depends on a correctly configured sender identity. A successful test to an account's verified address does not establish delivery to arbitrary recipients.

## Product and business notes

- [Pricing sources](PRICING_SOURCES.md)
- [Model tiers](MODEL_TIERS.md)
- [Prompt design](PROMPTS.md)
- [Go-to-market plan](GTM.md)
- [Unit economics](UNIT_ECONOMICS.md)
- [Product metrics](METRICS.md)
- [Retrospective](RETRO.md)
- [Build log](BUILD_LOG.md)

## Demo

Watch the recorded product walkthrough: [Tokrithm — LLM Cost Optimizer Demo](https://youtu.be/0bKitVCB9Ew).
