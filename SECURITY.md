# Security and release checklist

- Never commit `.env`, API keys, Supabase service-role keys, database passwords, or Resend keys.
- If a secret is accidentally included in an archive, chat, or commit, revoke/rotate it at the provider and update the secret store. Deleting the file later does not revoke the credential.
- Keep provider and Supabase service-role credentials on the API server only. Never use a `VITE_` prefix for secrets.
- The public report endpoint uses an allowlist projection and anonymizes workload names. Review the serialized public report whenever its schema changes.
- The in-memory API rate limiter is suitable only for a single API instance and is not a durable distributed limiter. Use a shared store such as Redis before horizontally scaling.
- The Supabase atomic daily reservation is an application-side budget guard, not a substitute for provider-side account spending limits and billing alerts.
- Before release, test malformed input, oversized bodies, concurrent budget reservations, public-report privacy, lead persistence, and actual email delivery.
