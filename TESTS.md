# Tests and quality checks

## Automated test suite

The Windows working-copy run on 21 December 2026 completed with **50 tests passing across 2 test files**.

| Test file | Scope |
|---|---|
| `tests/engine.test.ts` | 36 tests covering deterministic cost calculations, model eligibility, quality floors, sequential savings levers, report aggregation and structured-input validation |
| `tokenpilot/tests/engine.test.ts` | 14 tests in the nested TokenPilot project copy; these are part of the local `vitest run` result but the nested folder is not part of the Tokrithm release commit |

The Tokrithm root suite is therefore 36 tests; the combined command output reported 50 tests because Vitest also discovered the nested TokenPilot suite.

## Required local commands

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm audit
```

Recorded Windows results:

| Check | Result |
|---|---|
| `npm ci` | Completed; 0 vulnerabilities reported by install |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm test` | 50 passed across 2 files (36 root Tokrithm tests and 14 nested TokenPilot tests) |
| `npm run build` | Passed |
| `npm audit` | 0 vulnerabilities at the time of the check |

## Important scope distinction

The 50-test result includes the nested `tokenpilot/` project. It should not be described as 50 Tokrithm-specific tests. The root Tokrithm test file contains 36 tests. If the nested project is removed from the release repository, rerun `npm test` and update the combined count accordingly.

The build emitted a large-chunk warning before the Vite chunking adjustment. After moving the Recharts import behind a lazy-loaded chart component and removing `recharts` from the initial manual vendor chunk, the build produced a separate lazy chart asset and completed successfully.

## Manual integration evidence

The following workflows were exercised in the deployed application during project work:

- Plain-English workload intake and review of extracted workload fields.
- Optimization result generation and savings breakdown.
- PDF/print report generation.
- Public report link retrieval.
- Email report delivery to the configured verified test inbox.
- API health endpoint response.

A successful email to the configured verified inbox does not prove delivery to arbitrary external recipients. A health response showing configured integrations does not prove every downstream operation under all conditions.

## Coverage still distinct from unit tests

Unit tests do not establish provider uptime, live price correctness, social-crawler rendering, multi-instance rate limiting, email deliverability to arbitrary domains, or commercial eligibility for committed capacity. These require separate integration checks and operational evidence.
