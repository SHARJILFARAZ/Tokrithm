# Retrospective

## 1. The hardest technical problem

The most important correctness risk was applying optimization levers to overlapping portions of traffic. If batch processing, prompt caching and routing are each calculated against the original full workload, the sum can claim savings from the same tokens or requests more than once. The engine therefore applies levers sequentially to eligible residual spend and keeps the traffic shares explicit. Routing is limited to eligible task types and the non-batch share; cache savings are based on repeated input tokens rather than output tokens. Regression tests check relationships between levers, not only a single expected total. This matters because a plausible final number can hide a flawed intermediate calculation.

## 2. A product decision that became more conservative

A lower-priced model is not automatically a safe replacement. The product uses a quality floor and task eligibility to filter comparisons, and the interface explains that model tiers are screening heuristics rather than guarantees. Routing is restricted to tasks where a lower-cost candidate is more plausible, such as classification/extraction and summarisation. This makes the savings estimate less aggressive for some workloads, but it avoids implying that code generation, complex reasoning or customer-critical support traffic can be moved solely on price. The next improvement would be to let teams supply evaluation results from their own prompts and use those results to inform routing eligibility.

## 3. How the natural-language intake is constrained

The intake flow is designed to create a draft workload, not to decide the cost. The prompt requests structured workload fields and identifies inferred values so the user can review them. The server validates the returned structure with Zod and enforces bounds on values such as request volume, token counts, ratios, task type and quality requirement. Invalid output, provider failure or timeout should leave the manual workload-entry path available. This separation is deliberate: language models can help translate a description into fields, while deterministic TypeScript code performs the arithmetic. The remaining product challenge is improving extraction confidence for ambiguous cadence, multiple workloads and missing token-volume details.

## 4. Use of development tools

Development used ChatGPT as an implementation and review assistant for scaffolding, code discussion, test ideas and documentation refinement. The repository and behaviour were checked through local commands and deployed workflows rather than treating generated suggestions as authoritative. Pricing assumptions were compared with provider documentation, and the deterministic engine keeps cost arithmetic outside the language model. The tool was not used as evidence of customer research, deployment success or independent model quality. The final review should be able to explain the main code paths, the sequential optimization logic, the validation boundary and the known limitations without relying on the tool.

## 5. Self-assessment

- **Engineering discipline:** 7/10. The project has a repeatable local verification sequence and a documented release history. Further improvement would be to keep the release evidence and customer discovery notes current as part of each change.
- **Code quality:** 7/10. The code separates UI, API, schemas, model catalogue and deterministic calculations, with automated tests. Provider-specific billing behaviour and distributed operational controls remain areas for improvement.
- **Product design:** 8/10. The product explains the workflow from workload intake to savings report and provides a clear quality-first message. Additional usability testing on smaller screens would strengthen the interaction design.
- **Problem-solving:** 8/10. The optimization sequence and lazy-loaded chart address both calculation correctness and initial page performance. More production traffic and provider-specific test cases are needed to validate edge cases.
- **Product thinking:** 7/10. The free audit and shareable report create a low-friction entry point. The next major learning step is structured discovery with real LLM API spend owners and validating the commercial assumptions with evidence.
