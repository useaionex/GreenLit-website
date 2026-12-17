# Greenlit Marketing Website (`getgreenlit.shop`)

Static marketing site for the Greenlit Shopify application, built with **Astro** (`output: "static"`). Designed to deploy cleanly to Amazon S3 + CloudFront (or Cloudflare Pages) without affecting `app.getgreenlit.shop`.

## Content & Settings Quick Map

- **Primary CTA switch (`Waitlist` vs `Install on Shopify`):** `src/data/site.ts` (`SITE_CONFIG.cta.mode`)
- **Form delivery (W3Forms):** Copy `.env.example` to `.env` (gitignored) and set `PUBLIC_W3FORMS_ACCESS_KEY` before building (`SITE_CONFIG.forms` in `src/data/site.ts`)
- **Support email & domain settings:** `src/data/site.ts`
- **Pricing plans & limits (Free / Standard / Plus):** `src/data/pricing.ts`
- **Feature pages content & roadmap (`Coming soon`):** `src/data/features.ts`
- **FAQ items (Home & Help center):** `src/data/faq.ts`
- **App screenshot metadata & captions:** `src/data/screenshots.ts`
- **Merchant guides (Markdown):** `src/content/guides/*.md`
- **Forms & free tool pages:** `src/pages/waitlist.astro`, `src/pages/contact.astro`, `src/pages/tools/gtin-checker.astro`
- **XML sitemap generator:** `src/pages/sitemap.xml.ts` (builds `/sitemap.xml`)

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Local development server
npm run build        # Type-check Astro & Content Collections, then build static dist/
npm run check:links  # Check internal links, images, headings, metadata, JSON-LD, and guide word counts
npm run preview      # Preview production dist/ locally
```

## Deployment & Verification Docs

- AWS S3 + CloudFront + Billing alerts + DNS + Search Console guide: [`DEPLOY_AWS.md`](./DEPLOY_AWS.md)
- Internal checklist of legal & copy items to confirm before launch: [`VERIFICATION_NOTES.md`](./VERIFICATION_NOTES.md)
