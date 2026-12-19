# Single-service Render deployment guide

Tokrithm now deploys as one same-origin Node/Express service. Express serves the Vite production build, API endpoints, saved-report routes, OG images, and report-specific Open Graph/Twitter metadata. Supabase stores reports/leads and atomic daily AI-budget reservations. Resend sends transactional emails after a verified sender is configured.

**Cost note:** `render.yaml` selects Render's free web-service plan to minimize assessment cost. Free instances can spin down after inactivity and have cold-start delays; check Render's current plan limits before using the URL for a timed evaluation. Upgrade only if always-on availability is essential.

## 1. Prepare Supabase

1. Create a Supabase project.
2. Open SQL Editor and run `supabase.sql`.
3. Copy the project URL and service-role key from Project Settings → API.
4. Keep the service-role key only in the Render secret environment. Never place it in frontend variables or Git.

## 2. Push the canonical project

1. Use the root `Tokrithm` folder containing `package.json`.
2. Do not include `.env`, `node_modules`, `dist`, or `.git` in a source ZIP.
3. Push the verified source to the GitHub repository.
4. Confirm the root `.github/workflows/ci.yml` runs and is green.

## 3. Deploy one Render service

1. In Render, create a Blueprint from the GitHub repository or create a Node Web Service using the included `render.yaml`.
2. Build command: `npm ci && npm run build`.
3. Start command: `npm run start`.
4. Set the following environment variables in Render:
   - `APP_URL`: the exact public Render service URL, without a trailing slash.
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
   - `OPENAI_API_KEY`: a Groq API key (the variable name is retained for compatibility; it is server-only).
   - `OPENAI_BASE_URL=https://api.groq.com/openai/v1`.
   - `OPENAI_MODEL=openai/gpt-oss-120b`.
   - `LLM_INPUT_PRICE_PER_MILLION=0.33` and `LLM_OUTPUT_PRICE_PER_MILLION=0.71` for the configured Groq intake model.
   - `LLM_MAX_COMPLETION_TOKENS=8000`, `DAILY_LLM_BUDGET_USD=5`, and `MAX_INTAKE_CHARS=4000`.
   - `TRUST_PROXY=true` for Render's proxy setup.
   - `RESEND_API_KEY` and `EMAIL_FROM` only after verifying the sender in Resend.
5. Deploy and open `https://YOUR-RENDER-SERVICE.onrender.com/api/health`.
6. Confirm the health response reports configuration readiness. A true readiness flag means environment values are present, not that an end-to-end request has succeeded.

## 4. Production smoke tests

- Open the public site in a private browser session.
- Run manual workload entry and confirm the deterministic report.
- Run AI intake repeatedly; verify success, timeout/error fallback, schema rejection, and daily-budget exhaustion.
- Confirm AI-inferred fields require an explicit review confirmation before calculation.
- Save a report, open `/r/<id>` in a fresh browser, and verify the report is retrieved from Supabase.
- Inspect the public JSON response and confirm it contains no email, company, or other private lead data.
- Check `/og/<id>.svg` and inspect the HTML source of `/r/<id>` for Open Graph and Twitter card tags.
- Submit a test lead using an inbox you control. Verify the Supabase row. After Resend setup, confirm actual delivery and link correctness.
- Check rate limiting, provider-side spend controls, browser console, server logs, mobile layout, PDF print output, and Lighthouse.

Do not claim any production check passed until it has been performed on the deployed URL.
