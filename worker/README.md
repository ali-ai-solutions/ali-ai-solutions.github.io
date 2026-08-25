# Ali AI — Contact Worker

A tiny Cloudflare Worker that receives the inquiry form submission from the
static GitHub Pages site and relays it as an email via [Resend](https://resend.com),
to `alijoyiaofficial.pk@gmail.com`. GitHub Pages can only serve static files, so this
worker is the "backend" — it lives outside the Pages deploy and is the only
place that ever sees the Resend API key.

## One-time setup

1. **Create a free Resend account** at https://resend.com and verify a sending
   domain (or use Resend's onboarding domain for testing). Get an API key from
   the dashboard.
2. **Create a free Cloudflare account** at https://dash.cloudflare.com (Workers
   free tier is generous and needs no credit card for this use case).
3. Install dependencies:
   ```bash
   cd worker
   npm install
   ```
4. Log in to Cloudflare from the CLI:
   ```bash
   npx wrangler login
   ```
5. Edit `wrangler.toml`:
   - `ALLOWED_ORIGIN` — your GitHub Pages URL(s), comma-separated (add
     `http://localhost:5173` too while developing).
   - `CONTACT_FROM` — an address on the domain you verified in Resend, e.g.
     `Ali AI <inquiries@yourdomain.com>`. Resend rejects sends from unverified
     domains.
   - `CONTACT_TO` — already set to `alijoyiaofficial.pk@gmail.com`.
6. Set the secret (never goes in wrangler.toml or git):
   ```bash
   npm run secret:resend
   ```
   Paste the Resend API key when prompted.
7. Deploy:
   ```bash
   npm run deploy
   ```
   Wrangler prints the live URL, e.g. `https://ali-ai-contact-worker.<subdomain>.workers.dev`.

## Wire it up to the frontend

Copy that URL into the frontend's contact API config:

- **Local dev:** create `.env.local` in the project root (already gitignored) with:
  ```
  VITE_CONTACT_API_URL=https://ali-ai-contact-worker.<subdomain>.workers.dev
  ```
- **Production (GitHub Pages build):** add a repository **variable** (Settings →
  Secrets and variables → Actions → Variables) named `VITE_CONTACT_API_URL` with
  the same URL. It's baked into the built JS bundle at build time — this is
  expected and fine, since it's just a public endpoint URL, not a secret.

## Local testing

```bash
npm run dev
```

This runs the worker locally (typically on `http://localhost:8787`). Point
`VITE_CONTACT_API_URL` at that address to test the full submission flow before
deploying.

## What it protects against

- CORS is locked to `ALLOWED_ORIGIN`.
- Server-side validation of required fields and length limits (defense in depth
  — the frontend also validates).
- The Resend API key never reaches the browser.

For stronger spam protection later, consider adding Cloudflare Turnstile
(free) in front of the form, or a Cloudflare Rate Limiting rule on this
worker's route.
