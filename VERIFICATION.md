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
