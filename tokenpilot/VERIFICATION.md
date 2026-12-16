# Verification record

## Verified by the candidate on Windows (reported in the development conversation)

- `npm test`: 14/14 tests passed (10 deterministic cost-engine tests and 4 schema-validation tests).
- `npm run typecheck`: completed with no diagnostics after splitting Vite and Vitest configuration.
- `npm run build`: succeeded; Vite transformed 1,996 modules. The earlier build emitted a >500 kB chunk warning. This revision adds manual vendor chunking; its resulting bundle sizes have not yet been measured.
- `npm run lint`: completed with no ESLint output/errors.
- `GET /api/health`: returned `{ "ok": true, "service": "tokenpilot-api", "llmEnabled": false }`.
- `POST /api/intake` with AI disabled: returned the expected 503 manual-entry fallback.
- `POST /api/leads` with `{}`: returned the expected validation error.
- `POST /api/reports` with `{}`: returned the expected invalid-report error.

## Not yet verified

- The revised ZIP has not been installed or run in this packaging environment; re-run `npm install`, `npm run typecheck`, `npm test`, `npm run lint`, and `npm run build` after extracting it.
- Successful Supabase report/lead persistence and atomic budget reservation.
- Resend email delivery.
- Successful LLM request, timeout, invalid-output fallback, and actual provider-side $5/day enforcement.
- Public report retrieval, PII stripping, OG image rendering, and link preview on external platforms.
- Rate-limit behavior under concurrent/multiple instances.
- Mobile Lighthouse scores, accessibility audit, and deployed production smoke tests.
- Public GitHub repository, multi-day commits, live deployment, demo video, and three genuine customer interviews.

Do not describe the project as fully production-tested or submission-ready until the outstanding items are completed.
