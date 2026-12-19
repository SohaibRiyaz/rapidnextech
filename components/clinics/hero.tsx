import { ArrowRight, Check, MessageCircle, Play } from "lucide-react"
import { DemoVideo } from "@/components/DemoVideo"
import { MeshGradient } from "@/components/mesh-gradient"
import { primaryCta, secondaryCta, textLink } from "@/components/dental/styles"
import { DEMO_WA, TALK_TO_US_WA } from "@/lib/contact"
import { cn } from "@/lib/utils"
import { ScrollLink } from "./scroll-link"
import { TrackedLink } from "./tracked-link"
import { WatchDemoButton } from "./watch-demo-button"

const VIDEO_ID = "whatsapp-demo-video"
const BADGES = ["14-day free pilot", "No card", "No contract", "Setup waived for first 3 clinics"]

/** Solid WhatsApp-style green. green-700 keeps white text readable (WhatsApp's own green is too light for it). */
const greenCta = cn(primaryCta, "bg-green-700 text-white shadow-green-700/25 hover:bg-green-800 hover:shadow-green-700/30")

/**
 * Homepage hero. Phones: one column (text, buttons, links, video, badges). Desktop (lg): text, buttons,
 * links and badges on the left, the demo video on the right. Grid areas keep one DOM order for both.
 */
export function ClinicsHero() {
  return (
    <section aria-labelledby="clinics-title" className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20 short:pt-24 short:pb-10">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <MeshGradient />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.06]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid [grid-template-areas:'text'_'video'_'badges'] lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-10 lg:[grid-template-areas:'._video'_'text_video'_'badges_video'_'._video']">
          <div className="motion-safe:animate-fade-in-up [grid-area:text]">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary short:mb-3">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              WhatsApp AI receptionist for clinics in Dubai, the UAE, Saudi Arabia, Qatar &amp; Egypt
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
              Replies to patients on WhatsApp (including voice notes) and answers your calls in Arabic and English, 24/7.
              Bookings start in seconds, and your front desk stays in control.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap short:mt-4">
              <TrackedLink href={DEMO_WA} event="clinics_whatsapp_demo_click" params={{ location: "hero" }} className={greenCta}>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Try the demo on WhatsApp
              </TrackedLink>
              <WatchDemoButton videoId={VIDEO_ID} className={secondaryCta}>
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Watch the 90-second demo
              </WatchDemoButton>
            </div>

            <p className="mt-2 flex flex-wrap gap-x-6 text-sm">
              <ScrollLink targetId="pricing" event="clinics_hero_pricing_click" className={textLink}>
                See pricing <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ScrollLink>
              <TrackedLink href={TALK_TO_US_WA} event="clinics_contact_click" params={{ location: "hero" }} className={textLink}>
                Questions? Talk to us on WhatsApp <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </p>
          </div>

          <div className="mt-10 [grid-area:video] lg:mt-0 lg:self-center">
            {/* Lg: as tall as the viewport allows (4:5), never wider than 420px. */}
            <DemoVideo
              id={VIDEO_ID}
              src="/videos/RapidNexTech_WhatsApp_Demo.mp4"
              poster="/videos/whatsapp-demo-poster.jpg"
              ariaLabel="90-second demo of the WhatsApp assistant replying to a patient at a demo clinic"
              playLabel="Play the 90-second WhatsApp demo video"
              caption="90-second demo: what a patient sees on WhatsApp. Lumière is a demo clinic."
              className="lg:max-w-[min(420px,calc((100vh-13rem)*0.8))]"
              glow
            />
          </div>

          <ul
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-foreground/80 [grid-area:badges] lg:mt-5 short:mt-2"
            aria-label="Pilot terms"
          >
            {BADGES.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
