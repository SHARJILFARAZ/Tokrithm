# Free deployment guide (student/demo use)

Tokrithm is a two-service application: a static React/Vite frontend and an Express API. Supabase stores reports/leads and the daily LLM budget. Resend sends report emails. The frontend can be deployed without secrets; all secrets belong only on the API host.

## Suggested no-cost demo stack

- Frontend: Netlify Free or Cloudflare Pages (static hosting).
- API: Render free web service, if the free web-service option is available to your account/region. It may sleep when idle, so the first request can be slow. If Render no longer offers a suitable free service, use another host with a free Node service tier.
- Database: Supabase Free. Free projects may pause after inactivity and have storage/usage limits; do not use this as production infrastructure without reviewing current limits.
- Email: Resend free allowance, subject to sender/domain verification and current provider limits.
- LLM: optional. Keep AI disabled until a provider key, valid model ID, accurate model token prices, and a provider-side spending limit are configured. AI inference is not necessarily free.

Provider free tiers and terms change. Verify current limits and acceptable-use terms before deployment. Vercel Hobby is restricted to personal/non-commercial use; use it only if your use complies with its current terms.

## 1. Prepare Supabase

1. Create a Supabase project.
2. Open SQL Editor and run `supabase.sql`.
3. Copy the project URL and service-role key from Project Settings → API.
4. Never put the service-role key in frontend variables or commit it to Git.

## 2. Deploy the API to Render

1. Push this repository to GitHub.
2. Create a Render Web Service from the repository.
3. Runtime: Node. Build command: `npm install && npm run build`. Start command: `npm run start`.
4. Set environment variables in Render: `PORT` (provided automatically), `APP_URL` (your frontend URL), `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` (optional), `EMAIL_FROM` (verified sender), `OPENAI_API_KEY` (optional), `OPENAI_MODEL` (a model ID enabled for your API account), `OPENAI_BASE_URL`, `DAILY_LLM_BUDGET_USD=5`, `LLM_INPUT_PRICE_PER_MILLION`, `LLM_OUTPUT_PRICE_PER_MILLION`, and `MAX_INTAKE_CHARS=4000`.
5. Deploy and verify `https://YOUR-API/api/health` returns `{ "ok": true, ... }`.

## 3. Deploy the frontend

1. Create a Netlify site from the same repository (base directory is the project root).
2. Build command: `npm install && npm run build`.
3. Publish directory: `dist`.
4. Configure a rewrite/proxy so `/api/*` and `/og/*` to the API, and `/r/*` to the frontend SPA are forwarded to the Render API. Update `netlify.toml` with the actual API host before deploying.
5. Set `APP_URL` on the API host to the final frontend URL, then redeploy the API.

## 4. Final smoke tests

- Open the frontend and run the sample workload.
- Confirm `/api/health` is healthy.
- Confirm AI intake gives the manual fallback when no LLM key is configured.
- With Supabase configured, create a report, open its public URL in a private browser, and confirm no email/company details appear.
- Submit a test lead using an address you control; verify the row in Supabase.
- Configure a verified Resend sender and verify email delivery.
- Check browser console, API logs, mobile layout, and Lighthouse. Do not claim these checks passed until actually run.
