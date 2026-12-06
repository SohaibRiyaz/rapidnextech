/**
 * Every clinics price, in one place. AED is the main price; `usd` is the rounded "≈ $X USD" line shown
 * under it. Pricing cards, product cards, FAQ answers, the calculator, CTAs and JSON-LD all read from here.
 */

export const CURRENCY = "AED"

export type ClinicPlanPrice = { aed: number; usd: number; from?: boolean }

export const PLAN_PRICES = {
  starter: { aed: 549, usd: 149 },
  growth: { aed: 1099, usd: 299 },
  group: { aed: 2199, usd: 599, from: true },
} satisfies Record<"starter" | "growth" | "group", ClinicPlanPrice>

export const CALLING_ADDON_PRICE = {
  aed: 729,
  usd: 199,
  includedMinutes: 500,
  /** AED per call minute after the included minutes. */
  perMinuteAfterAed: 1.1,
}

/** AED per extra conversation over the plan's monthly number. */
export const EXTRA_CONVERSATION_AED = 0.55

/** One-off setup per location (waived for the first 3 clinics). */
export const SETUP_FEE_AED = 1499

/** "AED 1,099" / "AED 1.10" / "AED 0.55" */
export function formatAed(value: number) {
  return `AED ${value.toLocaleString("en-US", { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 })}`
}

/** "≈ $X USD" (the rounded USD figure from this file) */
export function approxUsd(value: number) {
  return `≈ $${value.toLocaleString("en-US")} USD`
}
