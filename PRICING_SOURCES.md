# Pricing sources

**Catalog snapshot: 2026-12-21.** USD per 1 million text tokens. This is a dated public list-price snapshot, not a live pricing API or customer quote. Re-check provider pages before using estimates for procurement. Rates can vary by region, context length, service tier, peak/off-peak schedule, modality, caching eligibility and negotiated contract.

## OpenAI
- GPT-6.3 Astra: $8 input / $40 output; cached input $0.40.
- GPT-6.2 Sol: $2 / $10; cached input $0.10.
- GPT-6.1 Terra: $1 / $5; cached input $0.05.
- GPT-6 Luna: $0.10 / $0.50; cached input $0.01.
- GPT-4o legacy baseline: $2.50 / $10; cached input $1.25. Retained only for existing-workload baselines; check deprecation status.
- Source: [OpenAI API pricing](https://developers.openai.com/api/docs/pricing), [GPT-4o model page](https://developers.openai.com/api/docs/models/gpt-4o).

## Anthropic
- Claude Fable 5.2: $8 / $40; cache read $0.20.
- Claude Opus 5.5: $4 / $20; cache read $0.20.
- Claude Sonnet 5.5: $2 / $10; cache read $0.10.
- Claude Haiku 5.5: $0.10 / $0.50; cache read $0.01 (base tier; prompt-size limits apply).
- Batch API discount modeled at 50%. Cache writes cost extra and are not included; cache savings are a read-only estimate.
- Source: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing).

## Google Gemini API
- Gemini 3.1 Pro Preview: $2 / $12 for prompts up to 200K input tokens; cached input $0.20.
- Gemini 3 Flash Preview: $0.50 / $3.
- Gemini 3.1 Flash-Lite: $0.25 / $1.50; cached input $0.025.
- Batch/Flex is modeled at 50% only where provider batch pricing applies. Preview model availability and pricing may change.
- Source: [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing).

## Mistral
- Mistral Large 4: $0.70 / $2.10; cached input $0.07.
- Mistral Small 4: $0.15 / $0.60; no cached-input price modeled.
- Ministral 3 3B: $0.10 / $0.10; no cached-input price modeled.
- Batch discount modeled at 50% for supported batch workloads.
- Source: [Mistral pricing](https://docs.mistral.ai/inference/pricing), [batch processing](https://docs.mistral.ai/inference/batch-processing).

## DeepSeek
- DeepSeek V4-Pro API ID `deepseek-v4-pro`: peak $1.32 input / $3.96 output; peak cache-hit input $0.044.
- DeepSeek V4.1 Flash API ID `deepseek-flash`: peak $0.30 / $1.20; peak cache-hit input $0.006.
- Peak rates are used as the conservative default because the application does not ask users to specify request time. Off-peak rates are half the peak rates. Cache-hit prices also vary by schedule. No batch discount is assumed.
- The current official API pricing table exposes two text API SKUs. Do not invent a third distinct model or duplicate the Flash SKU to make the count look like three.
- Source: [DeepSeek model and pricing documentation](https://api-docs.deepseek.com/quick_start/pricing/).

## Groq (hosted open-weight)
- GPT OSS 120B API ID `openai/gpt-oss-120b`: $0.33 input / $0.71 output.
- GPT OSS 20B API ID `openai/gpt-oss-20b`: $0.17 / $0.36.
- Qwen 3.8 27B API ID `qwen/qwen3.8-27b`: $0.80 / $4.00. This is a currently listed production model; no batch discount or cached-input price is assumed.
- Groq's Batch API supports GPT-OSS models at 50% off, and batch pricing does not stack with prompt caching. No cached-input price is modeled because the current official model table does not list one for these SKUs.
- The current public model page lists only two GPT-OSS SKUs with published per-token prices plus Qwen 3.8 27B. The catalog includes these three text models, but their quality tiers remain conservative heuristics, not a benchmark ranking.
- Source: [Groq supported models and prices](https://console.groq.com/docs/models), [Batch API](https://console.groq.com/docs/batch).

## Calculation boundaries
- Monthly token spend = requests per month × (average input tokens × input rate + average output tokens × output rate) ÷ 1,000,000.
- Cache savings apply only to the stated repeated input prefix, only where the catalog lists a cache-read price, and only to non-batch traffic. Cache-write cost, TTL expiry, minimum prefix sizes and storage charges are excluded.
- Batch discounts apply only to the declared batch-eligible request share and only when a documented batch API supports the selected model.
- DeepSeek uses peak rates conservatively; actual off-peak rates may be lower. This avoids understating spend when the workload schedule is unknown.
- The engine applies the assignment's illustrative flat 20% Meterline committed-capacity assumption to residual spend. This is not a public provider discount or guaranteed customer quote.
- Quality tiers are heuristics for filtering candidate models, not benchmark results. The app does not establish equivalent quality. Run representative evaluations before changing production traffic.
- Taxes, negotiated rates, tools, multimodal billing, regional premiums, long-context tiers, provider outages, retries and tokenization differences are excluded.
