# Verification record

## Release identity

- Repository: https://github.com/SHARJILFARAZ/Tokrithm
- Branch: `main`
- Live application: https://tokrithm.onrender.com
- API health endpoint: https://tokrithm.onrender.com/api/health
- Product demo: https://youtu.be/0bKitVCB9Ew

## Local verification — Windows working copy, 21 December 2026

| Check | Observed result |
|---|---|
| `npm ci` | Completed; install reported zero vulnerabilities |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 50 tests passed across 2 files; 36 in the root Tokrithm suite and 14 in the nested TokenPilot copy |
| `npm run build` | Passed |
| `npm audit` | Zero vulnerabilities reported at the time of the run |

The build after lazy-loading the chart produced a separate `SavingsChart` asset. The Recharts dependency was moved out of the initial landing-page JavaScript path through a dynamic import and Vite chunk configuration.

## Lighthouse mobile measurement

The recorded mobile Lighthouse run on the deployed landing page reported:

| Category | Score |
|---|---:|
| Performance | 86 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 91 |

These scores are Lighthouse estimates and can vary with network conditions, browser version, cache state, server cold starts and test environment. The measurement applies to the tested page and run; it is not a guarantee for every route or device. A captured result is stored at `docs/lighthouse-mobile-evidence.png`.

## Deployed workflow checks recorded during development

- Live application opened successfully.
- AI-assisted intake returned structured workload fields for a test description; fields were reviewed in the UI.
- Optimization results were generated for a test workload.
- PDF output was generated and downloaded.
- A public report URL opened successfully.
- A report email was delivered to the configured verified test inbox.
- The API health endpoint returned configured readiness fields.

The example report used during testing showed USD 1,836.00 current monthly spend, USD 292.72 optimized monthly spend and USD 1,543.28 modeled monthly savings. These are test-workload outputs, not customer savings or a performance guarantee.

## Security and operational boundaries

- Provider and Supabase service-role credentials are server-side environment variables and must not be committed.
- AI intake is bounded by a 4,000-character maximum and a USD 5/day application budget cap.
- The per-IP request limiter is process-local; it is not a distributed rate limiter for multiple API instances.
- Email success was confirmed to the configured verified test inbox. Delivery to arbitrary recipients requires a verified sender/domain and provider acceptance.
- Public report output is intended to omit email and company fields; continue checking any screenshots and shared links for personal data before publication.

## Evidence interpretation

A health endpoint indicates configuration/readiness, not complete end-to-end correctness. A passing unit suite does not validate every third-party service. Pricing, model availability, provider cache/batch rules and committed-capacity eligibility must be checked against current provider and commercial sources before operational decisions.
