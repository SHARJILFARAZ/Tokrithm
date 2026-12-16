# Pricing sources

**Snapshot checked: 2026-12-15.** USD per 1 million tokens unless stated. These are list-price reference values encoded in `src/lib/models.ts`, not a live pricing API. Prices, availability, aliases, discounts, and billing terms can change. Re-check provider pages immediately before submission and before production use. Input/output prices are standard public rates; provider-specific tiers or long-context surcharges may apply.

## OpenAI
- GPT-6.3 Astra: input $8 / output $40; cached input $0.40 — [official API pricing](https://developers.openai.com/api/docs/pricing) — checked 2026-12-15.
- GPT-6.2 Sol: input $2 / output $10; cached input $0.10 — [official API pricing](https://developers.openai.com/api/docs/pricing) — checked 2026-12-15.
- GPT-6 Luna: input $0.10 / output $0.50; cached input $0.01 — [official API pricing](https://developers.openai.com/api/docs/pricing) — checked 2026-12-16.
- GPT-4o (legacy baseline only): current pricing page lists input $4.25 / output $17 and cached input $2.125; model is marked deprecated. Retained only so a user can enter an existing GPT-4o workload; verify API availability and do not choose it for new deployments — [official pricing](https://developers.openai.com/api/docs/pricing) — checked 2026-12-16.
- Batch: engine assumes 50% discount on eligible token spend — [official pricing / processing options](https://developers.openai.com/api/docs/pricing) — checked 2026-12-15. Confirm eligibility by model and endpoint.

## Anthropic
- Claude Fable 5.2: input $8 / output $40; cache read $0.20 — [official pricing](https://platform.claude.com/docs/en/about-claude/pricing) — checked 2026-12-15.
- Claude Sonnet 5.5: input $2 / output $10; cache read $0.10 — [official pricing](https://platform.claude.com/docs/en/about-claude/pricing) — checked 2026-12-15.
- Claude Haiku 5.5: input $0.10 / output $0.50; cache read $0.01 for prompts up to 100K tokens — [official model overview](https://platform.claude.com/docs/en/models/haiku-5-5/overview) — checked 2026-12-15. Higher prompt-length tiers are excluded from the simplified engine.
- Batch: 50% discount on input and output tokens — [official pricing](https://platform.claude.com/docs/en/about-claude/pricing) — checked 2026-12-15.
- Cache writes cost more than base input (5-minute and 1-hour TTL multipliers); not modeled. The cache estimate assumes eligible cache hits and may overstate savings when write/storage costs apply.

## Google Gemini (Google Cloud Model Garden rates)
- Gemini 3.1 Pro Preview: input $2 / output $12; cached input $0.20 — [Google Cloud Model Garden pricing](https://cloud.google.com/model-garden/pricing) — checked 2026-12-15.
- Gemini 3.5 Flash: input $2.70 / output $16.20; cached input $0.27 — [Google Cloud Model Garden pricing](https://cloud.google.com/model-garden/pricing) — checked 2026-12-15.
- Gemini 3.1 Flash-Lite: input $0.45 / output $2.70; cached input $0.045 — [Google Cloud Model Garden pricing](https://cloud.google.com/model-garden/pricing) — checked 2026-12-15.
- Batch: engine uses 50% on eligible input/output based on the listed Flex/Batch rates where applicable — [Google Cloud Model Garden pricing](https://cloud.google.com/model-garden/pricing) — checked 2026-12-15. Verify model and region support; the source page includes changing promotional rates.

## Mistral
- Mistral Large 4: input $0.70 / output $2.10; cached input $0.07 — [official Mistral API pricing](https://docs.mistral.ai/inference/pricing) — checked 2026-12-15.
- Mistral Small 4: input $0.15 / output $0.60; cached input $0.015 — [official Mistral API pricing](https://docs.mistral.ai/inference/pricing) — checked 2026-12-15.
- Ministral 3 3B: input $0.10 / output $0.10; cached input $0.01 — [official Mistral API pricing](https://docs.mistral.ai/inference/pricing) — checked 2026-12-15.
- No Mistral batch discount is applied in this engine snapshot.

## DeepSeek
- DeepSeek V4-Pro: off-peak input $0.66 / output $1.98; cache hit $0.022 — [official model and pricing docs](https://api-docs.deepseek.com/quick_start/pricing/) — checked 2026-12-15.
- DeepSeek V4.1 Flash (API ID `deepseek-flash`): off-peak input $0.15 / output $0.60; cache hit $0.003 — [official model and pricing docs](https://api-docs.deepseek.com/quick_start/pricing/) — checked 2026-12-16.
- The engine uses off-peak rates. DeepSeek's published peak rates are higher; peak/off-peak schedule is not represented in the UI and this can understate spend for peak-hour traffic.
- The smallest profile is a conservative routing profile for the same published Flash SKU, not a separate cheaper SKU. This is explicitly a catalog limitation, not three distinct priced models.

## Groq (hosted open-weight models)
- GPT OSS 120B: input $0.33 / output $0.71; cached input $0.17 — [model-specific Groq page](https://console.groq.com/docs/model/openai/gpt-oss-120b) — checked 2026-12-16. Groq's general model table has displayed different figures in some views; recheck the model-specific console price before relying on this snapshot.
- GPT OSS 20B: input $0.17 / output $0.36; cached input $0.09 — [model-specific Groq page](https://console.groq.com/docs/model/openai/gpt-oss-20b) — checked 2026-12-16.
- Qwen 3.8 27B: input $0.80 / output $4.00 — [Groq supported models](https://console.groq.com/docs/models) — checked 2026-12-16. Confirm current production availability and account-specific pricing.
- Cached input and batch discounts are not assumed for Groq models in this catalog.

## Global assumptions
- Meterline committed capacity is modeled as a flat additional 20% discount on residual eligible spend because the assignment explicitly instructs this assumption. It is not a public provider rate.
- The engine excludes taxes, negotiated enterprise rates, currency conversion, tool charges, audio/image token billing, storage charges, and context-length price tiers.
