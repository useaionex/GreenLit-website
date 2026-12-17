---
title: "Why Google Merchant Center Disapproves Shopify Products"
seoTitle: "Why Google Disapproves Shopify Products | Greenlit"
description: "Learn why Merchant Center flags Shopify items, what severity levels mean, and how to fix disapprovals in order."
topic: "Diagnostics"
lastChecked: "2026-12-16"
readingTime: "6 min read"
relatedFeatureSlug: "plain-words-issues"
sources:
  - label: "Google Merchant API — Products Overview (productInputs vs products)"
    url: "https://developers.google.com/merchant/api/guides/products/overview"
  - label: "Google Merchant API — Product Status & Compatibility Guide"
    url: "https://developers.google.com/merchant/api/guides/compatibility/products"
  - label: "Google Merchant Center Help — Mismatched Value / Availability"
    url: "https://support.google.com/merchants/answer/6098334"
  - label: "Google Merchant Center Help — Unique Product Identifiers"
    url: "https://support.google.com/merchants/answer/6324461"
---

Opening Google Merchant Center and seeing red warnings next to products you worked hard to photograph and price in Shopify can feel overwhelming. Most store owners react by opening single products one by one and guessing which setting triggered the rejection. That approach takes hours and often misses the root cause.

Google does not reject Shopify products randomly. Instead, automated systems review both the structured product input your app sends through the Merchant API and the public storefront page a customer lands on after clicking an ad or free listing. Knowing the difference between those two checks helps you fix problems quickly and avoid repeating them.

## Two kinds of checks Google runs

Every active product you send goes through two broad evaluations:

1. **Feed data checks:** Google inspects the fields inside the `productInputs` payload, including title length, plain-text description, image URL format, currency, availability status, brand, and GS1 GTIN check digits.
2. **Storefront crawl and policy checks:** Google crawls your live storefront pages to confirm that visitors can access your site without a password, that prices and stock status shown in your Shopify theme match your feed, and that required business policies are visible.

When either evaluation fails, Google attaches one or more issue records inside your product status response, naming a severity level and the reporting destinations affected (such as Shopping ads or Free listings).

## How to read status levels and severity

Inside Merchant Center and inside Greenlit, products fall into four clear outcomes after review:

| Status in Greenlit | What Google decided | Practical impact on visibility |
| :--- | :--- | :--- |
| **Approved** | No blocking issues reported | Eligible to show in connected Shopping destinations. |
| **Limited** | One or more non-blocking warnings (`DEMOTED`) | Product can still show in some places or regions, while reach or performance is reduced elsewhere. |
| **Under review** | Google has received the item and is still evaluating it | Temporarily waiting while Google completes initial or re-crawl checks. |
| **Not approved** | One or more critical errors (`DISAPPROVED`) | Blocked from showing in the listed destination until fixed and re-checked. |

Note that newly submitted products need a short period before Google creates a status entry at all. Greenlit shows those items separately as waiting for Google rather than counting them prematurely as disapproved or under review.

## The five most common reasons Shopify products get flagged

Across standard Shopify stores, the same handful of issues cause most feed problems:

### 1. Mismatched price or stock status

A price or availability mismatch happens when the numbers sent through the feed disagree with the live Shopify product page crawled by Googlebot. Common causes include currency switcher apps changing prices based on IP address, slow feed sync apps waiting 24 hours for a cron job while Shopify prices change immediately, or untracked inventory wrongly exported as out of stock. Using Shopify webhooks with instant background queueing and accurate tracking rules keeps feed data aligned with your storefront.

### 2. Barcode (GTIN) mistakes or invalid check digits

If a manufacturer assigns a UPC or EAN barcode, Google expects the exact valid digits. Importing vendor spreadsheets in Excel or Google Sheets often strips a leading zero or corrupts long numbers into scientific notation. If you type an invalid barcode into Shopify, Google rejects it. On custom, handmade, or vintage products with no manufacturer barcode, submitting a placeholder SKU as a GTIN causes errors; the right approach is leaving the barcode empty so your feed sends `identifierExists = false`.

### 3. Missing brand, blank descriptions, or raw HTML

Products copied quickly from suppliers or created without copy sometimes lack a description or vendor field, or pass HTML fragments. Google's feed specification enforces clean plain-text descriptions and a 150-character title limit. Cleaning whitespace, filling empty fields safely at the feed level, and keeping titles concise prevents unnecessary rejections without touching your Shopify theme text.

### 4. Image crawl errors or overlay text

Merchant Center blocks images that fail to download over HTTPS, link to dead URLs, are too small, or include promotional watermarks and borders. Replacing blocked product media inside Shopify Admin resolves these issues once Google re-crawls the updated image URL.

### 5. Storefront password lock or missing policies

Even a clean product catalog will fail or stall if your storefront still has Shopify Private mode enabled (requiring a store password) or lacks public contact details, refund rules, shipping information, privacy policy, or terms of service links.

## Fix in order of biggest impact, not SKU by SKU

Instead of fixing random products one at a time, group issues by error code:

1. **Fix storefront-wide blockers first:** Make sure Private mode is turned off on your live store and publish every required policy page in your footer menu. One fix clears warnings across the whole catalog.
2. **Fix shared formatting patterns next:** If 40 items are flagged for blank descriptions or missing brands, handle them cleanly at the feed level rather than rewriting dozens of products manually.
3. **Clean up invalid barcodes:** Separate missing barcodes (which may simply be custom goods) from malformed digits with check-digit errors.
4. **Edit genuine per-product problems last:** Update broken image links or unclear individual product pages directly in Shopify Admin.

After making fixes in Shopify, give Google time to re-process the updated feed payload and crawl updated storefront pages. Some Merchant API feed updates propagate quickly, while image re-crawls and landing-page verification naturally take longer before the updated status returns.
