# Build log

**Integrity note:** This repository was scaffolded with AI assistance on 2026-12-15. The candidate must replace estimates/placeholders with their own actual time, learning, debugging, and progress. Do not backdate work or claim commits, user interviews, deployment, or manual QA that did not happen. The dates below assume 2026-12-15 was the release date; adjust if the brief was shared on another date.

## Day 1 — 2026-12-15
**Hours worked:** 0 candidate hours recorded (AI-assisted scaffold generated; candidate verification not yet recorded)
**Shipped today:** Initial React/TypeScript app, Express API skeleton, deterministic cost engine, six-provider model catalog, Zod schemas, first tests, and required documentation drafts.
**Learned:** The brief rewards a product that explains its math and trade-offs, not a flashy calculator alone. A model catalog must be versioned and evidence-linked.
**Stuck on:** Live price verification and provider-specific cache/batch interactions need careful review; a static catalog cannot guarantee current pricing.
**Tomorrow:** Candidate to run the app, inspect every calculation, verify official pricing, and record actual hours and defects.

## Day 2 — 2026-12-17 (AI-assisted audit changes; candidate time not recorded)
**Hours worked:** Not recorded.
**Shipped in this audit package:** Added explicit confirmation of AI-inferred fields; prevented ambiguous overnight batch counts from being silently normalized to monthly volume; increased the Groq completion budget and matched the Supabase reservation to it; added provider error diagnostics; corrected batch/cache overlap and quality-tier routing; represented negative savings/upgrade costs honestly; improved PDF chart axis spacing; added same-origin Render deployment and per-report social metadata.
**Verification available:** TypeScript check and ESLint completed in the audit environment. Vitest and Vite build could not be rerun here because the uploaded Windows `node_modules` lacks the Linux Rollup optional binary; rerun on the candidate's Windows environment after `npm install`.
**Stuck on:** Production database, email delivery, public deployment, customer interviews, Lighthouse, and final cross-browser PDF checks remain external tasks.

## Day 3 — YYYY-MM-DD
**Hours worked:** 0 (not yet recorded)
**Shipped today:** Not yet recorded.
**Learned:** Not yet recorded.
**Stuck on:** Not yet recorded.
**Tomorrow:** Replace this entry with actual work and evidence; do not leave placeholders in final submission.

## Day 4 — YYYY-MM-DD
**Hours worked:** 0 (not yet recorded)
**Shipped today:** Not yet recorded.
**Learned:** Not yet recorded.
**Stuck on:** Not yet recorded.
**Tomorrow:** Replace this entry with actual work and evidence; do not leave placeholders in final submission.

## Day 5 — YYYY-MM-DD
**Hours worked:** 0 (not yet recorded)
**Shipped today:** Not yet recorded.
**Learned:** Not yet recorded.
**Stuck on:** Not yet recorded.
**Tomorrow:** Replace this entry with actual work and evidence; do not leave placeholders in final submission.

## Day 6 — YYYY-MM-DD
**Hours worked:** 0 (not yet recorded)
**Shipped today:** Not yet recorded.
**Learned:** Not yet recorded.
**Stuck on:** Not yet recorded.
**Tomorrow:** Final verification, deploy, record demo, and submit only after all required checks pass.

## Audit refresh — 2026-12-20 (AI-assisted code changes; candidate hours not recorded)
**Changed:** Refreshed the model catalog against provider pricing pages; corrected GPT-4o baseline rates, Gemini rates, added Claude Opus 5.5, removed Mistral cached-input assumptions not present in the pricing table, and added official source links. Corrected annual savings rounding to reconcile with the displayed monthly amount. Public report projection now preserves workload names and stable IDs, and successful report loads clear the loading notice. Lead persistence and transactional email delivery now report independent outcomes. AI intake defaults to an 8,000-token completion budget and returns an explicit truncation message. Added `.env.example` and `.nvmrc`.
**Verification:** The supplied ZIP did not include `node_modules`. `npm ci` timed out while fetching the npm registry in this environment; offline install also failed because the required package tarball was not cached. Therefore lint, typecheck, tests, and production build have not been rerun on this package. Candidate must run the full verification sequence on Windows before deployment.
**Still external:** Supabase credentials/schema execution, provider keys, Resend sender verification, live deployment, customer interviews, real screenshots/demo, and final Lighthouse checks remain unverified.
