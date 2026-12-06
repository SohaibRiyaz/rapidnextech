import type { Metadata } from "next"
import { GeoBanner } from "@/components/geo-banner"
import { LandingComparison } from "@/components/landing/comparison"
import { HvacDemoSection } from "@/components/landing/hvac-demo-section"
import { VerticalLanding } from "@/components/landing/vertical-landing"
import { hvacContent } from "@/content/verticals/hvac"
import { breadcrumbSchema, jsonLd } from "@/lib/seo"

// "/hvac" = the US HVAC offer (the homepage until the clinics offer moved to "/").
const { seo } = hvacContent
const URL = "https://rapidnextech.com/hvac"

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: URL },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: URL,
    siteName: "RapidNexTech",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: seo.ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/og-image.png"],
  },
}

export default function HvacPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "AI receptionist for HVAC companies", path: "/hvac" },
          ]),
        )}
      />
      {/* Gulf / Egypt visitors: strip linking to the clinics homepage (see components/geo-banner.tsx + middleware.ts). */}
      <GeoBanner variant="gulf" />
      <VerticalLanding content={hvacContent} demo={<HvacDemoSection />} beforePricing={<LandingComparison />} />
    </>
  )
}
