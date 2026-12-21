# Final source and pricing audit — 2026-12-20

## Changes in this package
- Replaced the incorrect OpenAI `gpt-6.2-astra` catalogue entry with the currently published `gpt-6.3-astra` model ID and added the published GPT-6.1 Terra entry.
- Kept GPT-6.2 Sol, GPT-6 Luna and GPT-4o legacy pricing aligned with the current OpenAI pricing/model pages.
- Updated Google entries to exact Gemini API model IDs and current standard text prices; removed the older Cloud Model Garden price mix from the catalogue.
- Set DeepSeek to published peak-hour prices by default because the calculator does not collect the workload's time-of-day schedule. Off-peak pricing is half the peak rates; no batch discount is assumed.
- Removed Groq cached-input prices because the current official Groq model table does not publish model-specific cached-input prices. Kept the documented 50% batch discount only for supported GPT-OSS models.
- Kept Mistral Small 4 and Ministral 3 3B without cache-read prices; Mistral Large 4 uses its published cached-input rate.
- Updated pricing source documentation and added regression tests for the corrected catalogue and an end-to-end support workload calculation.

## Reproducible sample calculation
For the sample support workload (180,000 requests/month, 2,400 input tokens, 420 output tokens, 35% repeated prefix, no batch share):
- GPT-4o legacy baseline at $2.50 input / $10 output per MTok: **$1,836.00/month**.
- Mistral Large 4 at $0.70 input / $2.10 output per MTok: **$461.16/month** before caching.
- Published cache-read price $0.07/MTok; estimated cache saving on 35% of input tokens: **$95.256/month**.
- Residual after cache: **$365.904/month**.
- Illustrative assignment Meterline assumption (20% of residual): final modeled cost **$292.7232/month**.
- This is an estimate under stated assumptions, not a guarantee of equivalent model quality or a provider quote.

For the overnight workload (100,000 requests/month, 1,800 input tokens, 350 output tokens, 100% batch share):
- Mistral Small 4 standard spend: **$48.00/month**.
- Documented 50% batch discount: **$24.00/month**.
- Illustrative 20% Meterline assumption on residual: **$19.20/month**.

Combined sample: current spend **$2,636.00/month**; optimized modeled spend **$311.9232/month**; modeled savings **$2,324.0768/month** (88.17%). These figures differ from the previous screenshot because the previous report used DeepSeek off-peak rates without collecting the schedule. The revised catalogue uses conservative peak pricing.

## Verification status
- The source ZIP supplied for this audit did not include `node_modules`.
- An attempt to install dependencies in this execution environment timed out because the npm registry could not be reached; offline install also failed because the required package tarball was not cached.
- Therefore this package has **not** been freshly typechecked, linted, unit-tested, or production-built in this environment after the edits. The supplied v2 source had 30/30 tests passing in the user's local run; this package adds regression tests, which must be run locally before deployment.
- Run the commands in `FINAL_DEPLOY_CHECKLIST.md` on Windows. Do not deploy until all four checks pass.

## Still requires owner action and cannot be completed inside a source ZIP
- Add Supabase project URL and server-only service-role key; run `supabase.sql`.
- Add an AI provider key if AI intake is required. Keep it server-side.
- Configure a verified email sender if transactional email is required; a custom domain is not included.
- Deploy the service and verify its public URL, report retrieval, OG metadata, and email delivery.
- Add genuine screenshots and a recorded demo video.
- Conduct and document the required real customer conversations; do not fabricate them.
- Run Lighthouse on the deployed site and confirm assignment thresholds.


## Additional final-package audit — 2026-12-21

- Added Groq Qwen 3.8 27B as a third distinct priced text model ($0.80 input / $4.00 output per MTok) using the official Groq supported-model table. No cache or batch discount is assumed for this entry.
- DeepSeek remains at two distinct publicly priced text API SKUs in the official pricing table. No fabricated third model or duplicate Flash alias was added; the three-model-per-provider requirement remains a disclosed DeepSeek catalogue limitation.
- Added Meterline committed-capacity savings to the savings contribution chart, so all five optimization levers appear in the visualization.
- Replaced generic aggregate optimization descriptions with lever-specific explanations and made model tier names more readable in the comparison table.
- Hard-clamped the application-side daily LLM budget to a maximum of USD $5 even if the environment variable is accidentally set higher. Also hard-clamped intake text to 4,000 characters.
- Updated `SECURITY.md` and README to document the actual body-size, per-IP, input-length, and daily-budget controls.

### Verification limitation
- The package's dependency manifest and lockfile are still the versions present in the uploaded ZIP (Vitest 2.1.9 and Zod 3.25.76 in the lockfile). A fresh `npm ci` attempt in this environment timed out while contacting the npm registry. Do not treat prior local test results as proof that these edits pass. Run the complete verification commands on Windows or let GitHub Actions install dependencies and provide a green run before deploying.
