# Deployment Guide — Your Blueprint

This guide covers deploying to Vercel (recommended), connecting Lemon Squeezy, Supabase, and switching to your custom domain when ready.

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
| `LEMONSQUEEZY_API_KEY` | Lemon Squeezy → Settings → API |
| `LEMONSQUEEZY_STORE_ID` | Your store ID |
| `LEMONSQUEEZY_VARIANT_ID` | Your Blueprint product variant ID |
| `LEMONSQUEEZY_WEBHOOK_SECRET` | From webhook setup (step 4) |
| `LEMONSQUEEZY_TEST_MODE` | `true` while testing |
| `OPENAI_API_KEY` | OpenAI API key for report generation |
| `OPENAI_MODEL` | `gpt-4o-mini` (or `gpt-4o`) |
| `INTERNAL_API_SECRET` | Random long string (protects `/api/generate-report`) |

Redeploy after saving env vars.

## 4. Lemon Squeezy setup

1. Create store + one-time product (Blueprint price).
2. Copy **Store ID** and **Variant ID**.
3. Settings → **API** → create API key.
4. Settings → **Webhooks** → add webhook:
   - **URL:** `https://your-blueprint.vercel.app/api/webhooks/lemonsqueezy`
   - **Event:** `order_created`
   - Copy **Signing secret** → `LEMONSQUEEZY_WEBHOOK_SECRET`
5. Enable **Test mode** in Lemon Squeezy while developing.

### Test payment flow (Lemon)

1. Open `https://your-blueprint.vercel.app/form`
2. Complete form → pay with Lemon Squeezy test card
3. In Supabase `submissions` table, confirm:
   - `payment_status` = `paid`
   - `report_status` moves `pending` → `generating` → `ready`
4. Thank-you page → progress page → **`/blueprint/[id]`**

If webhook fails, check Vercel function logs and that the webhook URL matches exactly.

## 5. Local development notes

- UI work: `npm run dev` on localhost is fine.
- PDF export locally needs Google Chrome or `PUPPETEER_EXECUTABLE_PATH`.
- Add to `.env.local` (never commit):

```bash
INTERNAL_API_SECRET=your-local-secret
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_URL=http://127.0.0.1:3000
LEMONSQUEEZY_API_KEY=...
LEMONSQUEEZY_STORE_ID=...
LEMONSQUEEZY_VARIANT_ID=...
LEMONSQUEEZY_WEBHOOK_SECRET=...
```

## 6. End-to-end flow (production)

```text
Form → create-checkout → Supabase (pending)
     → Lemon Squeezy checkout → user pays
     → /api/webhooks/lemonsqueezy marks paid + triggers report generation
     → OpenAI stages → report_json saved (ready)
     → Progress page polls /api/report-status
     → /blueprint/[id] shows ReportPages3 + download
```

## 7. Switch to your custom domain (when ready to go public)

1. Vercel → Project → **Domains** → add your domain.
2. Update DNS at your registrar (Vercel shows the records).
3. Change `NEXT_PUBLIC_APP_URL` to `https://yourdomain.com`.
4. Lemon Squeezy → update webhook endpoint URL to the new domain.
5. Redeploy.
6. Run one full test in Lemon test mode, then switch to live mode.

This is a config change only — no code changes required.

## 8. Go-live checklist

- [ ] Supabase columns: `review`, `report_json`, `report_status`
- [ ] Lemon env vars set on Vercel
- [ ] Lemon webhook returns 200 on `order_created`
- [ ] Report generation completes (`report_status = ready`)
- [ ] Progress page unlocks when ready
- [ ] `/blueprint/[id]` shows personalized report
- [ ] Sign-in by email works
- [ ] PDF download works on Vercel
- [ ] Custom domain attached (optional until public launch)
- [ ] Lemon live mode for real sales