import rawPlansConfig from "../../../config/plans.json";

export type PlanTierId = "free" | "standard" | "plus";

export interface PricingPlan {
  id: PlanTierId;
  tierKey: "FREE" | "STANDARD" | "PLUS";
  name: string;
  priceMonthlyUsd: number;
  priceAnnualUsd: number;
  priceDisplay: string;
  annualPriceDisplay: string;
  billingCycleNote: string;
  productLimit: number;
  variantSafetyLimit: number;
  trialDays: number;
  badge?: string;
  summary: string;
  includes: string[];
}

export const VARIANT_SAFETY_MULTIPLIER = rawPlansConfig.variantSafetyMultiplier;
export const ANNUAL_DISCOUNT_PERCENT = rawPlansConfig.annualDiscountPercent;
export const PLAN_TRIAL_DAYS = rawPlansConfig.plans.STANDARD.trialDays;
export const SHARED_CORE_FEATURES: readonly string[] = rawPlansConfig.sharedCoreFeatures;

export function formatUsd(amount: number): string {
  if (amount <= 0) return "$0";
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

function toPricingPlan(tierKey: "FREE" | "STANDARD" | "PLUS"): PricingPlan {
  const cfg = rawPlansConfig.plans[tierKey];
  const variantSafetyLimit = cfg.productLimit * VARIANT_SAFETY_MULTIPLIER;
  return {
    id: tierKey.toLowerCase() as PlanTierId,
    tierKey,
    name: cfg.name,
    priceMonthlyUsd: cfg.monthlyPriceUsd,
    priceAnnualUsd: cfg.annualPriceUsd,
    priceDisplay: formatUsd(cfg.monthlyPriceUsd),
    annualPriceDisplay: formatUsd(cfg.annualPriceUsd),
    billingCycleNote: cfg.monthlyPriceUsd === 0 ? "forever" : "per month",
    productLimit: cfg.productLimit,
    variantSafetyLimit,
    trialDays: cfg.trialDays,
    badge: cfg.trialDays > 0 ? `${cfg.trialDays}-day free trial` : undefined,
    summary: cfg.summary,
    includes: [
      `Up to ${cfg.productLimit.toLocaleString("en-US")} active Shopify products`,
      cfg.trialDays > 0
        ? `${cfg.trialDays}-day free trial (first time per store)`
        : "Free forever — no credit card required",
      ...SHARED_CORE_FEATURES,
    ],
  };
}

export const PRICING_BY_TIER = {
  FREE: toPricingPlan("FREE"),
  STANDARD: toPricingPlan("STANDARD"),
  PLUS: toPricingPlan("PLUS"),
} as const;

export const PRICING_PLANS: readonly PricingPlan[] = [
  PRICING_BY_TIER.FREE,
  PRICING_BY_TIER.STANDARD,
  PRICING_BY_TIER.PLUS,
] as const;

export const BILLING_NOTES = [
  `Paid plans include a ${PLAN_TRIAL_DAYS}-day free trial (first time per store), optional annual billing (${ANNUAL_DISCOUNT_PERCENT}% off), and run securely through Shopify Billing.`,
  `Plans count your active Shopify products sent to Google, with a ${VARIANT_SAFETY_MULTIPLIER}x variant safety limit per tier.`,
  "If your catalog grows past your limit, Greenlit warns you at 80% usage and never deletes existing Google listings at 100% — newer products simply wait until you upgrade or archive items.",
] as const;
