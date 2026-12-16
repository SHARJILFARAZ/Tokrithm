# LLM prompts and output schema

## Purpose and boundary

The LLM is used only to translate a natural-language description into draft workload fields. It does not calculate costs, choose the final optimization, rank model recommendations, or write report totals. The browser displays extracted values for review. All returned data is untrusted until it passes Zod validation.

## System prompt (current)

```text
You convert a founder's LLM workload description into strict JSON. Return only {"workloads":[...],"inferredFields":[...]}. Each workload must contain name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare. Use only task values: chat, classification/extraction, summarisation, code generation, RAG/Q&A, agentic/multi-step. Quality must be must stay frontier, good enough is fine, or cheapest that works. Estimate unknown token counts conservatively and use reasonable numeric values. Do not invent a model ID if unclear; select only from the exact model catalog injected below. Do not infer company identity. Return an inferredFields array; for EVERY field value estimated, assumed, or not explicitly stated by the user, include {lineIndex,field,reason}. Use only fields name, provider, modelId, requests, inputTokens, outputTokens, task, quality, repeatedPrefix, batchShare. If a number is guessed, it MUST be flagged. JSON only.

Exact model catalog (injected at runtime from src/lib/models.ts):
{{MODEL_CATALOG}}
```

## User message

The user's plain-English description is sent as the user message, limited to `MAX_INTAKE_CHARS` (4,000 by default). No other user profile or personal data is added. The server injects the exact provider/model IDs from the versioned catalog into `{{MODEL_CATALOG}}` at runtime.

## Expected JSON shape

```json
{
  "workloads": [
    {
      "name": "Support assistant",
      "provider": "OpenAI",
      "modelId": "gpt-6.2-sol",
      "requests": 180000,
      "inputTokens": 2400,
      "outputTokens": 420,
      "task": "chat",
      "quality": "good enough is fine",
      "repeatedPrefix": 0.35,
      "batchShare": 0.1
    }
  ],
  "inferredFields": [
    {"lineIndex":0,"field":"inputTokens","reason":"Estimated from the phrase 'long system prompt'."}
  ],
  "inferredFields": []
}
```

## Validation

`src/lib/validation.ts` uses Zod to require 1–10 workloads; names of 1–80 characters; positive integer requests and token counts within defined caps; enumerated task/quality values; and ratios between 0 and 1. Unknown model IDs are mapped to a safe provider default in the client and must be reviewed. The UI flags AI-inferred rows. Validation failure, provider errors, missing API keys, timeouts, and daily cap exhaustion all return a clear error and leave the manual form usable.

## Why this prompt

- A fixed field list makes the result straightforward to validate.
- Enumerated task and quality values avoid inconsistent labels.
- `inferredFields` makes uncertainty visible rather than pretending the user supplied exact values.
- It explicitly forbids guessing a model identifier and personal/company identity.
- JSON-only output reduces parsing ambiguity, while Zod remains the actual trust boundary.

## What did not work / next prompt iteration

A brittle early approach would assume every user description refers to one workload and silently fill missing counts. That fails on mixed workloads such as “support chat plus overnight tagging.” The current prompt explicitly requests a workload array and inferred-field annotations. Another failure case is a vague description (“we have lots of requests”). The schema rejects zero/missing values; the interface should ask the user to correct them rather than present a fabricated precise estimate. Before submission, run the examples in `tests/` and add at least three adversarial prompt fixtures (ambiguous model alias, two distinct jobs, and missing volume) against the configured provider.
