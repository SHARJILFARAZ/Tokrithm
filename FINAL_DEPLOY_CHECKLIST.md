# Final deployment verification checklist

Run from the project root in Windows Command Prompt:

```bat
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

All commands must finish successfully. The test count should include the added pricing regression tests.

## Local smoke test
```bat
copy .env.example .env
npm run dev
```
- Open `http://localhost:5173`.
- Test manual entry and AI intake (AI requires server environment variables and a configured durable budget store).
- Test multiple workloads, each optimization lever, and all three model options.
- Generate a report and download the PDF.
- Save a report, open its share URL in an incognito window, and confirm the saved report loads after a hard refresh.
- Submit a lead using a test email; verify database storage. Verify actual email delivery only after a verified sender is configured.
- Confirm no email/company fields appear in the public report or social metadata.

## Production checks
- Deploy the Express + Vite service as one service using `render.yaml`, or configure an equivalent deployment that serves the API and frontend from the same origin.
- Set `APP_URL` to the final public HTTPS origin.
- Configure Supabase and server-side secrets in the host dashboard; never commit `.env`.
- Verify `/api/health` and test the full flow using the deployed URL, not localhost.
- Run Lighthouse mobile and confirm the assignment thresholds.
- Add real screenshots, a recorded demo video, and genuine customer interviews before submission.
