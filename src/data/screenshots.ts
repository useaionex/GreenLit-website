export interface AppScreenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const SCREENSHOTS = {
  dashboardHealth: {
    src: "/images/screenshots/dashboard-health.webp",
    width: 1280,
    height: 920,
    alt: "Greenlit Shopify admin dashboard displaying an 80 out of 100 feed health score ring, stacked status bar, Fix first issue list, and 30-day score trend.",
    caption: "Illustrative app preview using sample store data (Dashboard view).",
  },
  dashboardWaiting: {
    src: "/images/screenshots/dashboard-waiting.webp",
    width: 1280,
    height: 860,
    alt: "Greenlit dashboard in the waiting state while Google Merchant Center reviews 22 sent products, with a 3-step sent, reviewing, and approved progress bar.",
    caption: "Illustrative app preview using sample store data (Google review waiting state).",
  },
  storePagesModal: {
    src: "/images/screenshots/store-pages-modal.webp",
    width: 656,
    height: 856,
    alt: "Greenlit Store pages modal showing 5 passed and 2 failed storefront readiness checks, with an expanded return policy fix guide and Shopify Admin button.",
    caption: "Illustrative app preview using sample store data (Store pages modal).",
  },
  productsCatalog: {
    src: "/images/screenshots/products-catalog.webp",
    width: 1280,
    height: 860,
    alt: "Greenlit Products screen showing product thumbnails, Shopify status, Google Merchant Center status badges, issue counts, and variants.",
    caption: "Illustrative app preview using sample store data (Products catalog view).",
  },
  barcodesHelper: {
    src: "/images/screenshots/barcodes-helper.webp",
    width: 1280,
    height: 820,
    alt: "Greenlit Barcodes (GTIN) screen showing counts of missing and invalid barcodes and a variant table with check-digit error explanations.",
    caption: "Illustrative app preview using sample store data (Barcodes helper view).",
  },
  alertsHistory: {
    src: "/images/screenshots/alerts-history.webp",
    width: 1280,
    height: 760,
    alt: "Greenlit Alerts history screen listing grouped email alerts with plain-English triggers and timestamps.",
    caption: "Illustrative app preview using sample store data (Alerts log view).",
  },
  safeFeedFixes: {
    src: "/images/screenshots/safe-feed-fixes.webp",
    width: 1280,
    height: 640,
    alt: "Greenlit Settings Fixes section showing non-destructive toggles for filling missing brand, filling empty descriptions, and shortening titles at word boundaries.",
    caption: "Illustrative app preview using sample store data (Safe feed fixes card).",
  },
} as const satisfies Record<string, AppScreenshot>;
