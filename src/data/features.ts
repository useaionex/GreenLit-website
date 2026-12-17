import type { FaqItem } from "./faq";
import type { AppScreenshot } from "./screenshots";

export type ScreenshotKey = keyof typeof import("./screenshots").SCREENSHOTS;

export interface FeaturePageData {
  slug: string;
  name: string;
  navTitle: string;
  targetTopic: string;
  seoTitle: string;
  metaDescription: string;
  shortSummary: string;
  whatItDoes: string[];
  whyItMatters: string[];
  howItWorksSteps: string[];
  whoItHelps: string[];
  screenshotKey: ScreenshotKey;
  screenshotContext: string;
  illustration: "hero-health" | "empty-clear" | "store-check" | "sync-flow" | "barcode-scan" | "alert-bell";
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export interface RoadmapFeatureItem {
  name: string;
  description: string;
  versionTag: "Coming soon (V2)" | "Coming soon (V3)";
}

export const FEATURES: readonly FeaturePageData[] = [
  {
    slug: "google-status-dashboard",
    name: "Google Status Dashboard",
    navTitle: "Status dashboard",
    targetTopic: "Google Merchant Center status inside Shopify",
    seoTitle: "Google Merchant Center Status Dashboard | Greenlit",
    metaDescription:
      "See Approved, Limited, Under review, and Not approved Google Merchant Center product counts inside Shopify Admin.",
    shortSummary:
      "Shows live Google approval counts, recent changes, and top issues right inside your Shopify Admin.",
    whatItDoes: [
      "The Greenlit Dashboard pulls your real product statuses from Google Merchant Center via the Merchant API and organizes them into one calm view inside Shopify Admin.",
      "Instead of checking separate tabs across two dashboards, you see Approved, Limited, Under review, and Not approved counts, plus products still waiting for Google's initial indexing.",
      "A 30-day score trend chart and a Since your last visit feed highlight what improved or regressed since you last opened the app.",
    ],
    whyItMatters: [
      "Merchants often discover disapprovals weeks after ads stop spending or traffic drops. Leaving products in Not approved or Limited silently cuts product visibility across Shopping ads and Free listings.",
      "Greenlit reads status updates automatically after every sync and on a regular schedule, keeping your real Merchant Center picture one click away from your Shopify products.",
    ],
    howItWorksSteps: [
      "Greenlit sends your active Shopify catalog to Merchant Center using your connected API data source.",
      "As Google processes submissions, items waiting for initial indexing appear in a dedicated waiting indicator rather than inflating your Under review count.",
      "Greenlit schedules automatic follow-up status reads (after 2, 10, and 30 minutes, then periodically) until every variant returns a real Google status.",
      "Click any status bar segment to jump straight to those filtered products inside the Products catalog view.",
    ],
    whoItHelps: [
      "Merchants who want to spot Google Shopping disapprovals inside Shopify before ad performance drops.",
      "Teams tired of guessing whether newly added products are finished indexing or stuck waiting on Google.",
    ],
    screenshotKey: "dashboardHealth",
    screenshotContext:
      "The Dashboard groups status counts, the 0-100 health score ring, top fixes, and recent changes on one screen.",
    illustration: "hero-health",
    faqs: [
      {
        question: "Why does Greenlit show 'Waiting for Google' separately from 'Under review'?",
        answer:
          "Right after Greenlit sends a new variant to Google, Merchant Center takes a short time before returning a status record. Showing newly sent items in their own waiting note keeps Greenlit's Approved, Limited, Under review, and Not approved numbers honest against Merchant Center.",
      },
      {
        question: "Do I need to keep refreshing manually after editing a product?",
        answer:
          "No. Webhooks send your change to Google in the background, and Greenlit runs automatic follow-up checks at 2 minutes, 10 minutes, and 30 minutes while any variant is still waiting.",
      },
    ],
    relatedSlugs: ["health-score", "plain-words-issues", "live-product-sync"],
  },
  {
    slug: "plain-words-issues",
    name: "Plain-Words Issue Explanations",
    navTitle: "Issue explanations",
    targetTopic: "Merchant Center disapproval reasons in plain English",
    seoTitle: "Merchant Center Disapproval Fixes | Greenlit",
    metaDescription:
      "Turn cryptic Google Merchant Center error codes into clear explanations and Shopify fix steps.",
    shortSummary:
      "Translates Google Merchant Center error codes into clear English explanations and direct Shopify admin links.",
    whatItDoes: [
      "Google Merchant Center reports problems using API issue codes and technical wording that rarely tell you which Shopify field to open.",
      "Greenlit groups identical issues together, ranks the most widespread blockers first under Fix first, explains why the problem matters for Google visibility, and gives a short Shopify fix instruction with a link directly to each affected product.",
      "For rare or unmapped Google codes, Greenlit safely falls back to Google's official title, severity, reporting context (such as Shopping ads or Free listings), and documentation link instead of guessing a fix.",
    ],
    whyItMatters: [
      "Non-technical store owners and non-native English speakers lose hours decoding whether an issue is a missing barcode, an image block, or a storefront policy problem.",
      "Grouping problems by issue code instead of repeating one card per SKU lets you fix root causes in order of biggest impact.",
    ],
    howItWorksSteps: [
      "After each Merchant API status sync, Greenlit stores every variant issue along with its severity and destination context.",
      "Known codes like missing or invalid GTIN, price mismatch, availability mismatch, image errors, and landing page problems map to plain-English fix steps.",
      "Opening any issue in the app lists the affected variants and provides a one-click link to edit that product in Shopify Admin.",
    ],
    whoItHelps: [
      "Shopify store owners managing their own Google Shopping catalog without an agency.",
      "Teams fixing dozens of variant issues caused by one shared problem (such as a vendor or barcode field).",
    ],
    screenshotKey: "productsCatalog",
    screenshotContext:
      "Each product and variant shows its current Google status, plain-English issue breakdown, and direct Shopify edit links.",
    illustration: "empty-clear",
    faqs: [
      {
        question: "What happens if Google returns an issue code Greenlit has not mapped yet?",
        answer:
          "Greenlit never invents an unverified fix. For unmapped codes, it displays Google's official issue title, description, destination context, and help link, and logs the code so mapping can be expanded carefully.",
      },
      {
        question: "Can I see whether an issue affects Free listings or Shopping ads?",
        answer:
          "Yes. Greenlit stores and surfaces the applicable reporting context reported by Google for each issue.",
      },
    ],
    relatedSlugs: ["google-status-dashboard", "barcode-gtin-helper", "store-page-check"],
  },
  {
    slug: "health-score",
    name: "Feed Health Score (0-100)",
    navTitle: "Health score",
    targetTopic: "Shopify Google feed health score",
    seoTitle: "Google Shopping Feed Health Score (0-100) | Greenlit",
    metaDescription:
      "Track catalog health from 0 to 100 with a transparent formula and 30-day trend history in Shopify.",
    shortSummary:
      "Measures reviewed product health on a transparent 0-100 scale and tracks your 30-day progress.",
    whatItDoes: [
      "Greenlit summarizes your Merchant Center product health into a single score from 0 to 100 so you can tell at a glance whether your catalog is healthy (80-100), needs work (50-79), or needs immediate attention (below 50).",
      "Daily snapshots store your historical scores and counts so the Dashboard renders a 30-day trend chart once at least three days of history exist.",
      "The formula is openly shown inside the app: Score = 100 x (Approved + 0.5 x Limited) / (Approved + Limited + Not approved).",
    ],
    whyItMatters: [
      "Individual SKU fixes are easy to lose track of over weeks. Watching one consistent number over time confirms whether your changes are actually improving catalog eligibility.",
      "Products still Under review are intentionally left out of the divisor so newly submitted items never make your score look artificially worse while Google reviews them.",
    ],
    howItWorksSteps: [
      "Greenlit takes only products that Google has finished reviewing (Approved, Limited, and Not approved).",
      "Approved items receive full weight (1.0), Limited items receive half weight (0.5), and Not approved items receive zero.",
      "If zero reviewed items exist yet, Greenlit displays 'Not enough data yet' instead of a misleading 0.",
      "Greenlit records one daily snapshot per store so you can track long-term progress.",
    ],
    whoItHelps: [
      "Merchants checking their weekly Merchant Center readiness in under five seconds.",
      "Store operators verifying that catalog cleanup actually moved disapproved products into Approved.",
    ],
    screenshotKey: "dashboardWaiting",
    screenshotContext:
      "When products are still being evaluated by Google, Greenlit waits honestly before scoring your catalog.",
    illustration: "hero-health",
    faqs: [
      {
        question: "Is this an official Google Merchant Center score?",
        answer:
          "No. Greenlit clearly labels its 0-100 health score as Greenlit's own transparent catalog metric derived from your Merchant Center item statuses.",
      },
      {
        question: "Why does the score change when Limited products turn Approved?",
        answer:
          "Limited products count for 0.5 in the numerator, while Approved products count for 1.0. Resolving warnings that limit delivery immediately lifts your health score.",
      },
    ],
    relatedSlugs: ["google-status-dashboard", "email-alerts"],
  } as FeaturePageData,
  {
    slug: "store-page-check",
    name: "Storefront Page Check",
    navTitle: "Store page check",
    targetTopic: "Shopify store pages required by Google Merchant Center",
    seoTitle: "Storefront Page Check for Google Merchant Center | Greenlit",
    metaDescription:
      "Check whether your Shopify storefront is password-locked or missing contact, shipping, refund, privacy, or terms pages.",
    shortSummary:
      "Verifies storefront access and six essential trust and policy pages before Google flags your site.",
    whatItDoes: [
      "Google Merchant Center does not only inspect your product feed; it also reviews whether shoppers can access your live storefront and find clear store policies.",
      "Greenlit automatically checks your primary domain after install, once per day, and on demand for seven essentials: no storefront password lock, reachable home page, contact page, return and refund policy, shipping policy, privacy policy, and terms of service.",
      "Each check reports Passed, Failed, or Couldn't check — never falsely blaming missing policies when a store password prevents inspecting internal pages.",
    ],
    whyItMatters: [
      "Launching a Merchant Center feed against a password-protected store or missing refund and contact pages often leads to website misrepresentation or website needs improvement issues.",
      "Catching those gaps directly inside Shopify Admin before requesting review saves days of waiting.",
    ],
    howItWorksSteps: [
      "Greenlit fetches only your public storefront home page and standard policy URLs using a polite user-agent, 6-second timeout, and SSRF URL safety guards.",
      "If Shopify redirects visitors to the storefront password page, Greenlit highlights Remove the store password first (using Shopify's Online Store -> Preferences -> Store access -> Private mode wording) and marks the other six checks cleanly as Couldn't check.",
      "For any failed page on an open store, expanding Show how to fix displays the Google requirement, Shopify Admin instructions, and a button to open the right Shopify setting.",
    ],
    whoItHelps: [
      "Merchants preparing a new Shopify store for Merchant Center for the first time.",
      "Store owners troubleshooting why a theme edit or policy change caused a storefront rejection.",
    ],
    screenshotKey: "storePagesModal",
    screenshotContext:
      "The Store pages modal orders failed checks first, shows why Google cares, and links to Shopify Admin.",
    illustration: "store-check",
    faqs: [
      {
        question: "Does the Storefront Page Check require extra Shopify admin permissions?",
        answer:
          "No. Greenlit checks the public storefront URLs on your shop's primary domain — no extra Shopify read scopes are needed.",
      },
      {
        question: "What happens on a Shopify development store with a password?",
        answer:
          "When your store is a Shopify development store in password mode, Greenlit adjusts its message to explain that development stores keep their storefront password until live launch rather than urging you to disable it.",
      },
    ],
    relatedSlugs: ["plain-words-issues", "email-alerts"],
  },
  {
    slug: "barcode-gtin-helper",
    name: "Barcode (GTIN) Helper",
    navTitle: "Barcode (GTIN) helper",
    targetTopic: "Shopify GTIN barcode validation for Google Shopping",
    seoTitle: "Shopify Barcode & GTIN Helper | Greenlit",
    metaDescription:
      "Find missing or invalid Shopify barcodes with GS1 check-digit validation before Google Merchant Center rejects them.",
    shortSummary:
      "Finds missing and invalid barcodes using GS1 length and check-digit rules without sending bad GTINs to Google.",
    whatItDoes: [
      "Greenlit audits every synced Shopify variant barcode against official GS1 length rules (8, 12, 13, or 14 digits) and Modulo-10 check-digit math.",
      "The Barcodes page lists how many variants have Missing barcodes versus Invalid barcodes, explaining the exact failure (letters/symbols, unsupported length, or wrong check digit) alongside a direct edit link in Shopify.",
      "In the live feed, valid barcodes are sent as GTINs, while variants without a valid barcode are cleanly submitted with identifierExists set to false so malformed codes are never sent to Google.",
    ],
    whyItMatters: [
      "Typing a single wrong digit in a UPC or EAN causes Google to reject the variant with an invalid GTIN error. At the same time, mass-produced branded goods without valid GTINs often suffer limited performance or disapproval.",
      "Greenlit catches barcode typos locally before they ever reach Merchant Center, while explaining when custom or handmade products can legally omit a GTIN.",
    ],
    howItWorksSteps: [
      "Every synced variant's barcode string has whitespace and hyphens normalized and is validated against GS1 length and check-digit rules.",
      "Valid codes (GTIN-8, UPC-12, EAN-13, GTIN-14) pass through to Google Merchant API inputs.",
      "Invalid barcodes stay blocked from the Google feed payload while appearing clearly in your Barcodes review queue with their current value and failure reason.",
    ],
    whoItHelps: [
      "Stores importing supplier spreadsheets where barcodes occasionally lost leading zeros or picked up typos.",
      "Merchants mixing custom items (no barcode) with manufacturer-barcoded inventory.",
    ],
    screenshotKey: "barcodesHelper",
    screenshotContext:
      "Filter Missing vs Invalid barcodes, see the exact check-digit failure, and open the variant in Shopify.",
    illustration: "barcode-scan",
    faqs: [
      {
        question: "Can custom or handmade Shopify products go without a GTIN?",
        answer:
          "Yes. According to Google Merchant Center rules, custom, handmade, vintage, or one-of-a-kind products without manufacturer barcodes do not require a GTIN. Greenlit automatically sends identifierExists = false when no valid GTIN is present.",
      },
      {
        question: "Can I test a barcode before installing the app?",
        answer:
          "Yes! Try our free browser-only GTIN Check-Digit Checker tool to validate GTIN-8, 12, 13, and 14 codes right now.",
      },
    ],
    relatedSlugs: ["safe-feed-fixes", "plain-words-issues"],
  },
  {
    slug: "email-alerts",
    name: "Grouped Email Alerts",
    navTitle: "Email alerts",
    targetTopic: "Google Merchant Center disapproval email alerts",
    seoTitle: "Google Merchant Center Disapproval Email Alerts | Greenlit",
    metaDescription:
      "Get grouped hourly email warnings when Google disapproves products, drops your health score, or detects broken storefront pages.",
    shortSummary:
      "Sends one calm, grouped email summary at most once per hour when products break or your health score drops.",
    whatItDoes: [
      "Instead of waiting until you remember to check Merchant Center, Greenlit monitors six trigger events after your initial baseline check: status drops to Not approved or Limited, new issue codes, health score drops of 10 or more points, broken Google connections, repeated sync/refresh errors, and storefront page failures.",
      "Each alert type has an individual on/off switch in Settings, lets you customize the recipient email address, and includes a Send test email button.",
      "Greenlit also records an in-app Alerts history log showing every notification sent and why it triggered.",
    ],
    whyItMatters: [
      "Merchants rarely open analytics tools daily, but leaving an entire category disapproved over a weekend wastes traffic and ad budget.",
      "At the same time, noisy apps that fire 50 separate emails for one catalog update quickly get muted. Grouping changes to at most one summary email per hour keeps alerts actionable.",
    ],
    howItWorksSteps: [
      "Your very first status check establishes a clean baseline without flooding your inbox.",
      "Afterward, qualifying regressions enter a background alert queue with de-duplication so unchanged problems never re-alert until fixed and broken again.",
      "At most once per hour per shop, Greenlit sends a plain-English summary email (both HTML and plain text) linking directly to the relevant section of the app, with a one-click signed unsubscribe link.",
    ],
    whoItHelps: [
      "Busy store owners who only want an email when something genuinely changes for the worse.",
      "Operations managers monitoring multiple catalog updates each week.",
    ],
    screenshotKey: "alertsHistory",
    screenshotContext:
      "Every grouped alert sent is saved in your Alerts history page with its timestamp and plain-English trigger.",
    illustration: "alert-bell",
    faqs: [
      {
        question: "Will turning on alerts email me about all existing issues right away?",
        answer:
          "No. Greenlit skips alerts during your first baseline status check so only new problems after setup trigger notifications.",
      },
      {
        question: "Can I unsubscribe without logging in to Shopify?",
        answer:
          "Yes. Every email includes a cryptographic one-click unsubscribe link that turns off email alerts for that store immediately without requiring a login.",
      },
    ],
    relatedSlugs: ["health-score", "store-page-check"],
  },
  {
    slug: "safe-feed-fixes",
    name: "Safe Feed-Level Fixes",
    navTitle: "Safe feed fixes",
    targetTopic: "Non-destructive Google Shopping feed fixes for Shopify",
    seoTitle: "Non-Destructive Google Feed Fixes for Shopify | Greenlit",
    metaDescription:
      "Fix missing brands, empty descriptions, HTML tags, and oversized titles in your Google feed without altering Shopify.",
    shortSummary:
      "Cleanly patches common feed gaps (brand, descriptions, word-boundary titles) without editing your Shopify products.",
    whatItDoes: [
      "Some Merchant Center errors come from formatting rules rather than product problems: HTML left inside descriptions, blank brand attributes, empty product descriptions, or titles exceeding Google's 150-character cap.",
      "Greenlit offers clear toggle switches in Settings that fix these fields inside the Google Merchant API payload only. Your live Shopify product titles, vendors, and descriptions remain completely untouched.",
      "Before you flip any switch, Greenlit displays the exact number of products it will affect — and turning it on or off automatically re-sends only those affected variants.",
    ],
    whyItMatters: [
      "Merchants understandably hesitate to let third-party apps overwrite their storefront SEO copy or product descriptions.",
      "Feed-level fixes improve data completeness in Merchant Center while guaranteeing your Shopify store remains the single source of truth.",
    ],
    howItWorksSteps: [
      "Open Settings -> Fixes to review each rule and see the live count of products affected in your catalog.",
      "Always-on cleanup automatically strips HTML tags and collapses extra whitespace from Shopify descriptions before sending.",
      "Optional toggles fill missing brand values from your vendor (or shop name), fill empty descriptions from the product title, or trim titles longer than 150 characters cleanly at a word boundary.",
      "Any value modified by a feed fix is highlighted in Greenlit's Products view so you always know what Google received.",
    ],
    whoItHelps: [
      "Stores with short catalogs or imported vendor products missing descriptions or long vendor titles.",
      "Merchants who protect their Shopify theme typography and SEO copy from external overwrites.",
    ],
    screenshotKey: "safeFeedFixes",
    screenshotContext:
      "Every feed-fix switch previews how many products it updates and leaves Shopify unchanged.",
    illustration: "empty-clear",
    faqs: [
      {
        question: "If I turn a feed fix off, does Google return to my raw Shopify value?",
        answer:
          "Yes. Toggling any fix off automatically re-queues the affected variants so Google reflects your original Shopify field on the next background update.",
      },
      {
        question: "Do these switches change prices, stock, or Shopify metafields?",
        answer:
          "No. Greenlit holds read-only Shopify permissions (read_products and read_inventory) and cannot write changes back into Shopify.",
      },
    ],
    relatedSlugs: ["barcode-gtin-helper", "live-product-sync"],
  },
  {
    slug: "live-product-sync",
    name: "Live Shopify Product Sync",
    navTitle: "Live product sync",
    targetTopic: "Shopify webhook Google Merchant API sync",
    seoTitle: "Live Shopify to Google Merchant API Product Sync | Greenlit",
    metaDescription:
      "Keep Google Merchant Center updated with Shopify prices, untracked inventory, and archived items via Merchant API.",
    shortSummary:
      "Syncs catalog additions, price edits, stock availability rules, and archived removals automatically via Merchant API.",
    whatItDoes: [
      "Greenlit runs an initial paginated GraphQL import of every Shopify product and variant, then stays up to date via verified Shopify webhooks (products/create, products/update, products/delete, inventory_levels/update, inventory_items/update).",
      "Feed changes move through a persistent database background queue with retries, exponential backoff, and Merchant API rate-limit compliance — preventing web request timeouts even on catalogs with thousands of variants.",
      "Availability accurately mirrors Shopify: variants are sent as IN_STOCK if stock quantity is above zero, if inventory tracking is turned off, or if overselling policy is CONTINUE; only tracked items at zero stock with DENY policy are sent as OUT_OF_STOCK.",
    ],
    whyItMatters: [
      "Google closed its legacy Content API for Shopping on August 18, 2026. Greenlit is built natively on the modern Google Merchant API.",
      "Accurate real-time deletions when a product becomes Draft or Archived — and proper handling of untracked Shopify stock — prevent misleading out-of-stock or price mismatch disapprovals.",
    ],
    howItWorksSteps: [
      "Upon install and Google connection, Greenlit syncs your catalog into shop-isolated Postgres storage.",
      "Only ACTIVE products are submitted to Merchant Center. Changing a product to DRAFT, ARCHIVED, or deleting it automatically queues removal from Google.",
      "Webhook handlers compare normalized payloads and skip redundant Google API calls when no Merchant Center field actually changed.",
    ],
    whoItHelps: [
      "Stores whose inventory counts or prices move daily and need reliable automated syncing without clicking manual sync buttons.",
      "Catalogs mixing tracked stock, untracked digital or made-to-order goods, and seasonal draft products.",
    ],
    screenshotKey: "productsCatalog",
    screenshotContext:
      "Each product displays both Shopify status, Google status, last sent time, and variant count.",
    illustration: "sync-flow",
    faqs: [
      {
        question: "Does Greenlit use the old Content API for Shopping?",
        answer:
          "No. Google shut down the Content API for Shopping on August 18, 2026. Greenlit uses Google's current Merchant API endpoints exclusively.",
      },
      {
        question: "What happens if I change a product to Draft or Archive it in Shopify?",
        answer:
          "Greenlit receives the Shopify webhook and queues a Merchant API removal for that product's variants so archived items do not remain active in your feed.",
      },
    ],
    relatedSlugs: ["google-status-dashboard", "safe-feed-fixes"],
  },
];

export const FEATURE_BY_SLUG = new Map(FEATURES.map((f) => [f.slug, f]));

export const COMING_SOON_FEATURES: readonly RoadmapFeatureItem[] = [
  {
    name: "Product exclusion rules",
    description: "Leave out products from Google by vendor, tag, stock level, or title.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Metafield mapping & custom ID formats",
    description: "Map custom Shopify metafields (color, size, material) and choose SKU or variant ID formats.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Shopify Markets multi-country feeds",
    description: "Generate dedicated feeds per country, language, and currency configured in Shopify Markets.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Live page price & stock match check",
    description: "Compare live storefront product page HTML against Shopify data to catch hidden currency or theme mismatches.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Structured schema markup audit",
    description: "Scan Shopify product pages for missing or duplicate JSON-LD product schema.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Bulk edit & if-then feed rules",
    description: "Apply rule-based feed overrides across products with full change reversal.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Weekly digest & account warning watch",
    description: "Weekly email summary alongside alerts for Merchant Center account-level notices.",
    versionTag: "Coming soon (V2)",
  },
  {
    name: "Additional channels, promotions & tags",
    description: "Microsoft, Meta, and Pinterest feeds, promotions feeds, GA4/Ads web pixel tags, and AI shopping readiness.",
    versionTag: "Coming soon (V3)",
  },
] as const;

export function getScreenshotForKey(key: ScreenshotKey, screenshots: Record<ScreenshotKey, AppScreenshot>): AppScreenshot {
  return screenshots[key];
}
