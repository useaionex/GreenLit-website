---
title: "How Long Google Takes to Review New Products (And What 'Under Review' Means)"
seoTitle: "How Long Google Product Reviews Take | Greenlit"
description: "Understand Waiting for Google, Under review, Merchant API latency, and why new Shopify items take time to show."
topic: "Review Timing"
lastChecked: "2026-12-16"
readingTime: "6 min read"
relatedFeatureSlug: "google-status-dashboard"
sources:
  - label: "Google Merchant API — Request Latency & Propagation Times"
    url: "https://developers.google.com/merchant/api/guides/latency"
  - label: "Google Merchant API — Products Overview (productInputs vs products)"
    url: "https://developers.google.com/merchant/api/guides/products/overview"
  - label: "Google Merchant API — Product Status & Compatibility"
    url: "https://developers.google.com/merchant/api/guides/compatibility/products"
---

One of the most confusing moments after setting up a product feed happens right after adding a new product in Shopify. You expect the catalog count in Merchant Center to climb immediately, or you worry that clicking Sync once was not enough when an app shows items as "Under review" while Merchant Center still shows yesterday's total.

Knowing how Google's Merchant API separates submitting product data from publishing processed product statuses clears up the mystery and helps you tell a normal delay apart from an actual feed error.

## Why sending data and seeing status are two separate steps

Under Google's Merchant API architecture (which replaces the deprecated Content API for Shopping, closed August 18, 2026), feed apps write raw product attributes to a `productInputs` endpoint and later read processed outcomes from the `products` resource.

Google's official latency documentation notes that writing through `productInputs` responds rapidly in typical API calls (hundreds of milliseconds), whereas updates propagating into the Merchant Center interface and processed `products` output take anywhere from seconds to minutes—and occasionally longer when Google schedules a fresh landing-page or image crawl.

That two-step design explains why you may observe three distinct phases right after saving a product in Shopify:

| Phase | What has happened | What you see in Greenlit |
| :--- | :--- | :--- |
| **1. Queued &amp; Accepted** | Shopify webhook arrived, worker sent `productInputs` request, Google acknowledged receipt | Shows cleanly in your **Waiting for Google** note with the sent timestamp |
| **2. Pending / Under review** | Google created the `products` entry and is evaluating text, GTINs, images, and live URL | Counted in the **Under review** status bar &amp; tracker |
| **3. Reviewed outcome** | Google finished policy, attribute, and crawl checks | Moves to **Approved**, **Limited**, or **Not approved** |

## Why Greenlit separates 'Waiting for Google' from 'Under review'

If an app prematurely counts every newly sent SKU as "Under review" before Google's `products` list even includes that variant, the app's total looks inflated compared to the real Products count inside Google Merchant Center. Merchants see 27 in their app and 26 in Google and naturally assume something broke.

Greenlit avoids that confusion by strictly counting only real statuses returned by Merchant Center in its four status segments (**Approved**, **Limited**, **Under review**, **Not approved**). Variants already accepted by the API whose processed status record has not appeared yet display clearly in a separate note—for example, *1 variant sent recently, waiting for Google to list it*—until Merchant Center returns it.

## What 'Under review' really tells you

Seeing products sit in **Under review** (or Google's `PENDING` destination state) is normal for:
- **Brand-new Merchant Center accounts:** Google often performs initial trust, image, and website checks on your first batch of inventory, which can take up to several business days for an inaugural catalog review.
- **Newly added products on established stores:** Individual new items commonly process faster once your domain and images have been crawled cleanly, though image fetches or price verifications still run asynchronously.
- **Substantial edits after disapproval:** Updating an image link, shipping policy, or barcode requires Google to inspect the new attribute or re-crawl your page before clearing the older rejection.

Notice an important detail inside Greenlit's Health Score: products currently **Under review** are left out of the score denominator, because Google has neither approved nor rejected them yet. Your score reflects reviewed products only.

## Do you need to keep clicking 'Refresh from Google'?

No. Whenever Greenlit finishes sending new or changed active variants to Merchant Center, it automatically schedules follow-up status reads at **2 minutes**, **10 minutes**, and **30 minutes**, followed by periodic checks for up to 24 hours until every waiting variant receives a real Google status. If an item still stays un-listed after repeated follow-ups or a store refresh fails repeatedly, Greenlit keeps your real timestamps visible rather than stalling silently.

If a product has stayed **Waiting for Google** or **Under review** for days rather than minutes, check two common causes inside Shopify and Merchant Center: ensure the product's status in Shopify is **ACTIVE** (never Draft or Archived) and confirm your storefront is not still hidden behind a password lock that prevents Googlebot from reading the product page.

## Quick checklist while waiting for initial product review

While newly synced items move from **Waiting for Google** into **Under review**, resist clicking full re-sync buttons repeatedly—uploading identical inputs resets nothing faster. Instead, confirm these essentials once:
- Your Merchant Center account shows a verified and claimed primary website URL.
- Your Shopify storefront is unlocked (or you understand a password-protected development store cannot serve public Google Shopping ads).
- Each active variant shows a valid image URL and plain-text title inside Greenlit's Products view.
- Email alerts are turned on so Greenlit notifies you within the hour if Google flags an issue after indexing completes.
