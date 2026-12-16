# Architecture

## System diagram

```mermaid
flowchart TD
  U[Visitor / browser] --> FE[React + TypeScript + Vite]
  FE --> LS[Browser localStorage: editable draft]
  FE -->|POST description| API[Express API]
  API --> RL[IP rate limiter + input length cap]
  RL --> AI[LLM provider: JSON extraction only]
  AI --> Z[Zod schema validation]
  Z -->|validated workload lines| FE
  FE --> CE[Deterministic TypeScript cost engine]
  CE --> RP[Results + charts + options]
  RP -->|explicit save/share| API
  API --> DB[(Supabase Postgres)]
  RP -->|explicit email capture| API
  API --> DB
  API --> RS[Resend transactional email]
  API --> OG[Public report HTML + dynamic SVG OG card]
```

## Data flow: plain English to final report

1. The visitor enters one or more workload lines manually or submits a bounded natural-language description.
2. The Express endpoint checks the request size and per-IP request rate. It rejects input over `MAX_INTAKE_CHARS` and reserves a conservative maximum-call cost against a durable daily budget before invoking the LLM.
3. The LLM is asked for JSON only. The server parses the response and validates it with the same Zod workload schema used by the app. Timeouts, provider errors, malformed JSON, and schema errors return a clear error; manual input remains usable.
4. The browser displays the extracted fields for review. The calculation does not run until the user clicks Calculate.
5. The deterministic engine computes each workload line independently. It applies model right-sizing, cache savings, batch discounts, routing on a disjoint non-batch share, then the assumed Meterline capacity discount. Each step is recorded for explanation.
6. The result page aggregates monthly and annual totals, model alternatives, per-lever contributions, and assumptions.
7. Saving/sharing is explicit. The API stores only the public projection in Supabase. The lead table stores email and optional company/role/spend band separately. The public report JSON never includes lead PII. Resend emails the report URL when configured.
8. `/r/:id` supplies Open Graph and Twitter metadata; `/og/:id.svg` generates a savings preview dynamically from the stored public report.

## Stack rationale

- **React + TypeScript + Vite:** fast client iteration, type-safe workload contracts, and a compact static build. This is a focused interactive product rather than a content-heavy application.
- **Express:** explicit server boundary for LLM secrets, validation, rate limiting, lead capture, and report persistence.
- **Zod:** runtime validation at the untrusted LLM boundary; TypeScript types alone cannot validate provider output.
- **Supabase Postgres:** relational lead records plus JSONB report snapshots. Row-level security is enabled and no anon policies are granted; the service-role key is server-only.
- **Recharts:** accessible chart composition for the report's lever breakdown.
- **Vitest:** deterministic unit tests for arithmetic and schema rejection.

## Bounded LLM cost and latency

- LLM calls exist only on `/api/intake`; cost math never calls a model.
- Maximum description length defaults to 4,000 characters.
- IP rate limiting allows at most 20 API requests per minute per process/IP bucket.
- The fetch request has a 12-second timeout.
- The default daily estimated budget is $5 and can be lowered through `DAILY_LLM_BUDGET_USD`.
- The model is operator-configurable and defaults to a low-cost model alias; choose a JSON-capable model supported by the configured endpoint.
- A durable Supabase RPC atomically reserves a conservative worst-case estimate before the call, using UTF-8 byte length of the complete prompt and description as a conservative input-token upper bound, maximum output tokens, configured model prices, and a 25% safety buffer. Failed calls retain the reservation. Correct model price environment variables and a provider-side project budget/alert are required for a meaningful hard cap. The per-IP rate limiter is process-local and must move to Redis before multi-instance deployment.
- If the key is absent, budget is exhausted, the provider times out, or output fails validation, manual entry remains available.

## Avoiding double counting

The baseline is the current model's full token cost. The engine then:

1. Chooses a model that meets the selected minimum tier, or keeps the current frontier model when `must stay frontier` is selected.
2. Applies cache-read pricing to the repeated input prefix of the selected model only.
3. Applies the provider's batch discount to the declared batch-eligible share of the post-cache residual.
4. Routes up to 25% of eligible easy-task traffic only from the non-batch share. The route delta is computed using cached per-request rates so the same prefix saving is not counted twice.
5. Applies Meterline's assumed 20% discount to the residual after all previous levers.

These are estimates. Provider-specific cache write charges, minimum cacheable prefix sizes, cache TTL/storage, cache/batch interaction, and provider qualification rules can reduce the modeled savings.

## Scaling to 10,000 reports/day

- Put the API behind a CDN/WAF and use distributed rate limiting.
- Move the LLM intake to a queue with per-tenant budgets, concurrency controls, retries with jitter, and a dead-letter queue.
- Use Redis for idempotency, daily budget reservations, hot report caching, and abuse counters.
- Use Postgres connection pooling, partition/retention policies, indexed report IDs, and asynchronous email delivery.
- Separate pricing catalog versions from report snapshots so historic reports remain reproducible.
- Add OpenTelemetry traces, structured logs, error budgets, cost-per-intake dashboards, and alerts.
- Generate OG images in a worker and cache them at the edge.
- Add load tests, database backups, and a tested incident procedure for provider spend caps.
