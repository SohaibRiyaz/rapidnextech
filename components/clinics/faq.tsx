import Link from "next/link"
import { SectionHeading } from "@/components/dental/section-heading"
import { sectionAnchor, sectionY, textLink } from "@/components/dental/styles"
import { FaqList } from "@/components/shared/faq-list"
import { getClinicsFaqs } from "./faq-data"

export function ClinicsFaq() {
  const faqs = getClinicsFaqs()
  return (
    <section id="faq" aria-labelledby="clinics-faq-title" className={`${sectionY} ${sectionAnchor}`}>
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading id="clinics-faq-title" eyebrow="FAQ" title="Questions clinics ask us" />
        <FaqList faqs={faqs} />
        <p className="mt-6 text-center">
          <Link href="/blog" className={textLink}>
            Read our guides for clinics on the blog
          </Link>
        </p>
      </div>
    </section>
  )
}
