# Final submission checklist — do not submit until every required item is verified

The code and written drafts are included, but the following items require the candidate's own accounts, work, or real-world evidence. These are not safe to fabricate.

## Required external proof

- [ ] Create a public GitHub repository and push this project.
- [ ] Make meaningful Conventional Commits on at least five distinct calendar days within the actual six-day assignment window. Do not backdate commits.
- [ ] Configure Supabase and run `supabase.sql`.
- [ ] Configure a server-side LLM key and matching input/output price environment variables; configure the provider's $5/day hard limit where supported.
- [ ] Configure Resend and verify the sender domain/address.
- [ ] Deploy the single Express + Vite service to Render (or an equivalent same-origin Node host) using `render.yaml`; configure `APP_URL` and verify report/social metadata routes.
- [ ] Verify the live app and API are reachable from a clean browser session, including `/api/health`, `/r/:id`, and `/og/:id.svg`.
- [ ] Verify AI success, AI timeout/failure, invalid JSON/schema fallback, daily-budget exhaustion, and explicit confirmation of inferred workload fields.
- [ ] Verify lead persistence, email delivery, public report privacy, and dynamic OG/Twitter preview.
- [ ] Run Lighthouse on the deployed mobile URL: Performance ≥85, Accessibility ≥90, Best Practices ≥90. Save evidence.
- [ ] Capture three real screenshots into `docs/screenshots/` and record a real demo video URL in `README.md`.
- [ ] Conduct three real 10–15 minute conversations with people who pay for LLM APIs. Replace every `NOT YET CONDUCTED` section in `CUSTOMER_CONVERSATIONS.md` with consented, accurate notes and three exact quotes per person.
- [ ] Replace all future/placeholder entries in `BUILD_LOG.md` with actual daily hours, shipped work, learnings, blockers, and next steps.
- [ ] Personalize `RETRO.md` so each answer reflects actual work, tools, bugs, and self-ratings. Do not submit provisional ratings unchanged.
- [ ] Re-check every provider price/model ID in `PRICING_SOURCES.md` and `src/lib/models.ts` immediately before submission.
- [ ] Run `npm install`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`; resolve all failures and ensure GitHub Actions is green on the latest commit.
- [ ] Submit the exact public GitHub URL, deployed URL, and other required links through the form specified by the assignment.

## Known implementation caveats to review

- DeepSeek's third tier is explicitly a profile of the same published Flash SKU, not a distinct cheaper SKU.
- Provider pricing snapshots can change. The engine excludes cache-write/storage charges, long-context tiers, regional premiums, tools, multimodal tokens, taxes, and negotiated discounts.
- Quality tiers are screening heuristics. They do not prove quality equivalence; use task-specific evaluation data before switching production traffic.
- The per-IP rate limiter is process-local. Use one API instance for this MVP or move it to Redis before horizontal scaling.
- Batch and cache discounts are calculated on disjoint traffic where the provider's rules prohibit stacking. The daily LLM reservation is durable and conservative, but its correctness depends on setting the configured model's exact token prices and output cap. Keep a provider-side hard spend limit as defense in depth.
