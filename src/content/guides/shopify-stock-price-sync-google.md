---
title: "How Stock and Price Changes in Shopify Reach Google"
seoTitle: "How Shopify Stock & Price Sync to Google | Greenlit"
description: "See how Shopify prices, untracked inventory, CONTINUE policies, and archived items reach Google Merchant API."
topic: "Live Sync"
lastChecked: "2026-12-16"
readingTime: "6 min read"
relatedFeatureSlug: "live-product-sync"
sources:
  - label: "Google Merchant API — Products Overview & ProductInput Fields"
    url: "https://developers.google.com/merchant/api/guides/products/overview"
  - label: "Google Merchant API — Latency & Propagation Behavior"
    url: "https://developers.google.com/merchant/api/guides/latency"
  - label: "Google Developers — Content API for Shopping Deprecation Notice (Aug 2026)"
    url: "https://developers.google.com/shopping-content/guides/deprecation-and-sunset"
---

Keeping Google Shopping prices and availability identical to your Shopify storefront is critical for maintaining account trust. If a shopper clicks a Google Shopping result listed at $49 or In Stock only to arrive on a sold-out product priced at $59, both customer experience and automated Merchant Center policy checks suffer.

Scheduled once-a-day XML downloads leave gaps of hours between an order selling out your last unit and Google noticing the change. Modern Shopify apps use real-time webhooks paired with reliable background queues so updates flow continuously without manual intervention.

## Why 'Track quantity' and oversell settings matter

A surprisingly common Merchant Center bug happens when feed tools check only `inventoryQuantity > 0`. In real Shopify stores, plenty of sellable products legitimately show a stored count of zero:

- **Untracked inventory:** Digital products, gift cards, custom print-on-demand items, or service bookings often have **Track quantity** turned off (`tracked = false`).
- **Continue selling when out of stock:** Pre-order, backorder, or made-to-order items use Shopify's `CONTINUE` inventory policy so buyers can still complete checkout at zero on-hand stock.

Greenlit stores both the tracking flag (`tracked`) and each variant's inventory policy (`DENY` vs `CONTINUE`) alongside available quantity. A variant exports to Google as `IN_STOCK` when any of three conditions is true:
1. Inventory tracking is disabled (`tracked === false`), OR
2. Inventory policy allows selling at zero stock (`inventoryPolicy === "CONTINUE"`), OR
3. Available quantity is greater than zero.

Only variants that are tracked, set to stop selling at zero (`DENY`), and have zero available stock are sent as `OUT_OF_STOCK`. Greenlit also subscribes to both `inventory_levels/update` and `inventory_items/update` Shopify webhooks—so simply toggling Track quantity inside Shopify Admin triggers an immediate feed correction.

## What happens when a product is Drafted, Archived, or Deleted

Only **ACTIVE** Shopify products belong in your live Google feed. Sending hidden draft links or discontinued SKUs risks 404 landing-page errors when Googlebot crawls those URLs.

When you change a previously synced product's Shopify status from **ACTIVE** to **DRAFT** or **ARCHIVED**, or delete it entirely:
1. Shopify delivers a verified `products/update` or `products/delete` webhook.
2. Greenlit checks whether that product's variants were already sent to Google and creates a background delete job immediately.
3. The variant stays marked as waiting to be removed until Google confirms the deletion—never prematurely dropping your displayed "Sent" count before Merchant Center acknowledges removal.

Once Google accepts the removal request through the Merchant API, the listing clears from your connected API data source (note Google itself can take a few minutes to refresh its Merchant Center UI table).

## Why background job queues and rate limits protect large catalogs

Flash sales or bulk CSV price imports in Shopify can fire hundreds or thousands of webhooks within seconds. Attempting to call Google synchronously inside every incoming webhook handler would exhaust rate limits and trigger dropped updates or timeouts.

Instead, Greenlit checks incoming HMAC signatures first, saves normalized catalog changes inside Postgres, compares before-and-after Merchant Center fields to skip no-op edits (for example, changing internal Shopify tags that do not go to Google), and queues only genuine Google updates through a worker with:
- Retry handling and exponential backoff when temporary API errors happen
- Persistent job state that survives server restarts
- Multi-worker lock handling so updates process reliably without duplicating work
- Automatic 2, 10, and 30-minute status follow-up checks after sends complete

Built strictly on Google's Merchant API (following the August 18, 2026 shutdown of the older Content API for Shopping), live Shopify webhooks keep stock, untracked availability rules, prices, and archived removals moving automatically while leaving your store copy untouched.

## Avoiding double-submission and currency mismatch traps

Before launching automated webhook sync through a new app, make sure no second Merchant Center feed plugin is simultaneously pushing overlapping Shopify offers into the same Google Merchant Center account under the same feed labels or destinations. Duplicate submissions from competing apps frequently confuse availability reporting and overwrite fresh inventory changes with stale midnight schedule files.

Currency consistency matters just as much as stock accuracy. Greenlit formats every variant's price directly in your Shopify shop's primary currency (`shop.currencyCode`) and links to your primary domain's `/products/<handle>` URL. If you enable automatic currency redirect scripts based on visitor IP location, be careful that crawlers visiting from US servers still see prices matching your feed currency on the HTML landing page. Keeping one clean source of truth between Shopify product pricing, primary-domain product links, and Merchant API webhooks eliminates most automated price-mismatch and stock-mismatch rejections.
