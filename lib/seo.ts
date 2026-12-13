import type { VerticalContent } from "@/content/verticals/types"
import { absoluteSiteUrl, getSiteOrigin } from "@/lib/site-url"
import { approxCalls, siteConfig } from "@/lib/site-config"

export const siteName = "RapidNexTech"
export const salesPhone = siteConfig.publicPhone.display
/** E.164 form for JSON-LD telephone fields. */
export const salesPhoneE164 = siteConfig.publicPhone.e164
export const ukPhone = siteConfig.ukPhone.display
export const salesEmail = siteConfig.email
export const ukAddress = {
  streetAddress: "38 Scotia Road",
  addressLocality: "Stoke-on-Trent",
  postalCode: "ST6 4EP",
  addressCountry: "GB",
}

export const DENTAL_DESCRIPTION =
  "AI receptionist for US dental practices: answers after-hours, weekend and overflow calls 24/7, captures new patients, handles dental emergencies, and sends every request to your front desk."

/** Company-wide description (Organization JSON-LD on every page). */
export const COMPANY_DESCRIPTION =
  "RapidNexTech builds AI receptionists for US HVAC companies and dental practices, WhatsApp and AI calling receptionists for clinics in the Gulf and Egypt, and custom software."

/** Company founder (Organization JSON-LD and /llm-info). */
export const FOUNDER = {
  name: "Muhammad Sohaib Riaz",
  linkedin: "https://www.linkedin.com/in/muhammad-sohaib-riaz/",
}

export const COMPANY_LINKEDIN = "https://linkedin.com/company/RapidNexTech"

export type FaqItem = {
  question: string
  answer: string
}

export type BreadcrumbItem = {
  name: string
  path: string
}

export function organizationSchema() {
  const siteOrigin = getSiteOrigin()

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteOrigin}/#organization`,
    name: siteName,
    url: siteOrigin,
    logo: {
      "@type": "ImageObject",
      url: absoluteSiteUrl("/logo-main.png"),
      width: 512,
      height: 512,
    },
    description: COMPANY_DESCRIPTION,
    email: salesEmail,
    address: {
      "@type": "PostalAddress",
      ...ukAddress,
    },
    founder: {
      "@type": "Person",
      name: FOUNDER.name,
      jobTitle: "Founder",
      url: FOUNDER.linkedin,
      sameAs: [FOUNDER.linkedin],
    },
    // Phone numbers are for calls only. WhatsApp on the +1 number is the AI demo clinic, so it is not
    // listed as a WhatsApp contact anywhere in the structured data.
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: salesPhoneE164,
        email: salesEmail,
        contactType: "sales",
        availableLanguage: "English",
        areaServed: "US",
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.ukPhone.e164,
        email: salesEmail,
        contactType: "sales",
        availableLanguage: "English",
        areaServed: "GB",
      },
    ],
    sameAs: [
      COMPANY_LINKEDIN,
      FOUNDER.linkedin,
      "https://github.com/RapidNexTech",
      "https://twitter.com/RapidNexTech",
    ],
    serviceType: [
      "AI Receptionist for HVAC Companies",
      "AI Receptionist for Dental Practices",
      "WhatsApp AI Receptionist for Clinics",
      "Custom Software Development",
    ],
  }
}

export function websiteSchema() {
  const siteOrigin = getSiteOrigin()

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteOrigin}/#website`,
    url: siteOrigin,
    name: siteName,
    description: "AI receptionists for US HVAC companies and dental practices, from RapidNexTech.",
    publisher: {
      "@id": `${siteOrigin}/#organization`,
    },
    inLanguage: "en-US",
  }
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteSiteUrl(item.path),
    })),
  }
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

export function serviceSchema({
  name,
  description,
  path,
  areaServed = ["US", "GCC", "UK", "Worldwide"],
  serviceType,
}: {
  name: string
  description: string
  path: string
  areaServed?: string[]
  serviceType?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: serviceType || name,
    description,
    url: absoluteSiteUrl(path),
    provider: {
      "@id": `${getSiteOrigin()}/#organization`,
    },
    areaServed,
  }
}

/** One Offer per pricing plan in site-config (monthly, USD). */
export function planOffers(path = "/hvac#pricing") {
  return siteConfig.pricing.plans.map((plan) => ({
    "@type": "Offer",
    name: `${plan.name} plan`,
    description: `${plan.includedMinutes.toLocaleString("en-US")} minutes included per month (~${approxCalls(
      plan.includedMinutes,
    ).toLocaleString("en-US")} calls). Month-to-month, cancel anytime.`,
    url: absoluteSiteUrl(path),
    price: plan.price,
    priceCurrency: siteConfig.pricing.currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      ...(plan.priceFrom ? { minPrice: plan.price } : { price: plan.price }),
      priceCurrency: siteConfig.pricing.currency,
      unitText: "month",
    },
    availability: "https://schema.org/InStock",
  }))
}

/** Service schema for the dental AI receptionist, with the three plans as offers. */
export function dentalReceptionistServiceSchema(path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Receptionist for Dental Practices",
    serviceType: "AI receptionist / after-hours call answering for dental practices",
    description: DENTAL_DESCRIPTION,
    url: absoluteSiteUrl(path),
    provider: { "@id": `${getSiteOrigin()}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: "Dental practices" },
    availableLanguage: siteConfig.supportsSpanish ? ["English", "Spanish"] : ["English"],
    offers: planOffers(),
  }
}

/** Service schema for a US vertical landing page ("/hvac", "/dental"), with the shared plans as offers. */
export function landingServiceSchema(content: VerticalContent) {
  const { seo, path } = content
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: seo.serviceName,
    serviceType: seo.serviceType,
    description: seo.serviceDescription,
    url: absoluteSiteUrl(path),
    provider: { "@id": `${getSiteOrigin()}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: seo.audience },
    availableLanguage: siteConfig.supportsSpanish ? ["English", "Spanish"] : ["English"],
    offers: planOffers(`${path}#pricing`),
  }
}

export function jsonLd(value: unknown) {
  return {
    __html: JSON.stringify(value),
  }
}
