# Pricing sources

**Snapshot reviewed: 2026-12-17.** USD per 1 million tokens unless stated. These are list-price reference values encoded in `src/lib/models.ts`, not a live pricing API. Prices, availability, aliases, discounts, and billing terms can change. Re-check provider pages immediately before submission and before production use. Input/output prices are standard public rates; provider-specific tiers or long-context surcharges may apply.

## OpenAI
- GPT-6.2 Astra: input $8 / output $40; cached input $0.40 — [official API pricing](https://developers.openai.com/api/docs/pricing) — rechecked 2026-12-17.
- GPT-6.2 Sol: input $2 / output $10; cached input $0.10 — [official API pricing](https://developers.openai.com/api/docs/pricing) — rechecked 2026-12-17.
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
- Mistral Small 4: input $0.15 / cached input $0.015 / output $0.60 — [official Mistral API pricing](https://docs.mistral.ai/inference/pricing) — rechecked 2026-12-17.
- Ministral 3 3B: input $0.10 / cached input $0.01 / output $0.10 — [official Mistral API pricing](https://docs.mistral.ai/inference/pricing) — rechecked 2026-12-17.
- Batch API: 50% discount on eligible batch workloads — [official batch processing guide](https://docs.mistral.ai/inference/batch-processing), checked 2026-12-17. The catalog applies this discount to Mistral models.
- Mistral's current pricing table lists cached input at $0.015 for Small 4 and $0.01 for Ministral 3 3B; the catalog now includes those rates.

## DeepSeek
- DeepSeek V4-Pro: off-peak input $0.66 / output $1.98; cache hit $0.022 — [official model and pricing docs](https://api-docs.deepseek.com/quick_start/pricing/) — checked 2026-12-15.
- DeepSeek V4.1 Flash (API ID `deepseek-flash`): off-peak input $0.15 / output $0.60; cache hit $0.003 — [official model and pricing docs](https://api-docs.deepseek.com/quick_start/pricing/) — checked 2026-12-16.
- The engine uses off-peak rates. DeepSeek's published peak rates are higher; peak/off-peak schedule is not represented in the UI and this can understate spend for peak-hour traffic.
- No separate economy Flash SKU is modeled. The same Flash API model is not duplicated as a fictitious cheaper model.
- The current DeepSeek pricing page does not list a batch discount; the optimizer therefore does not apply one.

## Groq (hosted open-weight models)
- GPT OSS 120B (API ID `openai/gpt-oss-120b`): input $0.33 / output $0.71; no cached-input discount modeled — [model-specific Groq page](https://console.groq.com/docs/model/openai/gpt-oss-120b) — checked 2026-12-16. Groq's general model table has displayed different figures in some views; recheck the model-specific console price before relying on this snapshot.
- GPT OSS 20B (API ID `openai/gpt-oss-20b`): input $0.17 / output $0.36; no cached-input discount modeled — [model-specific Groq page](https://console.groq.com/docs/model/openai/gpt-oss-20b) — checked 2026-12-16.
- Qwen 3.8 27B (API ID `qwen/qwen3.8-27b`): input $0.80 / output $4.00 — [Groq supported models](https://console.groq.com/docs/models) — checked 2026-12-16. Confirm current production availability and account-specific pricing.
- Groq documents a 50% Batch API discount for supported models, including GPT OSS 120B and GPT OSS 20B. The catalog applies it only to those listed supported models — [official Groq Batch API docs](https://console.groq.com/docs/batch), checked 2026-12-17.
- Groq batch pricing explicitly does not stack with prompt-caching discounts. Cached-input rates have therefore been removed from the Groq entries in this simplified catalog.

## Global assumptions
- Meterline committed capacity is modeled as a flat additional 20% discount on residual eligible spend because the assignment explicitly instructs this assumption. It is not a public provider rate.
- The engine excludes taxes, negotiated enterprise rates, currency conversion, tool charges, audio/image token billing, storage charges, and context-length price tiers.

## Additional verification notes (2026-12-17)
- OpenAI standard model IDs and list prices were reconciled against the [official API pricing page](https://developers.openai.com/api/docs/pricing). GPT-6.2 Astra, GPT-6.2 Sol and GPT-6 Luna are represented using the standard rates, not premium speed tiers.
- Anthropic model prices were checked against the [official Claude pricing page](https://claude.com/pricing). Batch API discount eligibility should be checked against the chosen endpoint and model before use.
- Google documents 50% batch pricing and provider-specific cache/batch stacking behavior in its [Gemini batch inference documentation](https://docs.cloud.google.com/gemini/platform/models/consumption-options/batch-inference). Model-specific token prices and regional/long-context tiers still require a final endpoint-specific check.
- DeepSeek rates are time-dependent: the current official page distinguishes peak and off-peak rates. This app currently uses off-peak list rates and explicitly warns that peak-hour spend may be higher.


## Revisions made during the refreshed audit (2026-12-17)
- OpenAI current standard rates are represented as $8/$40 for GPT-6.2 Astra, $2/$10 for GPT-6.2 Sol, and $0.10/$0.50 for GPT-6 Luna, using the provider's flagship/current standard price table. Check the selected processing tier and context pricing in the live source before production.
- Mistral Small 4 cached input ($0.015) and Ministral 3 3B cached input ($0.01) are now represented from the current official pricing table.
- Groq GPT-OSS 120B is kept in the balanced screening tier in this app. Groq's own description calls it frontier-grade, but Tokrithm does not independently measure its parity with proprietary frontier models; a conservative tier avoids presenting vendor marketing as an evaluation result. Groq batch discount remains 50% for supported models, and the engine now prevents stacking it with cache discounts.
