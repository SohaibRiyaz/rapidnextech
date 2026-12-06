import type { Metadata } from "next"
import { GeoBanner } from "@/components/geo-banner"
import { ClinicsCalculator } from "@/components/clinics/calculator"
import { getClinicsFaqs } from "@/components/clinics/faq-data"
import { ClinicsDemoSection } from "@/components/clinics/demo-section"
import { ClinicsFaq } from "@/components/clinics/faq"
import { ClinicsHero } from "@/components/clinics/hero"
import { ClinicsMobileCtaBar } from "@/components/clinics/mobile-cta-bar"
import { ClinicsPageView } from "@/components/clinics/page-view"
import { ClinicsPricing } from "@/components/clinics/pricing"
import {
  ClinicsBuiltFor,
  ClinicsControl,
  ClinicsFinalCta,
  ClinicsHandles,
  ClinicsHowItWorks,
  ClinicsProblem,
  ClinicsProducts,
} from "@/components/clinics/sections"
import { CALLING_ADDON, PLANS } from "@/lib/clinics-config"
import { CURRENCY, formatAed } from "@/lib/clinics-pricing"
import { faqSchema, jsonLd } from "@/lib/seo"
import { absoluteSiteUrl, getSiteOrigin } from "@/lib/site-url"

// "/" = the clinics offer (Gulf & Egypt). The old /clinics URL redirects here (next.config.mjs).
const PATH = "/"
const TITLE = "AI Receptionist for Clinics in Dubai, UAE, Saudi & Qatar | WhatsApp + Calls | RapidNexTech"
const DESCRIPTION =
  "AI receptionist for clinics in Dubai, the UAE, Saudi Arabia & Qatar. Replies on WhatsApp, voice notes too, answers calls 24/7 in Arabic and English, and books patients into your calendar."
const OG_ALT = "RapidNexTech AI receptionist for clinics: WhatsApp replies and AI calls in English and Arabic"

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: absoluteSiteUrl(PATH) },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteSiteUrl(PATH),
    siteName: "RapidNexTech",
    type: "website",
    locale: "en_US",
    images: [{ url: "/clinics/og", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/clinics/og", alt: OG_ALT }],
  },
}

function clinicsServiceSchema() {
  const url = absoluteSiteUrl(PATH)
  const monthly = (price: number, min = false) => ({
    "@type": "UnitPriceSpecification",
    ...(min ? { minPrice: price } : { price }),
    priceCurrency: CURRENCY,
    unitText: "month",
  })
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Receptionist for Clinics (WhatsApp + AI calling)",
    serviceType: "AI receptionist for WhatsApp and phone calls",
    description: DESCRIPTION,
    url,
    provider: { "@id": `${getSiteOrigin()}/#organization` },
    areaServed: ["United Arab Emirates", "Qatar", "Saudi Arabia", "Egypt"].map((name) => ({ "@type": "Country", name })),
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Private clinics: aesthetic & cosmetic, dental, dermatology, physiotherapy, fertility & IVF, medical centres",
    },
    availableLanguage: ["English", "Arabic"],
    offers: [
      ...PLANS.map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} plan`,
        description: `Up to ${plan.conversations.toLocaleString("en-US")} WhatsApp conversations per month. Month-to-month, cancel anytime.`,
        url: `${url}#pricing`,
        price: plan.price.aed,
        priceCurrency: CURRENCY,
        priceSpecification: monthly(plan.price.aed, plan.price.from),
        availability: "https://schema.org/InStock",
      })),
      {
        "@type": "Offer",
        name: CALLING_ADDON.name,
        description: `${CALLING_ADDON.includedMinutes} call minutes included, then ${formatAed(CALLING_ADDON.perMinuteAfterAed)}/min. ${CALLING_ADDON.note}`,
        url: `${url}#pricing`,
        price: CALLING_ADDON.aed,
        priceCurrency: CURRENCY,
        priceSpecification: monthly(CALLING_ADDON.aed),
        availability: "https://schema.org/InStock",
      },
    ],
  }
}

export default function Home() {
  return (
    <div className="bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          clinicsServiceSchema(),
          faqSchema(getClinicsFaqs()),
        ])}
      />
      <ClinicsPageView />
      {/* US visitors: small strip linking to /hvac (see components/geo-banner.tsx + middleware.ts). */}
      <GeoBanner variant="us" />
      <ClinicsHero />
      <ClinicsProblem />
      <ClinicsCalculator />
      <ClinicsBuiltFor />
      <ClinicsProducts />
      <ClinicsControl />
      <ClinicsHowItWorks />
      <ClinicsHandles />
      <ClinicsDemoSection />
      <ClinicsPricing />
      <ClinicsFaq />
      <ClinicsFinalCta />
      <ClinicsMobileCtaBar />
    </div>
  )
}
