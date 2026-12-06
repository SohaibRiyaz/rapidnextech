import { ChevronDown } from "lucide-react"
import type { FaqItem } from "@/lib/seo"

/**
 * FAQ list built on <details>/<summary>: every answer is in the server-rendered HTML (crawlers see it
 * even when collapsed), it works without JavaScript and is keyboard accessible by default.
 * Used by the clinics homepage, /hvac and /dental (the same list feeds each page's FAQPage JSON-LD).
 */
export function FaqList({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-xl border border-border bg-card px-5 open:border-primary/40"
        >
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 text-left text-base font-semibold text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          <p className="pb-4 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
