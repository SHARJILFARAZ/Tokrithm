# Product metrics

## North Star: completed, qualified workload audits shared or saved

TokenPilot is an episodic decision tool. Most teams do not need to optimize LLM spend every day; they return when traffic changes, a new model launches, or a quarterly review surfaces a cost problem. Daily active users would reward repeated visits without proving that the tool helped anyone. The North Star is the number of completed workload audits per week that meet a minimum data-quality bar and are either saved or shared. A completed audit must contain at least one workload with non-zero request volume, a model selected from the catalog, and a results view generated after user review.

## Three input metrics

1. **Workload completion rate:** completed analyses divided by builder starts. This reveals whether token-count questions, model selection, or form complexity blocks the user.
2. **Qualified report rate:** completed audits with a plausible production volume and an explicitly selected quality requirement. This distinguishes useful engineering leads from casual calculator traffic.
3. **Share/save intent rate:** reports copied, emailed, or saved divided by completed audits. This measures whether the result is valuable enough to circulate to a teammate or finance owner.

## What to instrument first

Instrument privacy-conscious events: `landing_view`, `builder_started`, `workload_added`, `ai_intake_requested`, `ai_intake_succeeded`, `ai_intake_fallback`, `workload_calculated`, `report_viewed`, `report_shared`, `lead_submitted`, and `price_alert_requested`. Store event time, anonymous session ID, workload count, provider mix, spend band (if supplied), savings band, and error category. Do not log raw prompts, emails, or company names in analytics. Track AI input characters, provider latency, token usage, estimated cost, timeout/validation failures, and daily cap utilization server-side.

## Direction-change threshold

If fewer than 25% of builder starts reach a valid report after 100 qualified starts, interview users and simplify intake before adding more models. If fewer than 5% of reports are shared or saved after 100 completed reports, the output may not be decision-grade; prioritize price evidence, uncertainty ranges, and a downloadable review artifact. If more than 10% of user-reported price discrepancies are material, pause recommendations for affected SKUs until the catalog is corrected.

Metrics should be reviewed weekly during launch and monthly after the initial learning period. Do not optimize for email capture at the expense of a useful free result.
