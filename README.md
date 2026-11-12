# NutBold marketing website

Public product site for **NutBold 1.1.0** — field service management for Indian trades. Operated by **Nextgen Datalabs (NutBold)**.

This repository is the Cloudflare-ready marketing application. It does not contain the Android app and does not use Supabase or Groq keys.

SEO implementation, keyword map and Search Console / GA4 setup: see `docs/SEO.md`.

## Routes

| Path | Page |
|---|---|
| `/` | Product home |
| `/features` | Feature detail |
| `/pricing` | 14-day trial, join a team, paid plans coming soon |
| `/guides` | Educational guides index |
| `/guides/*` | GST, WhatsApp quotes, job cards, UPI, FSM in India |
| `/for/electricians` `/for/plumbers` `/for/ac-technicians` | Trade landings |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/delete-account` | Public account-deletion instructions (Profile → Delete account) |
| `/contact` | Operator contact |

## Local development

Requires Node 20+.

```sh
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```sh
npm run build
npm run preview
```

## Environment variables

All variables are public (`VITE_*`). Never put a Supabase service-role key or Groq API key here.

| Variable | Required | Purpose |
|---|---|---|
| `VITE_SITE_URL` | For production | Canonical origin: `https://nutbold.com`. |
| `VITE_APP_URL` | Optional | Web app for Log in and Sign up. Defaults to `https://app.nutbold.com`. |
| `VITE_PLAY_STORE_URL` | When Play is live | Primary trial CTA. Example: `https://play.google.com/store/apps/details?id=com.nutbold.app`. Until set, the trial button goes to `/pricing#trial` so it never appears broken. |
| `VITE_CONTACT_EMAIL` | Optional | Shown on `/contact`. If empty, the page points to the Google Play listing contact. |
| `VITE_FORMSPREE_ID` | Optional | If set, the contact form posts to Formspree. Otherwise it opens `mailto:` when an email is configured. |
| `VITE_GA4_MEASUREMENT_ID` | Optional | Loads GA4. Events: `trial_cta`, `join_team_cta`, `contact`, `app_download_click`. |
| `VITE_GSC_VERIFICATION` | Optional | Search Console HTML-tag token (`content` value only). |

Copy `.env.example` to `.env` locally. For production, pass `VITE_*` at build time (`npm run deploy` sets `VITE_SITE_URL`).

## CTAs

- **Sign up** → `https://app.nutbold.com/register` (override with `VITE_APP_URL`). 14-day trial, no credit card.
- **Log in** → `https://app.nutbold.com/login`.
- **Join a team** → `/pricing#join`, then log in with the invited email. Phone invites can still use `nutbold://invite`.

## Deploy (Cloudflare Worker + static assets)

Live:

- Marketing site: [https://nutbold.com](https://nutbold.com) (Worker `nutbold`)
- Web app hostname: [https://app.nutbold.com](https://app.nutbold.com) (Worker `nutbold-app`, separate repo/deploy)

From this folder:

```sh
npm run deploy
```

That builds with `VITE_SITE_URL=https://nutbold.com` and runs `wrangler deploy`. `www.nutbold.com` 301s to the apex.

Do **not** attach `app.nutbold.com` to this Worker. Deploy the web app to `nutbold-app`.

Confirm `/privacy`, `/terms` and `/delete-account` load over HTTPS for Play Console.

## Product honesty

NutBold records payments; it does not collect or settle UPI. Businesses remain responsible for GST. ITR working papers are for a CA, not e-filing. WhatsApp opens on the device. Voice drafts are processed off-device by Groq. Android is first; iOS is not the launch store. Paid plans are not published yet.

## Assets

The site mark is the NutBold hexagon-N on `#FE5E20`, implemented as an SVG component (`src/components/brand/NutBoldMark.tsx`) from the app-icon design reference. Raster favicons live in `public/brand/icon.png`. Phone compositions reconstruct 1.1.0 screens and are labelled as illustrative.
