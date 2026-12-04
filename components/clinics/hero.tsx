import { ArrowDown, Check, MessageCircle } from "lucide-react"
import { DemoVideo } from "@/components/DemoVideo"
import { MeshGradient } from "@/components/mesh-gradient"
import { primaryCta, secondaryCta, textLink } from "@/components/dental/styles"
import { PILOT, SETUP_WAIVED_NOTE, WHATSAPP_CONTACT_URL } from "@/lib/clinics-config"
import { ScrollLink } from "./scroll-link"
import { TrackedLink } from "./tracked-link"

export function ClinicsHero() {
  return (
    <section aria-labelledby="clinics-title" className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20 short:pt-24 short:pb-10">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <MeshGradient />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.06]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="motion-safe:animate-fade-in-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary short:mb-3">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              For clinics in the UAE, Qatar, Saudi Arabia &amp; Egypt
            </p>

            <h1
              id="clinics-title"
              // Below 400px the web font needs 4 lines but the fallback font only 3: reserve 4 lines so the page
              // doesn't jump when the font loads.
              className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground [@media(max-width:399px)]:min-h-[4.4em] sm:text-5xl lg:text-[clamp(2.25rem,min(calc(10vh-1.25rem),3.6vw),3.75rem)]"
            >
              Never lose a patient enquiry on{" "}
              <span className="bg-clip-text text-transparent theme-gradient-text">WhatsApp or the phone</span> again
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl short:mt-3">
              AI receptionist for clinics in the Gulf and Egypt: replies on WhatsApp, voice notes included, and answers
              calls 24/7 in English and Arabic.
            </p>

            {/* In-page first (cold LinkedIn traffic): see it work, see the price, then WhatsApp. */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap short:mt-4">
              <ScrollLink targetId="watch-call" event="clinics_hero_demo_click" className={primaryCta}>
                Watch it handle a call
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </ScrollLink>
              <ScrollLink targetId="pricing" event="clinics_hero_pricing_click" className={secondaryCta}>
                See pricing
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </ScrollLink>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer to chat?{" "}
              <TrackedLink
                href={WHATSAPP_CONTACT_URL}
                event="clinics_contact_click"
                params={{ location: "hero" }}
                className={`${textLink} min-h-[48px]`}
              >
                Message us on WhatsApp
              </TrackedLink>
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-foreground/80 short:mt-2" aria-label="Pilot terms">
              {[...PILOT.split(" · "), SETUP_WAIVED_NOTE].map((chip) => (
                <li key={chip} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {chip}
                </li>
              ))}
            </ul>
          </div>

          {/* Lg: as tall as the viewport allows (4:5), never wider than 420px. */}
          <DemoVideo
            src="/videos/RapidNexTech_WhatsApp_Demo.mp4"
            poster="/videos/whatsapp-demo-poster.jpg"
            ariaLabel="90-second demo of the WhatsApp assistant replying to a patient at a demo clinic"
            playLabel="Play the 90-second WhatsApp demo video"
            caption="90-second demo: what a patient sees on WhatsApp. Lumière is a demo clinic."
            className="lg:max-w-[min(420px,calc((100vh-13rem)*0.8))]"
            glow
          />
        </div>
      </div>
    </section>
  )
}
