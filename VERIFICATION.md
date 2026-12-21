# Tokrithm verification status

## Historical checks in the user's Windows working copy (before this refreshed audit)
- TypeScript typecheck passed.
- ESLint completed without lint errors.
- 17/17 tests passed in the earlier package.
- Production build completed successfully in the earlier package.
- Local AI intake, report generation, PDF download, Supabase report save, and a local public-report route were exercised.
- These are historical local checks, not evidence of a production deployment or proof that the refreshed changes all pass.

## Checks run against this refreshed audit package (2026-12-20)
- Inspected the uploaded ZIP and traced the cost engine, model catalog, AI intake, public report projection, lead/email route, and print/PDF flow.
- `npm ci --ignore-scripts --no-audit --no-fund` timed out while downloading packages from the npm registry. `npm ci --offline` also failed because the required package tarball was not cached.
- A global `tsc -b --pretty false` invocation could not run because local type packages (`vite/client` and `vitest/globals`) were unavailable.
- Therefore lint, typecheck, unit tests, and production build have **not** been rerun against this refreshed ZIP. The previous Windows checks recorded earlier in this file are historical checks of the previous code state only.
- Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` on the target Windows machine or use the included GitHub Actions workflow before deployment.

## Code changes in this refreshed package
- AI intake completion budget increased to 8,000 tokens by default (maximum 8,000); the durable Supabase reservation includes the same completion budget and Groq GPT-OSS 120B default token prices.
- Added provider response logging for AI-intake failures and extended provider request timeout to 30 seconds.
- AI extraction prompt now explicitly flags ambiguous cadence and refuses to silently convert an overnight batch count into a monthly volume.
- AI-inferred workload fields now require an explicit review confirmation before calculating a report.
- Model-quality screening is more conservative: Groq-hosted GPT-OSS 120B is classified as balanced by this app pending independent task-specific evaluation, despite Groq's own frontier-grade marketing description.
- Routing candidates must meet the workload's selected quality floor.
- Batch and cache savings are applied to disjoint traffic so discounts do not stack where provider rules say they cannot. Groq documents that batch pricing does not stack with prompt caching.
- Quality upgrades that increase spend are represented as negative savings/cost increases instead of being hidden by a zero floor. Public-report serialization preserves signed savings values.
- Updated GPT-4o and Gemini price entries, added Claude Opus 5.5, removed unverified Mistral cached-input assumptions, and aligned model IDs/pricing notes with current provider documentation.
- PDF chart x-axis labels are rotated and given additional print space to avoid the overlap seen in the supplied PDF.
- Render deployment now uses one same-origin Express + Vite service; Express serves the built frontend, API, public report routes, OG SVG, and per-report Open Graph/Twitter metadata.
- Added `.env.example`; the ZIP excludes `.env`, `node_modules`, `dist`, and `.git`.
- Removed obsolete Netlify/Vercel placeholder routing files to avoid accidental deployment to an unconfigured split-host setup.

## Still requiring owner action or external services
- Rotate any API keys/service-role keys that were present in the previously shared archive. This package excludes `.env`; it does not rotate credentials.
- Configure production Supabase, Groq, Render, and Resend credentials.
- Verify public report loading/privacy, actual email delivery, social-card previews, rate limiting, and provider-side spend controls in production.
- Conduct at least three genuine 10–15 minute customer conversations with consent and exact quotes. No interviews are fabricated.
- Replace placeholders in the six-day build log with actual work and hours. Do not backdate entries.
- Add three genuine product screenshots and a recorded demo URL to the README.
- Confirm Lighthouse mobile thresholds and a green latest GitHub Actions run.
- Recheck every provider's model IDs, prices, caching, batch support, and quality mapping immediately before submission; the catalog is a dated planning snapshot, not a live quote API.


## Final ZIP audit update (2026-12-21)

### Source changes made in this audit
- Added Groq Qwen 3.8 27B with the current published Groq standard rates ($0.80 input / $4.00 output per MTok), without assuming caching or batch discounts.
- Included the Meterline capacity lever in the savings contribution chart.
- Added distinct tier labels (Frontier / Balanced / Economy) in the comparison table.
- Replaced repeated generic aggregate lever descriptions with lever-specific explanations.
- Enforced a maximum USD $5/day application budget even if `DAILY_LLM_BUDGET_USD` is configured higher.
- Enforced a maximum 4,000-character AI intake limit even if `MAX_INTAKE_CHARS` is configured higher; invalid configuration falls back to 4,000.
- Documented the 32 KB JSON body limit and 20 API requests per IP per 60-second process-local rate limit.
- Added a unit test for the Groq Qwen 3.8 27B pricing row.

### Execution results in this audit environment
- `npm ci --ignore-scripts --no-audit --no-fund`: timed out while accessing the npm registry.
- `npm test`: could not start because the extracted `node_modules` archive did not contain the Vitest executable (`vitest: not found`).
- Lint, typecheck, and production build therefore could not be run on the final edited source in this environment.
- Do not claim this package is fully tested. Run `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` on Windows or verify a green GitHub Actions run before deploying.

### Release blockers that cannot be solved by editing this ZIP
- Three genuine customer conversations with exact quotes are still not present.
- The six-day build log has unrecorded days; do not invent candidate hours or activity.
- The README demo video and genuine screenshots are still missing.
- Mobile Lighthouse scores have not been measured in this audit.
- Current source ZIP has no `.git` metadata, so the five-distinct-day commit requirement cannot be verified here.
- The uploaded package manifest/lockfile still resolves Vitest 2.1.9 and Zod 3.25.76. A previous separate local working-copy upgrade was not present in this ZIP.
- DeepSeek's official API pricing page currently lists only two distinct priced text model SKUs. The third model requirement remains a disclosed catalogue gap rather than a fabricated duplicate.
