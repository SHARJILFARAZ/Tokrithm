# Automated tests

Run all automated tests with `npm test` (Vitest). Run static checks with `npm run typecheck` and production compilation with `npm run build`.

| File | Test | Coverage |
|---|---|---|
| `tests/engine.test.ts` | Calculates per-token monthly cost | Confirms request volume × input/output tokens × published per-token rates. |
| `tests/engine.test.ts` | Frontier quality guardrail | Confirms `must stay frontier` does not downgrade to a lower tier. |
| `tests/engine.test.ts` | Task eligibility | Confirms the selected candidate supports the workload task. |
| `tests/engine.test.ts` | Spend monotonicity | Confirms non-negative levers do not increase final spend. |
| `tests/engine.test.ts` | Batch share | Confirms batch savings depend on the eligible traffic share. |
| `tests/engine.test.ts` | Cache prefix | Confirms cache savings depend on repeated input tokens, not output tokens. |
| `tests/engine.test.ts` | No batch/routing double count | Confirms routing is restricted to the non-batch share. |
| `tests/engine.test.ts` | Meterline order | Confirms the 20% committed-capacity discount is applied to residual spend. |
| `tests/engine.test.ts` | Report aggregation | Confirms multi-line aggregation and monthly-to-annual arithmetic. |
| `tests/engine.test.ts` | Valid LLM schema | Accepts a valid structured extraction. |
| `tests/engine.test.ts` | Malformed LLM schema | Rejects incomplete provider output. |
| `tests/engine.test.ts` | Unsupported task enum | Rejects invented task labels from model output. |
| `tests/engine.test.ts` | Lead schema | Accepts a valid email/report ID and rejects invalid values. |

**Count:** 14 tests. The cost engine has 10 tests; LLM output validation has 3 tests; lead validation has 1 test. The assignment minimum is 8 tests, including 5 cost-engine and 2 LLM-output tests.

## Manual integration checks still required

The automated suite does not prove a live provider key, Supabase project, Resend sender, deployment, rate limiting across multiple instances, OG rendering in social crawlers, or Lighthouse thresholds. Run and record these separately before claiming production readiness.
