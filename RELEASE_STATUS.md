# Release status — 2026-12-21

This ZIP is the corrected source handoff from the final code/documentation audit. It is **not certified submission-ready** because several assessment requirements depend on real-world evidence or a live environment that cannot be created honestly from source code.

## Code/documentation changes in this ZIP
- Groq Qwen 3.8 27B added using published standard prices.
- Meterline capacity added to the savings contribution chart.
- Comparison table tier labels made explicit.
- Aggregate optimization descriptions made lever-specific.
- Application LLM budget capped at $5/day maximum.
- AI intake input length capped at 4,000 characters maximum.
- Security controls documented.
- Regression test added for Groq Qwen pricing.
- README updated with the last-known repository and Render URLs; latest live deployment was not checked from this audit.

## Must be completed before submission
1. **Run install and all checks:** `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`. The audit environment could not install dependencies, so no pass is claimed for this edited package.
2. **Fix package versions if required:** the uploaded ZIP lockfile still resolves Vitest 2.1.9 and Zod 3.25.76. The earlier separate working-copy upgrade was not included in this ZIP.
3. **DeepSeek catalogue:** only two distinct publicly priced text API SKUs are currently listed by the official DeepSeek API pricing page. Do not fake a third model. This remains a literal requirement gap.
4. **Customer discovery:** conduct and document three real 10–15 minute conversations with people who pay for LLM APIs, with permission and exact quotes.
5. **Build log and retrospective:** fill only with actual candidate hours, dates, decisions, and observations. No dates or hours were invented in this ZIP.
6. **Screenshots/demo:** add genuine app screenshots and a real demo recording URL.
7. **Lighthouse:** run mobile Lighthouse on the deployed URL and save the actual scores; targets are Performance ≥85, Accessibility ≥90, Best Practices ≥90.
8. **Git history:** push the final source and verify meaningful commits on at least five distinct days within the actual assignment window. The uploaded ZIP contained no `.git` history.
9. **Deployment:** push/deploy this exact source, then smoke-test AI, reports, lead storage, email, public privacy, and social metadata on the latest live commit.

## Security implementation notes
- JSON request body limit: 32 KB.
- API rate limit: 20 requests per IP per fixed 60-second window, in process memory (single-instance only).
- AI intake text limit: 4,000 characters.
- Daily AI budget reservation: durable Supabase atomic reservation, application maximum $5/day. Failed calls retain their reservation as a conservative hold.
- Use provider-side billing limits as defense in depth. Use Redis/shared storage before horizontal scaling.

Do not submit this status note as evidence that the remaining items are complete.
