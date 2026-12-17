import {
  ANNUAL_DISCOUNT_PERCENT,
  PLAN_TRIAL_DAYS,
  PRICING_BY_TIER,
} from "./pricing";

export interface FaqItem {
  question: string;
  answer: string;
}
// test
export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "Does Greenlit guarantee my products will be approved by Google?",
    answer:
      "No app can promise Google approval. Google reviews every account, website, and product feed against its own policies. Greenlit sends structured product data through the Merchant API, reads back Google's real status, flags storefront and barcode problems early, and explains how to fix each issue in Shopify.",
  },
  {
    question: "How is Greenlit different from older Shopify feed apps?",
    answer:
      "Greenlit runs natively on Google's current Merchant API rather than the retired Content API for Shopping (shut down on August 18, 2026). Instead of dumping raw API errors, it translates common issue codes into plain English and pairs feed sync with storefront page checks, GTIN validation, and grouped email alerts.",
  },
  {
    question: "Which Shopify permissions does Greenlit request?",
    answer:
      "Greenlit asks only for read_products and read_inventory scopes. It never requests customer or order access scopes, and it never alters or overwrites your Shopify product catalog.",
  },
  {
    question: "What happens when a product has no barcode (GTIN)?",
    answer:
      "Greenlit checks every variant barcode against GS1 length and check-digit rules (8, 12, 13, or 14 digits). Valid GTINs are included in the Google feed. Variants with no valid barcode are sent with identifierExists set to false so Google knows no barcode was supplied, while typos and invalid check digits are flagged in the Barcodes screen instead of being sent to Google.",
  },
  {
    question: "Does Greenlit wait for manual syncing when stock or prices change?",
    answer:
      "No. After your first sync, Greenlit listens to Shopify product and inventory webhooks, updates its database, and queues background updates or deletes for Merchant Center automatically. When you archive or set a product to draft in Shopify, Greenlit removes it from your active Google feed.",
  },
  {
    question: "How quickly do new products appear with statuses in the dashboard?",
    answer:
      "Greenlit sends new or updated active products to Merchant Center automatically in background batches. Because Google takes a few minutes to index and evaluate changes, Greenlit schedules automatic follow-up status checks (after 2, 10, and 30 minutes, then every few hours) while items are waiting.",
  },
  {
    question: "How do the email alerts avoid spamming my inbox?",
    answer:
      "After an initial baseline check, Greenlit groups new status drops, new issue types, 10+ point health score drops, store page failures, and sync or connection problems into at most one email per hour per store. Unchanged issues do not trigger repeat emails, and every message includes a one-click unsubscribe link.",
  },
];

export const HELP_CENTER_FAQS: readonly FaqItem[] = [
  {
    question: "How do I connect my Google Merchant Center account?",
    answer:
      "Open Settings in Greenlit, click Connect Google, and sign in with the Google account that has access to your Merchant Center account. After granting Merchant API permission, pick the Merchant Center account you want to use from the list. Greenlit creates or reuses one primary API data source for your store feed and immediately queues your active products.",
  },
  {
    question: "Can I switch or disconnect my Google account later?",
    answer:
      "Yes. In Settings, click Disconnect Google account and confirm. Greenlit revokes your OAuth token with Google, removes stored tokens and queued feed jobs, and stops syncing. Previously sent listings stay in Merchant Center unless removed there.",
  },
  {
    question: "What does each product status mean in Greenlit?",
    answer:
      "Approved means Google marked the item eligible to show in your connected programs. Limited means it can show in some destinations or regions while having a warning on others. Not approved (disapproved) means Google blocked the item due to a policy or data issue. Under review or Waiting for Google means Google has not finished checking the item yet.",
  },
  {
    question: "Why did my product get disapproved even though it looks fine in Shopify?",
    answer:
      "Merchant Center checks both your product data and your live storefront. Common causes include a password-protected storefront, missing policy pages, invalid or mismatched barcodes, blank descriptions, prices that differ between Shopify and Google, or temporary crawling errors when a page cannot be reached.",
  },
  {
    question: "How do email alerts and thresholds work?",
    answer:
      "Alerts are off for your very first baseline check so onboarding does not trigger a wall of emails. After that baseline, Greenlit sends at most one grouped email per hour when products drop from Approved or Under review to Limited or Not approved, a new issue code appears, your health score falls by 10 or more points, a previously passing storefront page fails, or a Google connection breaks.",
  },
  {
    question: "How do plans, trials, and upgrades work?",
    answer:
      `Plans count active Shopify products (${PRICING_BY_TIER.FREE.name} up to ${PRICING_BY_TIER.FREE.productLimit}, ${PRICING_BY_TIER.STANDARD.name} ${PRICING_BY_TIER.STANDARD.priceDisplay}/mo or ${PRICING_BY_TIER.STANDARD.annualPriceDisplay}/yr up to ${PRICING_BY_TIER.STANDARD.productLimit}, ${PRICING_BY_TIER.PLUS.name} ${PRICING_BY_TIER.PLUS.priceDisplay}/mo or ${PRICING_BY_TIER.PLUS.annualPriceDisplay}/yr up to ${PRICING_BY_TIER.PLUS.productLimit.toLocaleString("en-US")}). Paid plans include a first-time ${PLAN_TRIAL_DAYS}-day free trial and optional annual billing (${ANNUAL_DISCOUNT_PERCENT}% off) handled through Shopify Billing. You can upgrade, downgrade, or return to Free from the Plans page inside Shopify Admin. Greenlit warns at 80% usage and keeps existing Google listings untouched if your catalog exceeds its limit.`,
  },
  {
    question: "What data is deleted if I disconnect Google or uninstall Greenlit?",
    answer:
      "Disconnecting Google deletes your encrypted Google OAuth token and cancels pending send and refresh jobs. Uninstalling the app immediately removes active Shopify sessions, clears pending background jobs, and marks your store uninstalled. When Shopify sends the automated shop/redact webhook (typically around 48 hours after uninstall), Greenlit permanently deletes your shop record, synced products, statuses, issues, alert recipients, alert history, and unsubscribe tokens.",
  },
  {
    question: "How do I contact Greenlit support?",
    answer:
      "Email support@getgreenlit.shop with your myshopify.com domain and a brief note on what happened. Because Greenlit never stores your customers' personal data, you only need to share product titles, offer IDs, or screenshots of the issue shown in your dashboard.",
  },
];
