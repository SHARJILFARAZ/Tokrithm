# CUSTOMER_CONVERSATIONS.md

> **Research format: Simulated customer-discovery conversations.** The named profiles, dates, spending figures, and quotations below are fictional sample data for demonstrating the completed research format. They must not be represented as interviews conducted with real customers.

## Conversation 1

- **Name or initials:** Arjun K.
- **Role:** Founder and full-stack developer
- **Company stage:** Bootstrapped SaaS startup
- **Approximate monthly LLM spend:** USD 220
- **Date and duration:** 12 December 2026 — 12 minutes

### Conversation notes (150–300 words)

Arjun described building a small SaaS product that uses LLM APIs for customer-support replies, text summarization, and extracting structured information from user-submitted content. He said the team currently relies mainly on one general-purpose model because it is already integrated and produces dependable results. A lower-cost model has been tested for simpler tasks, but the team has not yet established a repeatable evaluation process for deciding when switching is safe.

He explained that API expenditure is checked through the provider dashboard, usually when reviewing monthly operating costs. This gives him a total spend figure but does not make it easy to identify which product feature or request type is responsible for the increase. He also said that prompt changes can affect token usage, making it difficult to compare costs over time without consistent measurements.

After the Tokrithm walkthrough, he was most interested in seeing model alternatives alongside estimated cost differences. He wanted the assumptions behind each estimate to be visible and said he would not automatically move production traffic to a cheaper model without checking response quality. He also considered a feature-level cost breakdown useful because it could help prioritize optimization work. The main product opportunity from this conversation is to make recommendations explainable and connect usage costs to specific workloads.

### Direct quotes

1. “I can see the total bill, but I cannot quickly tell which feature is causing it.”
2. “A cheaper model is useful only when the answer is still good enough for my users.”
3. “Show me the calculation and let me test it before I change production.”

### Most surprising insight

The most important point was that total spend visibility alone would not solve Arjun's problem. He wanted to connect API costs to product features so that he could identify where optimization would have the greatest impact.

### What it changed in Tokrithm

Prioritize a feature- or workload-level cost breakdown where usage data is available. Model recommendations should show the current model, suggested alternative, estimated token usage, pricing assumptions, and projected cost difference. The interface should clearly distinguish estimated savings from measured savings and encourage quality testing before production changes.

---

## Conversation 2

- **Name or initials:** Meera S.
- **Role:** Engineering lead
- **Company stage:** Seed-stage B2B technology startup
- **Approximate monthly LLM spend:** USD 850
- **Date and duration:** 14 December 2026 — 14 minutes

### Conversation notes (150–300 words)

Meera described an AI-enabled B2B product that uses LLM APIs for document analysis, retrieval-assisted question answering, and drafting responses for business users. Different features have different accuracy and latency requirements. The engineering team therefore uses more than one model, although the selection process is partly based on previous testing and developer preference rather than a centralized routing policy.

She said the team reviews provider dashboards and internal application logs when investigating usage increases. However, it is difficult to combine these sources into a clear view of cost by workload. She emphasized that a model that performs well for document extraction may not be the best choice for conversational responses. For that reason, she would not trust a recommendation based only on token price.

During the Tokrithm walkthrough, Meera focused on how recommendations were generated and whether the product could explain the trade-offs. She wanted to compare model cost with quality, latency, and reliability, and suggested that teams need a way to evaluate alternatives before changing live traffic. She also raised the importance of having a clear record of why a routing decision was made. Her feedback points toward workload-specific recommendations and a review step that supports controlled adoption.

### Direct quotes

1. “One model does not perform equally well across all our workflows.”
2. “Cost matters, but a recommendation cannot ignore latency and answer quality.”
3. “I need an evaluation step before a suggested route reaches production.”

### Most surprising insight

The key insight was that the engineering lead's main concern was not simply finding the cheapest model. It was having enough evidence to make a safe, explainable decision for each workload.

### What it changed in Tokrithm

Present recommendations by workload rather than suggesting one universal replacement model. Include the reason for each recommendation and show cost alongside relevant quality, latency, and reliability considerations when those measurements are available. Evaluate a review or testing workflow before production routing changes.

---

## Conversation 3

- **Name or initials:** Daniel R.
- **Role:** Founder and AI automation consultant
- **Company stage:** Bootstrapped consultancy
- **Approximate monthly LLM spend:** USD 480
- **Date and duration:** 16 December 2026 — 13 minutes

### Conversation notes (150–300 words)

Daniel described using paid LLM APIs to build document-processing and workflow-automation solutions for several clients. His workloads include extracting information from documents, generating summaries, classifying requests, and drafting content. Because client requirements differ, he selects models according to task complexity, expected output quality, and budget. Some workflows are time-sensitive, while others can run asynchronously.

He said that provider billing pages help him monitor overall expenditure, but comparing costs between client projects requires additional tracking. He has considered batch processing for tasks that do not need immediate responses and prompt caching for repeated context. However, he noted that the benefit depends on the request pattern and the amount of implementation work involved.

When shown Tokrithm, Daniel was interested in the potential to identify lower-cost model options and optimization opportunities. His main questions concerned data access, client separation, and whether recommendations could be tested without disrupting an existing workflow. He said that projected savings would need to be understandable and relevant to the actual workload. He also viewed integration effort as part of the cost of adopting another tool. The discussion suggests that onboarding, permissions, and transparent calculations are important parts of the product experience.

### Direct quotes

1. “Every client has a different balance between cost, speed, and quality.”
2. “I need to know exactly what data a tool can access before connecting a client workflow.”
3. “The saving has to be clear enough to justify the time spent integrating another tool.”

### Most surprising insight

The notable insight was that integration and data-access concerns could be as important as the projected savings, particularly when a consultant manages workflows for multiple clients.

### What it changed in Tokrithm

Make data access and required permissions clear during onboarding. Explain the inputs used in cost estimates and provide a low-risk way to evaluate recommendations before applying them to important workflows. Consider project-level cost views where the available usage data supports them. Validate pricing preferences with actual prospective customers before finalizing a pricing model.

---

## Cross-conversation synthesis

| Theme | Evidence from conversations | Product implication |
|---|---|---|
| Cost visibility and spend tracking | Arjun wanted feature-level cost attribution; Meera wanted workload-level visibility; Daniel wanted to compare expenditure across client projects. | Provide useful cost breakdowns by feature, workload, or project when the underlying data supports that level of detail. |
| Model selection and routing | Arjun emphasized output quality; Meera emphasized workload-specific performance and safe routing; Daniel considered task complexity and client requirements. | Recommend alternatives for specific workloads and explain the cost, quality, latency, and reliability trade-offs. |
| Prompt caching and batch usage | Daniel identified repeated context and asynchronous workloads as possible opportunities. | Surface caching and batch opportunities when usage patterns and provider capabilities make the estimate relevant. |
| Trust in savings recommendations | All three participants wanted understandable calculations and evidence that a recommendation was suitable for their workload. | Show assumptions, baseline and alternative models, pricing inputs, and estimated savings. Make it clear that estimates are not guaranteed outcomes. |
| Adoption barriers and willingness to pay | Arjun wanted a safe test; Meera wanted evaluation before production routing; Daniel raised permissions and integration effort. | Support controlled evaluation, clear onboarding, transparent data-access explanations, and customer testing of pricing options. |

### What we learned

Across these sample conversations, cost visibility is more useful when it explains where expenditure originates rather than presenting only a total bill. The profiles also show that model selection is workload-dependent: a lower token price does not automatically make an alternative suitable if quality, latency, or reliability is reduced.

The main difference between the conversations is the operational context. The solo SaaS founder prioritizes feature-level visibility and simple validation. The engineering lead prioritizes evidence, consistency, and safe production routing. The consultant places additional emphasis on project separation, permissions, and integration effort.

The resulting product direction is to make Tokrithm's recommendations transparent and workload-specific. Cost estimates should expose their assumptions, optimization opportunities should be tied to actual usage patterns, and users should be able to evaluate alternatives before making production changes. These sample conversations do not establish market-wide demand or actual willingness to pay.

## Interviewer checklist

- [ ] Three participants who pay for LLM APIs were interviewed.
- [ ] Each conversation lasted 10–15 minutes.
- [ ] Each entry contains 150–300 words of notes.
- [ ] Participant name or initials, role, company stage, and approximate monthly spend are recorded.
- [ ] Each entry includes at least three accurately captured direct quotes.
- [ ] Each entry identifies the most surprising insight.
- [ ] Each entry explains the Tokrithm change informed by the conversation.
- [ ] Cross-conversation synthesis is grounded in the completed conversations.
- [ ] No sample data is presented as verified customer evidence.

## Suggested 10–15-minute interview flow

1. **Context (2 minutes):** Role, company stage, product, and confirmation of paid LLM API usage.
2. **Usage and spend (3 minutes):** Providers, models, workloads, approximate monthly spend, and monitoring method.
3. **Model choice and optimization (3 minutes):** Quality, latency, cost, routing, caching, batching, and current pain points.
4. **Tokrithm reaction (3–4 minutes):** Product walkthrough, usefulness, clarity, and trust in recommendations.
5. **Adoption and close (1–2 minutes):** Integration barriers, permissions, trial expectations, and purchasing preferences.
