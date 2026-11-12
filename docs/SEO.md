# NutBold SEO implementation report

Date: 4 November 2026. Sources: [Google Search Central — AI features](https://developers.google.com/search/docs/appearance/ai-features), [succeeding in AI search](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [SoftwareApplication](https://developers.google.com/search/docs/appearance/structured-data/software-app), [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).

Google’s current AI Overviews / AI Mode guidance: pages must be crawlable, return HTTP 200, expose indexable text, keep structured data aligned with visible copy, and need no special AI files or extra schema. This project follows that. No `llms.txt`, no fake FAQ rich-result chasing (Google retired FAQ rich results in 2026).

## What was implemented in the codebase

### Technical SEO
- Unique titles, descriptions, canonicals, `hreflang` (`en-IN`, `x-default`) and robots on every indexable route.
- Build-time prerender of HTML shells for all catalog routes (`dist/{path}/index.html`) so crawlers receive the correct head and JSON-LD without waiting for client JS.
- Generated `robots.txt` and `sitemap.xml` from the same catalog (absolute URLs, lastmod, priority).
- Trailing-slash and `/legal/*.html` **301** redirects to the canonical React pages (duplicate-content prevention).
- SPA fallback `/* /index.html 200` for unknown paths; the in-app 404 is `noindex`.
- Internal links: header Guides, footer trades + FSM guide, homepage trade links, article related links.
- `lang="en-IN"`, mobile viewport, skip link, breadcrumb navigation that matches BreadcrumbList.

### On-page and content
- Keyword map lives in `src/seo/catalog.ts` (intent + cluster, no invented volumes).
- Educational `/guides` plus five original articles (FSM in India, GST for electricians, WhatsApp quotations, job cards, UPI recording).
- Trade landings `/for/electricians`, `/for/plumbers`, `/for/ac-technicians` — unique job types and workflows, not cloned feature cards.
- Product limitations stay visible (no UPI collection, no GSTR/ITR/IRN, WhatsApp PDF sharing, Android first).

### Structured data
- `@graph`: Organization, WebSite, SoftwareApplication, WebPage or Article, BreadcrumbList.
- SoftwareApplication includes `offers.price: 0` (trial). **No** `aggregateRating` or fake `review` — Google’s app rich result also wants a rating/review; we will not invent one. Markup remains for understanding, not for a fabricated star snippet.
- No SearchAction (there is no site search).
- No FAQPage schema (rich result retired; visible FAQ remains).

### Performance
- Fewer Google font weights; `display=swap`; preconnect.
- Image width/height on brand marks; `og.svg` 1200×630.
- Asset caching headers; JS still split (`react` chunk).
- Reduced-motion respected. Prerendered HTML reduces empty-title first response.

### Analytics (ready, not live until IDs are set)
- `VITE_GA4_MEASUREMENT_ID` loads gtag only when present.
- Events: `trial_cta` / `generate_lead`, `app_download_click` (when Play URL exists), `join_team_cta`, `contact`, `page_view`.
- `VITE_GSC_VERIFICATION` injects the Search Console meta tag.

## Keyword strategy (intent, not volumes)

Volumes are not claimed. Themes come from Indian FSM competitors (Paimal, Rasko, PocketGST, Karigaar, KaryaFlow, TeamShastra, SyncHQ) and the product’s real language.

| Cluster | Primary queries | Landing |
|---|---|---|
| fsm-india | field service management software India; field service software for small businesses | `/`, `/guides/field-service-software-india` |
| gst | GST invoice app for electricians / plumbers / AC technicians | trade pages + GST guide |
| whatsapp | WhatsApp quotation software | `/guides/whatsapp-quotations-for-service-shops` |
| jobs | job card app; technician scheduling app; AMC management | `/features`, job-card guide, AC page |
| payments | record UPI; receipt vs tax invoice | UPI guide, `/pricing` |
| trust | NutBold privacy / delete account | legal URLs |

## Competitor gap NutBold can own honestly
Most Indian FSM sites sell **web dashboard + Android + GST + WhatsApp automation + prices**. NutBold should rank as the **Android-first shop loop** that does **not** collect UPI, file GSTR, or attach WhatsApp PDFs. Do not copy competitor claims.

## Remaining external setup
1. Production origin is `https://nutbold.com` (Worker `nutbold`). Rebuild with `VITE_SITE_URL=https://nutbold.com` so canonicals, sitemap and OG stay on the apex.
2. Search Console: domain property `nutbold.com` is verified via DNS. Submit `https://nutbold.com/sitemap.xml` and request indexing on the homepage. New domains can sit in “Discovered – currently not indexed” for days.
3. GA4: create a property, set `VITE_GA4_MEASUREMENT_ID`, mark `trial_cta`, `join_team_cta`, `contact`, `app_download_click` as conversions.
4. When Play is live: set `VITE_PLAY_STORE_URL`; then SoftwareApplication `installUrl` and trial CTAs become the store.
5. Optional later: a real 1200×630 PNG OG if a network rejects SVG; Play reviews can then support SoftwareApplication rich results **only if they are genuine**.

## Monitoring checklist
- Coverage: all sitemap URLs indexed; `/legal/*.html` not indexed as duplicates.
- Enhancements: Breadcrumbs; Organization logo; no invalid review markup.
- Queries: FSM India, GST invoice + trade, WhatsApp quotation, job card.
- CWV in Search Console (LCP / INP / CLS). Aim LCP < 2.5s, INP < 200ms, CLS < 0.1 after the domain is live — lab figures depend on the host.
- Monthly: one new original guide only when you have a real shop question; never thin location pages.

## Future content (only if unique)
- Interior fit-out job cards (not a clone of electricians).
- How a CA uses an ITR working paper (not e-filing).
- Hindi/Marathi translations as proper `hreflang` pairs — not auto-translated thin copies.
