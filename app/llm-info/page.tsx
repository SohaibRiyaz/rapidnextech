import type { Metadata } from "next"
import Link from "next/link"
import { getClinicsFaqs } from "@/components/clinics/faq-data"
import { CALLING_ADDON, CONVERSATION_DEFINITION, EGYPT_NOTE, PLANS } from "@/lib/clinics-config"
import { EXTRA_CONVERSATION_AED, SETUP_FEE_AED, approxUsd, formatAed } from "@/lib/clinics-pricing"
import { DEMO_WA, TALK_TO_US_WA } from "@/lib/contact"
import { faqSchema, jsonLd, siteName, ukAddress } from "@/lib/seo"
import { formatUsd, siteConfig } from "@/lib/site-config"
import { absoluteSiteUrl, getSiteOrigin } from "@/lib/site-url"

/**
 * /llm-info: plain facts about RapidNexTech for AI search engines and assistants.
 * Server-rendered only (no client components), so every word is in the HTML.
 * Prices, plans and FAQ answers are read from the same config as the rest of the site, so they can't drift.
 * Only facts already on the site (plus the owner-confirmed company facts below) belong here.
 */

/** Change by hand whenever the facts on this page change. */
const LAST_UPDATED = "2026-12-13"

const PATH = "/llm-info"
const TITLE = "LLM Info: About RapidNexTech"
const DESCRIPTION =
  "Facts about RapidNexTech, an AI receptionist company for clinics in the UAE: what it does, who it's for, pricing and contact."

const FOUNDER = {
  name: "Muhammad Sohaib Riaz",
  linkedin: "https://www.linkedin.com/in/muhammad-sohaib-riaz/",
}
const COMPANY_LINKEDIN = "https://linkedin.com/company/RapidNexTech"
const UK_ADDRESS_TEXT = `${ukAddress.streetAddress}, ${ukAddress.addressLocality}, ${ukAddress.postalCode}, UK`

/** Homepage FAQ questions shown here, in this order. Answers come from getClinicsFaqs() word for word. */
const FAQ_QUESTIONS = [
  "Does it understand Arabic and voice notes?",
  "Do we keep our WhatsApp number?",
  "Can our team take over a conversation?",
  "Can it book straight into our system?",
  "What counts as a conversation?",
  "What happens if the AI can't answer?",
  "How long does setup take?",
  "How do we cancel?",
]

function getFaqs() {
  const all = getClinicsFaqs()
  return FAQ_QUESTIONS.map((q) => {
    const item = all.find((f) => f.question === q)
    // Fail the build if a homepage question is renamed, rather than silently dropping it here.
    if (!item) throw new Error(`/llm-info: homepage FAQ question not found: "${q}"`)
    return item
  })
}

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `https://rapidnextech.com${PATH}` },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://rapidnextech.com${PATH}`,
    type: "website",
  },
}

const { pricing, pilot } = siteConfig

const h2 = "mt-12 mb-4 text-2xl font-bold text-foreground"
const p = "mb-4 leading-relaxed text-foreground/90"
const ul = "mb-4 list-disc space-y-2 pl-6 leading-relaxed text-foreground/90"
const a = "font-medium text-primary underline underline-offset-2 hover:no-underline"

function lastUpdatedText() {
  return new Date(`${LAST_UPDATED}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

export default function LlmInfoPage() {
  const faqs = getFaqs()
  const origin = getSiteOrigin()

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: siteName,
    url: origin,
    logo: {
      "@type": "ImageObject",
      url: absoluteSiteUrl("/logo-main.png"),
      width: 512,
      height: 512,
    },
    email: siteConfig.email,
    address: { "@type": "PostalAddress", ...ukAddress },
    founder: {
      "@type": "Person",
      name: FOUNDER.name,
      jobTitle: "Founder",
      url: FOUNDER.linkedin,
      sameAs: [FOUNDER.linkedin],
    },
    sameAs: [COMPANY_LINKEDIN, FOUNDER.linkedin],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organization)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <article className="container mx-auto max-w-3xl px-6 pb-20 pt-32">
        <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">{TITLE}</h1>
        <p className={p}>
          Plain facts about RapidNexTech for AI assistants and search engines. Prices and terms on this page come from
          the same source as the rest of{" "}
          <Link href="/" className={a}>
            rapidnextech.com
          </Link>
          .
        </p>
        <p className="mb-8 text-sm text-muted-foreground">
          Last updated: <time dateTime={LAST_UPDATED}>{lastUpdatedText()}</time>
        </p>

        <section aria-labelledby="what">
          <h2 id="what" className={h2}>
            What RapidNexTech is
          </h2>
          <p className={p}>
            RapidNexTech is an AI receptionist company. Its main product is a WhatsApp AI receptionist for clinics in
            the UAE (including Dubai), Saudi Arabia (KSA) and Qatar: aesthetic, dermatology and dental clinics. It
            replies to patients in seconds, 24/7, in Arabic and English, and understands voice notes. It answers from
            the clinic&apos;s own treatments and prices, books patients into the clinic&apos;s calendar or booking
            system, follows up with patients who go quiet, alerts the team to urgent messages, and lets staff take over
            any chat. AI phone answering is available as an optional add-on. RapidNexTech&apos;s second product is an
            AI phone receptionist for US home-service companies (HVAC), also offered to US dental practices.
          </p>
        </section>

        <section aria-labelledby="who">
          <h2 id="who" className={h2}>
            Who it&apos;s for, and where
          </h2>
          <ul className={ul}>
            <li>
              Clinics in the UAE, including Dubai (main market): aesthetic, dermatology and dental clinics.{" "}
              <Link href="/" className={a}>
                Clinics page
              </Link>
            </li>
            <li>Clinics in Saudi Arabia (KSA) and Qatar.</li>
            <li>Clinics elsewhere in the GCC and in Egypt, on request. {EGYPT_NOTE}</li>
            <li>
              US HVAC companies (residential and light-commercial).{" "}
              <Link href="/hvac" className={a}>
                HVAC page
              </Link>
            </li>
            <li>
              US dental practices.{" "}
              <Link href="/dental" className={a}>
                Dental page
              </Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="how">
          <h2 id="how" className={h2}>
            How it works
          </h2>
          <h3 className="mb-3 mt-6 text-lg font-semibold text-foreground">Clinics (WhatsApp)</h3>
          <ul className={ul}>
            <li>Clinics start with a 14-day free pilot: no card, no contract.</li>
            <li>
              The clinic keeps its existing WhatsApp Business number. Patients message the number they already know.
            </li>
            <li>
              RapidNexTech sets it up with the clinic&apos;s treatments, prices, hours and rules, then tests and refines
              it with the clinic&apos;s team before it goes live.
            </li>
            <li>
              During the free pilot, the front desk confirms each booking request, so no access to the clinic&apos;s
              systems is needed.
            </li>
            <li>When the clinic goes live, it books patients directly into the clinic&apos;s calendar or booking system.</li>
            <li>Staff can take over any conversation and hand it back to the AI with one tap.</li>
            <li>
              Optional AI phone answering: missed calls are forwarded to a local number and answered by the AI. The
              clinic keeps its existing phone number.
            </li>
          </ul>
          <h3 className="mb-3 mt-6 text-lg font-semibold text-foreground">US HVAC companies and dental practices (phone)</h3>
          <ul className={ul}>
            <li>
              The business keeps its existing number and forwards calls to the AI: after hours, when nobody answers, or
              both.
            </li>
            <li>
              It captures each caller&apos;s details and request and sends a summary by email right after every call
              (and by text message on all paid plans). The business confirms bookings.
            </li>
            <li>
              {pilot.days}-day free pilot: no credit card, no contract, up to {pilot.includedMinutes} call minutes.
            </li>
          </ul>
        </section>

        <section aria-labelledby="pricing">
          <h2 id="pricing" className={h2}>
            Pricing
          </h2>
          <h3 className="mb-3 mt-6 text-lg font-semibold text-foreground">Clinics (AED, per month)</h3>
          <ul className={ul}>
            {PLANS.map((plan) => (
              <li key={plan.id}>
                {plan.name}: {plan.price.from ? "from " : ""}
                {formatAed(plan.price.aed)} ({approxUsd(plan.price.usd)}), up to {plan.conversations.toLocaleString("en-US")}{" "}
                conversations a month.
              </li>
            ))}
            <li>
              {CALLING_ADDON.name}: +{formatAed(CALLING_ADDON.aed)} a month ({approxUsd(CALLING_ADDON.usd)}), with{" "}
              {CALLING_ADDON.includedMinutes} call minutes included, then {formatAed(CALLING_ADDON.perMinuteAfterAed)} per
              minute. {CALLING_ADDON.note}
            </li>
            <li>Extra conversations: {formatAed(EXTRA_CONVERSATION_AED)} each. {CONVERSATION_DEFINITION}</li>
            <li>Setup: {formatAed(SETUP_FEE_AED)} per location, waived for the first 3 clinics.</li>
            <li>WhatsApp&apos;s own fees for marketing and follow-up templates are billed at cost.</li>
            <li>Month-to-month, cancel anytime. 14-day free pilot. {EGYPT_NOTE}</li>
          </ul>
          <h3 className="mb-3 mt-6 text-lg font-semibold text-foreground">
            US HVAC companies and dental practices ({pricing.currency}, per month)
          </h3>
          <ul className={ul}>
            {pricing.plans.map((plan) => (
              <li key={plan.id}>
                {plan.name}: {plan.priceFrom ? "from " : ""}
                {formatUsd(plan.price)}, {plan.includedMinutes.toLocaleString("en-US")} call minutes included
                {plan.locations > 1 ? `, up to ${plan.locations} locations` : ""}.
              </li>
            ))}
            <li>Overage: {formatUsd(pricing.overagePerMinute)} per minute.</li>
            <li>
              Setup fee: {formatUsd(pricing.setupFee)}, waived for companies and practices that start with the free
              pilot.
            </li>
            <li>Month-to-month, cancel anytime. Annual billing: {pricing.annualFreeMonths} months free.</li>
          </ul>
        </section>

        <section aria-labelledby="founder">
          <h2 id="founder" className={h2}>
            Founder
          </h2>
          <p className={p}>
            <a href={FOUNDER.linkedin} className={a} target="_blank" rel="noopener noreferrer">
              {FOUNDER.name}
            </a>{" "}
            is the founder of RapidNexTech.
          </p>
        </section>

        <section aria-labelledby="company">
          <h2 id="company" className={h2}>
            Company
          </h2>
          <p className={p}>
            RapidNexTech is registered in Pakistan, with a UK office address ({UK_ADDRESS_TEXT}). It serves clients in
            the UAE (including Dubai), Saudi Arabia, Qatar and the wider GCC, and in the US.
          </p>
          <ul className={ul}>
            <li>
              Website:{" "}
              <a href={origin} className={a}>
                {origin.replace(/^https?:\/\//, "")}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${siteConfig.email}`} className={a}>
                {siteConfig.email}
              </a>
            </li>
            <li>
              Try the WhatsApp demo:{" "}
              <a href={DEMO_WA} className={a} target="_blank" rel="noopener noreferrer">
                wa.me/18132142552
              </a>
            </li>
            <li>
              Talk to the team on WhatsApp:{" "}
              <a href={TALK_TO_US_WA} className={a} target="_blank" rel="noopener noreferrer">
                wa.me/923314664279
              </a>
            </li>
            <li>
              LinkedIn:{" "}
              <a href={COMPANY_LINKEDIN} className={a} target="_blank" rel="noopener noreferrer">
                linkedin.com/company/RapidNexTech
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq" className={h2}>
            Frequently asked questions
          </h2>
          <p className={p}>From clinics, about the WhatsApp AI receptionist.</p>
          <dl>
            {faqs.map((f) => (
              <div key={f.question} className="mb-6">
                <dt className="mb-1 font-semibold text-foreground">{f.question}</dt>
                <dd className="leading-relaxed text-foreground/90">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </>
  )
}
