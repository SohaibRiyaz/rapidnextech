import { MessageCircle } from "lucide-react"
import { DemoLauncher } from "@/components/dental/demo-launcher"
import { SectionHeading } from "@/components/dental/section-heading"
import { card, primaryCta, sectionAnchor, sectionY } from "@/components/dental/styles"
import {
  CLINIC_AGENT_NAME,
  CLINIC_DEMO_INTRO,
  CLINIC_DEMO_LABEL,
  CLINIC_DEMO_NOTES,
  CLINIC_DEMO_PLACEHOLDER,
  CLINIC_DEMO_PLACEHOLDER_MESSAGE,
  CLINIC_RETELL_AGENT_ID,
  CLINIC_RETELL_AGENT_VERSION,
} from "@/lib/clinics-config"
import { DEMO_WA, TALK_TO_US_WA } from "@/lib/contact"
import { ClinicsShowcase } from "./showcase"
import { TrackedLink } from "./tracked-link"

/**
 * Live demo section of the clinics homepage, in this order:
 *   A) Try it on WhatsApp: the demo bot (DEMO_WA). The 90-second video is in the hero.
 *   B) "Watch a real call": example calls (components/demo/call-showcase, scenarios in ./showcase-scenarios)
 *   C) "Talk to it yourself": the shared Retell browser demo (components/dental/demo-launcher)
 * The phone demo is not shown (PHONE_DEMO_NUMBER is null).
 */
export function ClinicsDemoSection() {
  return (
    <section id="demo" aria-labelledby="demo-title" className={`${sectionY} ${sectionAnchor}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          id="demo-title"
          eyebrow="Live demo"
          title="Try it on WhatsApp, then hear it on a call"
          intro="Message the demo on WhatsApp, watch an example call from start to finish, then talk to it yourself."
        />

        {/* A) WhatsApp demo */}
        <div
          id="whatsapp-demo"
          className={`${card} mx-auto mb-16 flex max-w-3xl scroll-mt-24 flex-col items-center gap-5 p-6 text-center md:flex-row md:p-8 md:text-left`}
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h3 className="text-2xl font-bold tracking-tight text-foreground">Try it on WhatsApp</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Message the demo clinic like a patient would: ask about a treatment, a price or an appointment, in English
              or Arabic, by text or voice note.
            </p>
          </div>
          <TrackedLink
            href={DEMO_WA}
            event="clinics_whatsapp_demo_click"
            params={{ location: "demo" }}
            className={`${primaryCta} w-full shrink-0 md:w-auto`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Try the demo on WhatsApp
          </TrackedLink>
        </div>

        {/* B) Watch a real call */}
        {/* Landing spot for links to the example calls (just under the fixed header). */}
        <h3 id="watch-call" className="mb-6 scroll-mt-24 text-center text-2xl font-bold tracking-tight text-foreground focus:outline-none">
          Watch a real call
        </h3>
        <ClinicsShowcase />

        {/* C) Talk to it yourself */}
        {/* Landing spot for "Try the AI calling demo" on the Two products card. */}
        <div id="voice-demo" className="mx-auto mt-16 max-w-3xl scroll-mt-24 focus:outline-none">
          <h3 className="text-center text-2xl font-bold tracking-tight text-foreground">Talk to it yourself</h3>
          <p className="mx-auto mb-4 mt-1 max-w-2xl text-center text-sm text-muted-foreground">{CLINIC_DEMO_LABEL}</p>
          <DemoLauncher
            location="clinics-demo"
            clickEvent="clinics_voice_demo_click"
            // TEMP-DENTAL-AGENT: these all come from lib/clinics-config.ts and currently point at the
            // dental agent. Switch the values there; nothing here needs to change.
            agentId={CLINIC_RETELL_AGENT_ID}
            agentVersion={CLINIC_RETELL_AGENT_VERSION}
            agentName={CLINIC_AGENT_NAME}
            intro={CLINIC_DEMO_INTRO}
            notes={CLINIC_DEMO_NOTES}
            ended={{
              text: "That's how your patients would be greeted, day or night. We set your clinic's version up with your own treatments and prices.",
              ctaLabel: "Talk to us on WhatsApp",
              ctaHref: TALK_TO_US_WA,
              external: true,
            }}
            placeholder={
              CLINIC_DEMO_PLACEHOLDER
                ? { message: CLINIC_DEMO_PLACEHOLDER_MESSAGE, ctaLabel: "Try the demo on WhatsApp", ctaHref: DEMO_WA }
                : null
            }
          />
        </div>
      </div>
    </section>
  )
}
