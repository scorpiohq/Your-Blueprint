# Deployment Guide — Your Blueprint

This guide covers deploying to Vercel (recommended), connecting Polar, Supabase, and switching to your custom domain when ready.

## 1. Supabase schema

Run in **Supabase → SQL Editor**:

```sql
alter table public.submissions
  add column if not exists review jsonb,
  add column if not exists report_json jsonb,
  add column if not exists report_status text default 'pending';
```

Migration files live in [`supabase/migrations/`](supabase/migrations/).

## 2. Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
3. Deploy once (env vars can be added after).
4. Copy your deployment URL, e.g. `https://your-blueprint.vercel.app`.

## 3. Environment variables (Vercel → Project → Settings → Environment Variables)

Copy from [`.env.example`](.env.example):

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_APP_URL` | `https://your-blueprint.com` (primary domain) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase anon/publishable key |
| `SUPABASE_SECRET_KEY` | Supabase service role key |
| `POLAR_ACCESS_TOKEN` | Polar → Settings → Access Tokens (sandbox or production) |
| `POLAR_ENVIRONMENT` | `sandbox` while testing, then `production` |
| `POLAR_PRODUCT_ID` | Polar product ID for the Blueprint |
| `POLAR_WEBHOOK_SECRET` | From webhook setup (step 4) |
| `OPENAI_API_KEY` | OpenAI API key for report generation |
| `OPENAI_MODEL` | `gpt-4o-mini` (or `gpt-4o`) |
| `INTERNAL_API_SECRET` | Random long string (protects `/api/generate-report`) |

Redeploy after saving env vars.

## 4. Polar setup

1. Create a one-time product (Blueprint price) in the **sandbox** org first.
2. Copy the **Product ID** → `POLAR_PRODUCT_ID`.
3. Settings → **Access Tokens** → create a token with `checkouts:write` and `products:read` → `POLAR_ACCESS_TOKEN`.
4. Set `POLAR_ENVIRONMENT=sandbox`.
5. Settings → **Webhooks** → add endpoint:
   - **URL:** `https://your-blueprint.vercel.app/api/webhooks/polar`
   - **Events:** `order.paid`
   - **API version:** `2026-10`
   - Copy **Signing secret** → `POLAR_WEBHOOK_SECRET`
6. For local testing, run `npx polar webhook listen --forward-to localhost:3000/api/webhooks/polar` and use the printed secret in `.env.local`.

### Test payment flow (Polar sandbox)

1. Open `https://your-blueprint.vercel.app/form` (or localhost)
2. Complete form → pay on Polar sandbox checkout
3. In Supabase `submissions` table, confirm:
   - `payment_status` = `paid`
   - `report_status` moves `pending` → `generating` → `ready`
4. Thank-you / progress page → **`/blueprint/[id]`**

If webhook fails, check Vercel function logs and that the webhook URL matches exactly (no trailing slash / redirects).

## 5. Local development notes

- UI work: `npm run dev` on localhost is fine.
- PDF export locally needs Google Chrome or `PUPPETEER_EXECUTABLE_PATH`.
- Add to `.env.local` (never commit):

```bash
INTERNAL_API_SECRET=your-local-secret
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_URL=http://127.0.0.1:3000
POLAR_ACCESS_TOKEN=polar_oat_...
POLAR_ENVIRONMENT=sandbox
POLAR_PRODUCT_ID=...
POLAR_WEBHOOK_SECRET=whsec_...
```

## 6. End-to-end flow (production)

```text
Form → start-checkout → Supabase (pending)
     → Polar checkout → user pays
     → /api/webhooks/polar (order.paid) marks paid + triggers report generation
     → OpenAI stages → report_json saved (ready)
     → Progress page polls /api/report-status
     → /blueprint/[id] shows ReportPages3 + download
```

## 7. Switch to your custom domain (when ready to go public)

1. Vercel → Project → **Domains** → add your domain.
2. Update DNS at your registrar (Vercel shows the records).
3. Change `NEXT_PUBLIC_APP_URL` to `https://yourdomain.com`.
4. Polar → update webhook endpoint URL to the new domain.
5. Redeploy.
6. Run one full sandbox test, then switch `POLAR_ENVIRONMENT=production` with a production token + product ID + webhook.

This is a config change only — no code changes required.

## 8. Go-live checklist

- [ ] Supabase columns: `review`, `report_json`, `report_status`
- [ ] Polar env vars set on Vercel
- [ ] Polar webhook returns 2xx on `order.paid`
- [ ] Report generation completes (`report_status = ready`)
- [ ] Progress page unlocks when ready
- [ ] `/blueprint/[id]` shows personalized report
- [ ] Sign-in by email works
- [ ] PDF download works on Vercel
- [ ] Custom domain attached (optional until public launch)
- [ ] Polar production mode for real sales
