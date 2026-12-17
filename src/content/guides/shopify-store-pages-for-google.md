---
title: "The Store Pages Google Expects (And Where to Set Them in Shopify)"
seoTitle: "Shopify Store Pages Google Expects | Greenlit"
description: "Set up contact, shipping, refund, privacy, and terms pages in Shopify Admin and avoid storefront blocks."
topic: "Storefront Readiness"
lastChecked: "2026-12-16"
readingTime: "6 min read"
relatedFeatureSlug: "store-page-check"
sources:
  - label: "Shopify Help Center — Store Policies (Refund, Privacy, Terms, Shipping)"
    url: "https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos"
  - label: "Shopify Help Center — Online Store Preferences & Store Access (Private Mode)"
    url: "https://help.shopify.com/en/manual/online-store/setting-up/preferences"
  - label: "Google Merchant API — Products Overview & Destination Checks"
    url: "https://developers.google.com/merchant/api/guides/products/overview"
---

When Shopify merchants think about Google Merchant Center, they usually focus entirely on product data: titles, images, prices, and barcodes. Yet one of the fastest ways to stall a Merchant Center review has nothing to do with your products at all—it happens because Googlebot cannot verify essential trust pages on your live storefront.

Google requires online stores to act like transparent, reachable businesses before displaying products in Shopping ads or Free listings. If automated crawlers land on a locked storefront or hit broken 404 policy links, Merchant Center can pause your feed or flag website quality issues across the entire account.

## First hurdle: storefront password protection

Every brand-new Shopify store starts locked behind a storefront password while you design the theme. Even if your Shopify products sync cleanly in the background through the Admin API, Google's public website crawlers do not log in—they only see Shopify's password screen instead of your home page, product pages, or footer links.

To check or remove your live store password in current Shopify Admin:
1. Open **Online Store** in the left navigation.
2. Click **Preferences**.
3. Scroll to the **Store access** section and turn off **Private mode** (after selecting a paid Shopify plan).

Note that Shopify **development stores** remain password-locked while you build and test. If you run Greenlit on a development store, Greenlit detects that it is a development environment so you know those checks will run normally once launched on a live store.

## The six public pages Google and shoppers look for

Once your storefront is unlocked and reachable over HTTPS, make sure every one of these pages loads cleanly and contains genuine, consistent store details:

| Check | What shoppers &amp; Google expect | Where to manage in Shopify Admin |
| :--- | :--- | :--- |
| **Home page** | Loads cleanly with HTTP 200 and no errors | **Online Store &rarr; Themes** |
| **Contact page** | Visible contact email, phone or contact form, and real business address | **Online Store &rarr; Pages** (plus footer/header navigation) |
| **Return &amp; refund policy** | Clear return window, eligibility, condition rules, and refund timeline | **Settings &rarr; Policies &rarr; Return and refund policy** |
| **Shipping policy** | Processing times, carriers/methods, delivery estimates, and shipping fees | **Settings &rarr; Policies &rarr; Shipping policy** |
| **Privacy policy** | Plain disclosure of data collected, cookies, and contact address | **Settings &rarr; Policies &rarr; Privacy policy** |
| **Terms of service** | Purchase, payment, liability, and dispute rules | **Settings &rarr; Policies &rarr; Terms of service** |

## Common mistakes when publishing Shopify policies

Merchants often save policy pages in Shopify Settings and assume the job is done. Look out for three subtle gaps:

1. **Policies saved, but not linked in the footer navigation:** Under **Content &rarr; Menus** (or **Online Store &rarr; Navigation** depending on your admin menu layout), verify your Footer menu links directly to each policy URL (`/policies/refund-policy`, `/policies/shipping-policy`, `/policies/privacy-policy`, `/policies/terms-of-service`) and your `/pages/contact` page so visitors can find them on every page.
2. **Placeholder template text left unedited:** Shopify provides helpful starter templates, but they include bracketed placeholders like `[Insert return address]` or sample dates. Replace every placeholder with your actual return window, currency, business email, and street address.
3. **Contradictory shipping costs or return rules:** If your Merchant Center shipping settings offer flat-rate shipping while your Shipping policy page advertises free shipping above a different threshold, automated reviewers can treat that inconsistency as misleading information. Keep Shopify Settings, your policy page text, and Merchant Center shipping settings aligned.

## Contact details matter more than many themes show

A clean contact page should include more than an anonymous contact form. Displaying a dedicated support email address, response hours, and real physical business address in a clear page makes your store easier to trust for both shoppers and automated policy reviewers.

Greenlit's **Store page check** runs automatically after install and once a day (plus anytime you press Run check) to catch HTTP errors, blank policies, or leftover password locks before they surprise you in Merchant Center. If Private mode is active, Greenlit highlights removing the password first rather than falsely marking every policy page as broken.

## Keeping HTTPS and domain verification consistent

Shopify provisions SSL certificates across storefronts automatically, so product and checkout URLs resolve securely over `https://` once your primary domain is connected properly in **Settings -> Domains**. Double-check inside Shopify Admin that your primary domain directs traffic consistently and does not bounce between expired domain aliases or blocked redirects. Inside Google Merchant Center, ensure your claimed website address uses the exact same primary domain that hosts your public footer policy pages.

When all seven items—public access with Private mode off, an accessible home page, contact information, refund policy, shipping policy, privacy policy, and terms of service—load cleanly with genuine store details, you give Google's automated reviewers clear evidence of a legitimate, transparent storefront ready for product reviews.
