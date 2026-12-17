# Greenlit Marketing Website — Verification & Review Notes (Internal Only)

**Keep this file internal.** Do not publish `[VERIFY]` notes or draft markers on `getgreenlit.shop`. Every item below should be confirmed by you (or legal counsel where marked) before launching publicly.

## 1. Launch Settings to Confirm in Code
- **Primary CTA switch (`src/data/site.ts`):**
  - Currently set to `mode: "waitlist"`, displaying **Join the waitlist** and linking to `/waitlist/`.
  - When your Shopify App Store listing URL goes live, update `mode` to `"install"` and set `installHref` in `src/data/site.ts`, then rebuild and redeploy.
- **W3Forms form delivery keys (`website/.env` / `website/.env.example`):**
  - `/waitlist/` (email-only signup) and `/contact/` (name + description form) submit via `https://api.w3forms.com/submit` when `PUBLIC_W3FORMS_ACCESS_KEY` (or per-form `PUBLIC_W3FORMS_CONTACT_KEY` / `PUBLIC_W3FORMS_WAITLIST_KEY`) is set in gitignored `website/.env`. If no key is present at build time, both forms fall back gracefully to `mailto:support@getgreenlit.shop`.
- **Support inbox routing (`support@getgreenlit.shop`):**
  - Confirm `support@getgreenlit.shop` is wired to a monitored inbox before accepting waitlist requests or support emails.
- **Pricing match (`../config/plans.json` -> `src/data/pricing.ts`):**
  - Reads dynamically from `config/plans.json`: **Free** ($0, up to 25 active Shopify products / 125 variants), **Standard** ($4.99/month or $53.89/year, up to 500 products / 2,500 variants, first-time 21-day free trial), and **Plus** ($9.99/month or $107.89/year, up to 5,000 products / 25,000 variants, first-time 21-day free trial).
  - Edit `config/plans.json` directly if final pricing changes before App Store submission.

## 2. Screenshots to Approve
- All screenshots in `public/images/screenshots/*.webp` were captured from Greenlit's dev sample-data fixtures (`Greenlit Demo Store`, `support@getgreenlit.shop` only — zero real customer/merchant store data).
- Confirm you are happy using these illustrative preview screenshots, or replace them later with fresh screenshots from your confirmed review store.

## 3. Legal & Policy Items for Your Review (`src/pages/privacy.astro` & `src/pages/terms.astro`)
Notice that `src/pages/privacy.astro` and `src/pages/terms.astro` intentionally align with `/docs/privacy-policy.md` and `/docs/terms-of-service.md` in the parent app without displaying draft review notes publicly. Have a qualified attorney review and confirm:
1. **Operating entity details:** Full legal company or sole-proprietor name, physical mailing address, and country/state of governing law & dispute venue (add these to Privacy Policy and Terms before publishing live).
2. **Hosting jurisdiction disclosure:** Confirm the AWS region (for example `us-east-1` or `eu-west-1`) where your Postgres database and worker run, and update Section 3 of Privacy Policy if EU/UK data transfer wording is needed.
3. **Transactional email sub-processor:** Name your final chosen email provider (for example Amazon SES, Postmark, or Resend) in Privacy Policy once production credentials are finalized.
4. **Database backup retention window:** State the exact rolling retention period (for example 7 to 30 days) configured in AWS RDS automated backups.
5. **Cookie & analytics rule:** Today, `getgreenlit.shop` sets no tracking cookies or third-party analytics. If you add privacy-friendly analytics later, update the Privacy Policy and add consent handling if required by regional law.
6. **Support response SLA wording (`src/pages/support.astro`):** Currently states *"We aim to reply within 1 business day."* Adjust if you want a different commitment.

## 4. Technical & Product Claims Verified Against Codebase and Docs
Every functional claim on the public website was checked against the app codebase and official docs on **December 16, 2026**:
- Shopify scopes limited strictly to `read_products` and `read_inventory` (`shopify.app.toml`, app codebase).
- Google Content API for Shopping sunset date: August 18, 2026 (`developers.google.com/shopping-content/guides/deprecation-and-sunset`).
- Health Score formula: `100 x (Approved + 0.5 x Limited) / (Approved + Limited + Not approved)`, leaving `Under review` out of denominator (`app/services/google-health.ts`).
- Feed-level fix limits: Google 150-character title cap (`app/services/feed-fixes.ts`), always-on HTML/whitespace stripping, non-destructive `read_products` scope.
- Availability logic: `IN_STOCK` when untracked, `CONTINUE` overselling enabled, or stock > 0 (`app/services/google-feed.server.ts`).
- Follow-up status schedule: automatic checks at 2, 10, and 30 minutes and up to 24 hours; grouped email alerts capped at 1/hour per shop after initial baseline with 10-point score drop threshold (`app/services/alerts.server.ts`).
- GS1 GTIN lengths: 8, 12, 13, 14 digits with Modulo-10 check digit (`app/services/barcode-gtin.ts`).
- Storefront checks: 7 checks (`not_password_protected`, `home_page`, `contact_page`, `refund_policy`, `shipping_policy`, `privacy_policy`, `terms_of_service`) citing Shopify Online Store `Preferences -> Store access -> Private mode` and `Settings -> Policies` (`app/services/store-page-check.server.ts`).
- Compliance webhooks: `app/uninstalled`, `customers/data_request`, `customers/redact`, `shop/redact` (~48h redaction timing by Shopify).
