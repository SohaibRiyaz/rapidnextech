"use client"

// Client component: the variant passes a format function to the (client) calculator.
import { RevenueCalculator, type CalculatorVariant } from "@/components/dental/revenue-calculator"
import { PLAN_PRICES, formatAed } from "@/lib/clinics-pricing"

/** Clinics missed-enquiry calculator (AED). Starting values are editable examples, not industry data. */
const COPY = {
  title: "What are missed enquiries costing your clinic?",
  missedHint: "WhatsApp messages answered too late and calls nobody picked up. Example value, change it.",
  valueLabel: "Average treatment value",
  valueHint: "What an average treatment is worth to your clinic, in AED. Example value, change it.",
  formula: "Estimate only: missed per week × 4.33 × booking rate × treatment value.",
  defaults: { missedPerWeek: "15", bookRate: "20", jobValue: "800" },
}

const VARIANT: CalculatorVariant = {
  missedLabel: "Missed WhatsApp / call enquiries per week",
  rateLabel: "% of those patients who would have booked",
  valuePrefix: "AED",
  format: formatAed,
  weeksPerMonth: 4.33,
  comparison: { name: "Growth plan", price: formatAed(PLAN_PRICES.growth.aed) },
}

export function ClinicsCalculator() {
  return <RevenueCalculator copy={COPY} variant={VARIANT} />
}
