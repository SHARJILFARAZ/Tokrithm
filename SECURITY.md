# Security and release checklist

- Never commit `.env`, API keys, Supabase service-role keys, database passwords, or Resend keys.
- If a secret is accidentally included in an archive, chat, or commit, revoke/rotate it at the provider and update the secret store. Deleting the file later does not revoke the credential.
- Keep provider and Supabase service-role credentials on the API server only. Never use a `VITE_` prefix for secrets.
- The public report endpoint uses an allowlist projection and anonymizes workload names. Review the serialized public report whenever its schema changes.
- The in-memory API rate limiter is suitable only for a single API instance and is not a durable distributed limiter. Use a shared store such as Redis before horizontally scaling.
- The Supabase atomic daily reservation is an application-side budget guard, not a substitute for provider-side account spending limits and billing alerts.
- Before release, test malformed input, oversized bodies, concurrent budget reservations, public-report privacy, lead persistence, and actual email delivery.


## Implemented API safeguards in this source snapshot

- Express JSON request bodies are limited to 32 KB.
- All `/api` routes share an in-process per-IP limit of 20 requests per rolling 60-second window. This is a single-instance safeguard; it is not distributed across multiple Render instances.
- AI intake text is limited to 4,000 characters. The environment setting may lower this limit but cannot raise it above 4,000.
- The application-side daily LLM reservation uses an atomic Supabase function and cannot be configured above USD $5/day in this source version. Reservations are conservative holds and are not reconciled/refunded after failed provider calls.
- The provider key must also have a provider-side spend cap/billing alert configured where available. The application cap is an estimate based on configured token prices and the maximum completion token count, not a substitute for provider billing controls.

Before release, test these protections on the deployed service and inspect Supabase `llm_daily_usage` reservations. Do not run multiple API instances unless the rate limiter is moved to a shared store.
