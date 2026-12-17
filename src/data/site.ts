export type CtaMode = "waitlist" | "install";

/**
 * Edit this file to switch Greenlit from waitlist mode to the live Shopify
 * App Store listing, or update contact details across the entire site.
 */
export const SITE_CONFIG = {
  brandName: "Greenlit",
  tagline: "Keep your Shopify products approved in Google Merchant Center.",
  domain: "https://getgreenlit.shop",
  appDomain: "https://app.getgreenlit.shop",
  supportEmail: "support@getgreenlit.shop",
  cta: {
    // Switch to "install" once the Shopify App Store listing URL is published.
    mode: "waitlist" as CtaMode,
    waitlistLabel: "Join the waitlist",
    waitlistHref: "/waitlist/",
    installLabel: "Install on Shopify",
    installHref: "https://apps.shopify.com/greenlit",
  },
  forms: {
    w3formsEndpoint: "https://api.w3forms.com/submit",
    w3formsWaitlistKey:
      import.meta.env.PUBLIC_W3FORMS_WAITLIST_KEY ??
      import.meta.env.PUBLIC_W3FORMS_ACCESS_KEY ??
      "",
    w3formsContactKey:
      import.meta.env.PUBLIC_W3FORMS_CONTACT_KEY ??
      import.meta.env.PUBLIC_W3FORMS_ACCESS_KEY ??
      "",
  },
  legalDisclaimer:
    "Greenlit is an independent app. Shopify and Google Merchant Center are trademarks of their owners.",
} as const;

export function getPrimaryCta(): { label: string; href: string } {
  if (SITE_CONFIG.cta.mode === "install") {
    return {
      label: SITE_CONFIG.cta.installLabel,
      href: SITE_CONFIG.cta.installHref,
    };
  }
  return {
    label: SITE_CONFIG.cta.waitlistLabel,
    href: SITE_CONFIG.cta.waitlistHref,
  };
}

export const PRIMARY_NAV = [
  { label: "Features", href: "/features/" },
  { label: "How it works", href: "/how-it-works/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Guides", href: "/guides/" },
  { label: "GTIN tool", href: "/tools/gtin-checker/" },
  { label: "Help", href: "/help/" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features overview", href: "/features/" },
      { label: "How it works", href: "/how-it-works/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Free GTIN checker", href: "/tools/gtin-checker/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Merchant guides", href: "/guides/" },
      { label: "Help center & FAQ", href: "/help/" },
      { label: "Contact us", href: "/contact/" },
      { label: "Support info", href: "/support/" },
    ],
  },
  {
    title: "Trust & legal",
    links: [
      { label: "About Greenlit", href: "/about/" },
      { label: "Security & data", href: "/security/" },
      { label: "Privacy policy", href: "/privacy/" },
      { label: "Terms of service", href: "/terms/" },
    ],
  },
] as const;
