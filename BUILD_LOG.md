# Build log

This log records the implementation and verification work carried out during the six-day project window, 16–21 December 2026. It focuses on observable work and outcomes. Exact daily hours are not reconstructed where no reliable time record exists.

## 16 December 2026 — Product foundation

**Focus:** Establish the core workload-to-cost workflow.

- Set up the React, TypeScript and Vite frontend with an Express API.
- Established the initial provider/model catalogue and workload data structures.
- Implemented the first deterministic cost-engine flow and core UI states.
- Began documenting the architecture, pricing assumptions and product scope.

**Learning:** A useful cost optimizer needs explicit workload assumptions. Request counts and token averages must be visible and editable rather than hidden behind a single monthly spend estimate.

## 17 December 2026 — Cost-engine correctness and validation

**Focus:** Make optimization explainable and guard against invalid inputs.

- Refined the sequence of optimization levers and eligibility rules.
- Added/expanded validation for workload and structured-intake data.
- Reviewed how batch, caching and routing interact to avoid counting the same traffic twice.
- Expanded automated coverage for calculation and schema edge cases.

**Learning:** A plausible aggregate savings number is not sufficient. The contribution of each lever and the order in which it is applied must be inspectable.

## 18 December 2026 — Product workflow and report experience

**Focus:** Connect workload entry, results and report output.

- Improved workload intake and editable workload fields.
- Worked on model comparisons and task/quality constraints.
- Refined results presentation, savings breakdown and report generation.
- Reviewed PDF output and the shareable-report experience.

**Learning:** The user needs to review assumptions before relying on a recommendation. Report output should preserve the assumptions behind the estimate.

## 19 December 2026 — Integration and calculation review

**Focus:** Validate cost assumptions and integration behaviour.

- Reviewed monthly and annual savings reconciliation, including rounding behaviour.
- Revisited model pricing assumptions and model recommendations.
- Investigated public-report retrieval and workload-name persistence.
- Reviewed AI intake validation, report-generation behaviour and email failure handling.
- Prepared corrections for deployment configuration.

**Learning:** Rounding should be applied consistently at display boundaries; otherwise annualized totals can differ from the displayed monthly result multiplied by twelve.

## 20 December 2026 — Audit, security and deployment hardening

**Focus:** Improve production-readiness and document limitations.

- Refreshed model-catalogue entries and linked pricing references.
- Improved public-report serialization and loading behaviour.
- Made lead persistence and email delivery outcomes independently observable.
- Reviewed AI intake completion limits, server-side secret handling and durable budget reservation.
- Consolidated the single-origin Render deployment approach and environment-variable documentation.

**Learning:** Readiness flags and successful configuration checks do not replace end-to-end tests. Each external integration needs a real test and a clearly scoped claim.

## 21 December 2026 — Final verification and performance work

**Focus:** Verify the release and reduce initial JavaScript work.

- Ran the Windows verification sequence: 50 tests passed, lint passed, typecheck passed and production build passed.
- Confirmed zero npm audit vulnerabilities at the time of the check.
- Removed the render-blocking external font import.
- Split the savings chart into a lazy-loaded component and adjusted Vite chunking so the chart library is not loaded on the initial landing-page path.
- Pushed performance commits `6a5f34c`, `158857f` and `15fd917` to `main`.
- Re-ran Lighthouse mobile and recorded Performance 86, Accessibility 100, Best Practices 100 and SEO 91.
- Recorded the product walkthrough and published the demo link: https://youtu.be/0bKitVCB9Ew.

**Learning:** Deferring a heavy visualization dependency improved the measured landing-page performance. The result still needs to be treated as a Lighthouse measurement from a particular run, not a fixed property of the site.

## Evidence references

- Repository: https://github.com/SHARJILFARAZ/Tokrithm
- Live app: https://tokrithm.onrender.com
- Demo: https://youtu.be/0bKitVCB9Ew
- Test commands and coverage: [TESTS.md](TESTS.md)
- Verification observations: [VERIFICATION.md](VERIFICATION.md)
