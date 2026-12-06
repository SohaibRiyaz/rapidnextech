/**
 * Vendor-neutral custom-event helper.
 *
 * Every event is pushed to `window.dataLayer` (GTM-compatible) and, when GA4 is loaded
 * (NEXT_PUBLIC_GA4_ID set, see app/layout.tsx), forwarded to `gtag("event", ...)`.
 * Page views are recorded separately by Vercel Analytics. Vercel custom events need a
 * paid plan, so custom events are intentionally not sent there.
 *
 * Never pass personal data (names, emails, phone numbers, message text) as params.
 */

export type AnalyticsEvent =
  | "tel_click_public"
  | "tel_click_demo"
  | "demo_start"
  | "demo_live"
  | "demo_end"
  | "demo_error"
  | "demo_email_submit"
  | "pricing_cta_click"
  | "pilot_form_submit"
  | "software_lead_submit"
  | "industry_page_view"
  | "clinics_page_view"
  | "clinics_whatsapp_demo_click"
  | "clinics_contact_click"
  | "clinics_plan_click"
  | "clinics_phone_demo_click"
  | "geo_banner_view"
  | "geo_banner_click"
  | "clinics_showcase_play"
  | "clinics_showcase_complete"
  | "clinics_voice_demo_click"
  | "clinics_hero_demo_click"
  | "clinics_hero_pricing_click"
  | "clinics_hero_video_click"
  | "clinics_header_demo_click"
  | "clinics_products_calling_demo_click"
  | "clinics_sticky_cta_click"
  | "hvac_showcase_play"
  | "hvac_showcase_complete"
  | "windows_showcase_play"
  | "windows_showcase_complete"

type EventParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function trackEvent(event: AnalyticsEvent, params: EventParams = {}) {
  if (typeof window === "undefined") return
  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event, ...params })
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params)
    }
  } catch {
    // Analytics must never break the page.
  }
}
