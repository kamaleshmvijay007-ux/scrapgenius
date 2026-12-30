# ScrapGenius — Production Launch & Security Setup Guide (`v120`)

These are the **external founder actions** that cannot be committed to Git (never paste secrets in chat or code!).

## 1. Required Render Backend Environment Variables
Set these in **Render Dashboard → `scrapgenius-backend` → Environment**:

| Variable | Purpose |
|---|---|
| `DEV_PIN` | Strong random 8–16 char Developer Console PIN (replaces demo default; verified via constant-time compare + 5-strike 15-min lockout) |
| `SESSION_SECRET` | Random 32-byte hex secret (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`) for signed OTP session tokens |
| `RAZORPAY_KEY_ID` | Live KYC Razorpay Key ID (`rzp_live_...`) |
| `RAZORPAY_KEY_SECRET` | Live KYC Razorpay Secret |
| `RAZORPAY_WEBHOOK_SECRET` | Secret for **`POST /api/webhooks/razorpay`** (`payment.captured`, `payment.failed`, `refund.processed`) |
| `ALERT_WEBHOOK_URL` | HTTPS Discord / Slack / Telegram-proxy webhook for instant founder alerts on `TAMPER`, `DEV_AUTH_FAIL`, `PARTNER_BLOCK`, `RAZORPAY_WEBHOOK_INVALID` |
| `RESEND_API_KEY` | Optional: enables real email OTP delivery on `/api/auth/otp/request` (without it, API honestly returns `sandbox-preview`) |
| `RESEND_FROM` | e.g. `ScrapGenius <noreply@scrapgenius.in>` |
| `TRUST_PROXY_HOPS` | Default `1` on Render (hardens `X-Forwarded-For` rate limiting) |

## 2. Razorpay Webhook Setup
1. Razorpay Dashboard → **Settings → Webhooks → Add New Webhook**
2. URL: `https://scrapgenius-backend.onrender.com/api/webhooks/razorpay`
3. Secret: exact value of `RAZORPAY_WEBHOOK_SECRET`
4. Events: `payment.captured`, `payment.failed`, `refund.processed`

## 3. Supabase Row-Level Security (RLS) SQL
Run inside **Supabase SQL Editor** before high-volume public traffic:

```sql
ALTER TABLE sg_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE sg_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sg_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE sg_audit_logs ENABLE ROW LEVEL SECURITY;

-- Restrict direct browser anon access; serve writes/reads through Render service role key!
REVOKE ALL ON sg_orders FROM anon;
REVOKE ALL ON sg_profiles FROM anon;
REVOKE ALL ON sg_audit_logs FROM anon;
```
*(After revoking `anon`, update Render `SUPABASE_ANON_KEY` to your **service_role** key ONLY on Render server — NEVER in frontend JS!)*

## 4. Custom Domain (`scrapgenius.in`) — Donor Trust Boost
1. Buy `scrapgenius.in` (or `.com`) at Cloudflare / Namecheap / GoDaddy.
2. Add DNS `CNAME` pointing to `kamaleshmvijay007-ux.github.io` (GitHub Pages → Custom Domain → Enforce HTTPS).
3. Update `OFFICIAL_DOMAIN` inside **Developer Console → 🏢 About & Trust** and add matching `care@scrapgenius.in` + **Grievance Officer** email (raises Trust AI score from `88` → `100/100`).

## 5. Legal & DPDP Act 2023 Checklist
- Have a qualified Indian lawyer review `terms.html`, `privacy.html`, Refund Policy, and Official-Only Donation Disclaimer.
- Keep **Cash Donation Fund OFF** until official company/trust bank account + KYC (+ **12A/80G** if NGO) are active.
- Enable **Daily Automated Backups** inside Supabase Dashboard.

## 6. Always-On Backend & Android APK
- Upgrade Render from Free Tier → Starter ($7/mo) to remove ~30–50s cold-start sleep delays.
- Build Play Store APK/AAB via Capacitor (`capacitor.config.json` already present):
  ```bash
  npx cap add android && npx cap sync android && npx cap open android
  ```
