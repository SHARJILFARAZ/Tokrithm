# Model quality tiers by task type

**Important:** these are candidate-screening tiers, not universal benchmark rankings or guarantees. Provider positioning and broad public leaderboards do not establish quality on a particular company's prompts. The optimizer filters by the user's minimum tier, then chooses the lowest modeled token cost among eligible candidates. A production migration must pass a task-specific evaluation set for accuracy, latency, safety, and failure rate.

## Tier definitions

- **Frontier:** retain for complex reasoning, high-consequence outputs, difficult agentic tasks, or workloads whose quality requirement explicitly says `must stay frontier`.
- **Balanced:** candidate for well-scoped chat, coding, RAG, and general-purpose work where evaluation shows acceptable quality.
- **Economy:** candidate for routine classification, extraction, summarisation, and routing. Never assume it can replace a frontier model without evals.

## Catalog placement

| Provider | Frontier | Balanced | Economy | Evidence and judgment |
|---|---|---|---|---|
| OpenAI | GPT-6.3 Astra | GPT-6.2 Sol | GPT-6 Luna | Provider's official pricing/model catalog establishes model identity and relative product positioning. Exact task tier is our heuristic; test on private evals. [Pricing](https://developers.openai.com/api/docs/pricing) |
| Anthropic | Claude Fable 5.2; Claude Opus 5.5 | Claude Sonnet 5.5 | Claude Haiku 5.5 | Anthropic explicitly positions Fable for demanding reasoning, Sonnet for scoped coding/enterprise tasks, and Haiku for high-volume classification/extraction/routing. [Choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) |
| Google | Gemini 3.1 Pro Preview | Gemini 3 Flash Preview | Gemini 3.1 Flash-Lite | Provider family/price positioning and public docs; the preview model's production stability must be considered. [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| Mistral | Mistral Large 4 | Mistral Small 4 | Ministral 3 3B | Mistral describes Large 4 as its most capable generalist, Small 4 as hybrid reasoning/coding/instruct, and Ministral 3B as a small model family. [Models](https://docs.mistral.ai/models) |
| DeepSeek | DeepSeek V4-Pro | DeepSeek V4.1 Flash | — (no third distinct priced text SKU) | The official API pricing table currently exposes two priced text SKUs. Do not duplicate Flash under a second name or invent a third model just to satisfy a count. [Pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| Groq hosted open weights | — (no independent frontier parity evidence) | GPT OSS 120B; Qwen 3.8 27B | GPT OSS 20B | Groq's current production model page lists these three priced text models. GPT OSS 120B and Qwen 3.8 27B are conservatively treated as balanced; GPT OSS 20B is economy. [Groq models and prices](https://console.groq.com/docs/models) |

## Task-type mapping

| Task | Default allowed tiers | Reasoning |
|---|---|---|
| Chat | Frontier, balanced, economy | The range is broad; quality setting controls the floor. |
| Classification/extraction | Frontier, balanced, economy | Structured, bounded tasks are strong candidates for small models after measuring precision/recall and schema validity. |
| Summarisation | Frontier, balanced, economy | Smaller models may work for short, grounded summaries; evaluate omissions and factuality. |
| Code generation | Frontier, balanced | Economy is excluded by default because correctness and repository context matter. |
| RAG/Q&A | Frontier, balanced | Grounding and abstention quality matter; evaluate citation correctness and hallucination rate. |
| Agentic/multi-step | Frontier, balanced | Tool use, recovery, and long-horizon reliability need explicit evaluation. Economy is excluded. |

## External benchmark evidence

- [Artificial Analysis model comparison](https://artificialanalysis.ai/models/) provides independently run intelligence, capability, cost, and performance comparisons. Its own methodology should be read before using a score.
- [Artificial Analysis LLM leaderboard](https://artificialanalysis.ai/leaderboards/models) offers a cross-model snapshot; leaderboard rank is not a task-specific guarantee.
- [Anthropic model selection guidance](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) recommends testing actual prompts and comparing accuracy, quality, and edge cases before upgrading or downgrading.
- Provider model and pricing documentation links are listed above and in `PRICING_SOURCES.md`.

## Catalog coverage limitation

Groq now has three distinct priced text model entries in this app. DeepSeek's current official API pricing page lists only two distinct priced text model SKUs; the app deliberately does not create a fake third entry. This means the assignment's literal three-model requirement is not fully satisfiable for DeepSeek from the current public API catalogue without misrepresenting a duplicate as a distinct model. This limitation is disclosed rather than hidden.

## Judgment and known gaps

This MVP does not claim a measured benchmark score for each catalog row. Tier placement is a defensible first-pass heuristic based on provider positioning, public model comparisons, and relative cost. A robust next iteration would maintain a versioned benchmark matrix by task, with test-set version, exact model snapshot, prompt, scoring rubric, sample size, confidence interval, latency, and cost per successful task. Until that exists, recommendations should be described as candidates to evaluate, never as proven quality-equivalent substitutions.
