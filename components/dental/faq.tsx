import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FaqList } from "@/components/shared/faq-list"
import type { FaqItem } from "@/lib/seo"
import { SectionHeading } from "./section-heading"
import { sectionAnchor, sectionY, textLink } from "./styles"

/** Landing template: FAQ (the same list feeds the page's FAQPage JSON-LD). */
export function LandingFaq({
  faqs,
  title,
  deepLink,
}: {
  faqs: FaqItem[]
  title: string
  deepLink?: { label: string; href: string }
}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${sectionY} ${sectionAnchor}`}>
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading id="faq-title" eyebrow="FAQ" title={title} />

        <FaqList faqs={faqs} />

        {deepLink ? (
          <p className="mt-8 text-center">
            <Link href={deepLink.href} className={textLink}>
              {deepLink.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  )
}
