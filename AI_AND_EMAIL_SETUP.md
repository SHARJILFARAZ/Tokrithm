# AI and email setup

## Groq (OpenAI-compatible AI intake)
1. Create a GroqCloud account and an API key in the Groq console.
2. Keep the key private. Add it only to the server environment (local `.env` or your Render service environment), never to a `VITE_` variable or frontend source.
3. Configure:

```env
OPENAI_API_KEY=your_groq_api_key
OPENAI_BASE_URL=https://api.groq.com/openai/v1
OPENAI_MODEL=openai/gpt-oss-120b
LLM_INPUT_PRICE_PER_MILLION=0.33
LLM_OUTPUT_PRICE_PER_MILLION=0.71
LLM_MAX_COMPLETION_TOKENS=8000
DAILY_LLM_BUDGET_USD=5
```

Groq's free/developer access is subject to rate limits and model availability; it is not unlimited or guaranteed free. The GPT-OSS 120B model page currently lists $0.33/M input and $0.71/M output. Recheck the provider's current price and rate limits before deployment.

AI intake also requires Supabase because the app reserves the daily $5 LLM budget before calling the model. Apply `supabase.sql`, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` server-side. The health endpoint's `aiReady` flag means required configuration is present; it does not prove an end-to-end provider call has succeeded.

## Resend transactional email
1. Create a Resend account at https://resend.com/.
2. For production, add a domain you control under Resend **Domains** and publish the DNS records Resend gives you (typically SPF and DKIM; add the recommended DMARC policy). Wait until Resend marks the domain verified.
3. Create an API key under **API Keys**.
4. Configure these server-only environment variables locally in `.env` or in Render's environment settings:

```env
RESEND_API_KEY=re_xxxxxxxxx
EMAIL_FROM=Tokrithm Reports <reports@your-verified-domain.com>
APP_URL=https://your-tokrithm-service.onrender.com
```

Use an address on the verified domain. Do not use `reports@example.com` in production. For limited testing, Resend may allow its onboarding sender, but recipient restrictions can apply; follow the current Resend dashboard instructions.
5. Restart/redeploy the backend. Check `/api/health`; `emailReady: true` only means the API key and sender are configured. Submit a test report to an inbox you control and verify the message arrives.

## Local development
- Keep `.env` in the project root next to `package.json`.
- Never commit `.env`; `.gitignore` excludes it. Commit `.env.example` only.
- Restart `npm run dev` after changing environment variables.

## Deployment
- Put secrets in the Render service environment settings. Never add provider or Supabase secrets to frontend variables.
- Deploy the single same-origin Express + Vite service using `render.yaml`.
- Set `APP_URL` to the Render service URL, without a trailing slash.
- Configure `EMAIL_FROM` to the verified sender. Express serves the frontend, `/api/*`, `/r/:id`, `/report/:id`, and `/og/:id.svg` from one origin.

## Intake token budget and email delivery notes (2026-12-20)

- AI intake reserves the configured maximum completion budget before calling the model. The default completion budget is now 8,000 tokens (maximum 8,000) to reduce truncated JSON responses. If the provider still ends with `finish_reason=length`, the API returns an actionable 422 response and leaves manual entry available.
- The server validates all AI fields against the catalog and schema. It does not invent unresolved provider/model identities or silently coerce placeholder numeric values.
- Lead capture is persisted independently from email delivery. If Resend is unavailable or delivery fails, the API reports that the lead was saved and email was not sent, rather than making the user submit the lead again.
- A custom sending domain is not required to deploy the application, but it is normally required to send transactional mail to arbitrary recipients. Resend's test sender is restricted to verified/test recipients; do not claim customer email delivery works until a real inbox test succeeds. Never commit provider keys or paste them into GitHub issues.
