---
title: "What Is a GTIN and When Can a Product Go Without One?"
seoTitle: "What Is a GTIN? Shopify Barcode Rules Guide | Greenlit"
description: "Understand GTIN-8, UPC, EAN, and GTIN-14 check digits, plus when custom or handmade items can omit a barcode."
topic: "Barcodes & GTINs"
lastChecked: "2026-12-16"
readingTime: "6 min read"
relatedFeatureSlug: "barcode-gtin-helper"
sources:
  - label: "Google Merchant Center Help — Unique Product Identifiers (GTIN, MPN, Brand)"
    url: "https://support.google.com/merchants/answer/6324461"
  - label: "Google Merchant API — Product Attributes & Feed Overview"
    url: "https://developers.google.com/merchant/api/guides/products/overview"
  - label: "Greenlit Free GTIN Check-Digit Checker Tool"
    url: "https://getgreenlit.shop/tools/gtin-checker/"
---

Barcodes cause more quiet headaches for Shopify merchants than almost any other product field. Many store owners assume their internal warehouse SKU works as a barcode, or leave vendor spreadsheets unverified until Google Merchant Center rejects half the catalog with missing or invalid identifier warnings.

Understanding what a GTIN actually is, how Google verifies the final digit, and when a product genuinely does not need one keeps your catalog healthy and stops bad data from leaving Shopify.

## What does GTIN stand for?

GTIN stands for **Global Trade Item Number**. It is a standardized numeric identifier issued through GS1 organizations and manufacturers so retailers, marketplaces, and search engines recognize the exact same physical item worldwide. When two stores sell the identical pair of headphones, matching GTINs let Google connect both listings to the right product catalog entry, reviews, and specifications.

Inside Shopify Admin, you enter the GTIN in each variant's **Barcode (ISBN, UPC, GTIN, etc.)** field. Your internal **SKU** (Stock Keeping Unit) is your own shop's warehouse reference code and does **not** belong in the GTIN/Barcode field unless it genuinely is a valid manufacturer barcode.

## The four GTIN lengths Google accepts

Google Merchant Center validates barcodes strictly against four GS1 formats. Letters, spaces, punctuation, or non-standard lengths will fail validation:

| Standard Format | Exact Digits | Common Region & Use | Example Type |
| :--- | :--- | :--- | :--- |
| **GTIN-8 (EAN-8)** | 8 digits | Small packages where a full barcode will not fit | Retail pocket items |
| **GTIN-12 (UPC-A)** | 12 digits | North America consumer goods and retail packaging | 036000291452 |
| **GTIN-13 (EAN / JAN / ISBN-13)** | 13 digits | International retail goods, books, and media | 4006381333931 |
| **GTIN-14 (ITF-14)** | 14 digits | Bulk cases, multipacks, and trade cartons | Wholesale outer boxes |

Notice a subtle spreadsheet trap: UPC-12 and EAN-13 numbers sometimes start with `0`. If you open a CSV file in spreadsheet software and re-save it without formatting the column as plain text, Excel or similar tools strip leading zeros, turning a valid 12-digit UPC into an invalid 11-digit number.

## How the GS1 Modulo-10 check digit works

Google does not just check string length; it calculates the mathematical **check digit** on the final character of every GTIN to catch typing mistakes instantly.

Using the official GS1 Modulo-10 formula:
1. Take every digit except the very last digit.
2. Moving right to left, multiply alternating digits by `3` and `1` (the rightmost digit before the check digit gets weight `3`, the next gets `1`, and so on).
3. Add the weighted products together.
4. Subtract the sum's last digit from 10 (mod 10) to produce the expected check digit.

If even one digit in the barcode is transposed, your check digit stops matching and Google marks the item invalid. You can verify any code immediately with our browser-only [GTIN Check-Digit Checker](/tools/gtin-checker/).

## When a product can legally go without a GTIN

Not every product sold on Shopify has a GS1 barcode, and Google Merchant Center recognizes real exceptions:

- **Custom, handmade, or made-to-order goods:** Jewelry you make yourself, personalized prints, custom furniture, or private craft goods have no global manufacturer barcode.
- **Vintage items and antiques:** Older collectibles or second-hand items manufactured before modern barcode standards do not carry valid GTINs.
- **Store-created bundles or unbranded parts:** Replacement hardware, generic craft supplies, or unique kits assembled by your shop often lack a manufacturer-issued code (unless sold as a commercial multipack with its own GTIN).

In those legitimate cases, you must leave the Shopify Barcode field **empty**. When building the Google Merchant API feed, Greenlit automatically sets `identifierExists` to `false` for variants that have no valid GTIN, telling Google honestly that no manufacturer identifier exists.

## What you should never do

- **Never type random numbers or copy your SKU into Barcode:** Fake codes fail check digits or collide with unrelated commercial brands, which can lead to disapprovals.
- **Never set a product without a barcode if Google knows it has one:** If you resell mass-market Nike shoes, Lego kits, or Bose speakers, Google's database already knows manufacturer barcodes exist for them. Leaving them blank typically results in Limited visibility or a `missing_required_gtin_attribute` flag until you supply the genuine code.

Keeping missing barcodes separate from mathematically invalid barcodes gives you a clean workflow: fix typos first using GS1 validation, leave genuinely custom goods blank, and supply manufacturer barcodes wherever branded items require them.
