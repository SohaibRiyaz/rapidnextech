"use client"

import { useEffect, useState } from "react"
import { MessageCircle } from "lucide-react"
import { PilotForm, type PilotVertical } from "@/components/dental/pilot-form"
import { primaryCta, secondaryCta } from "@/components/dental/styles"
import { trackEvent } from "@/lib/analytics"
import { DEMO_WA, TALK_TO_US_WA } from "@/lib/contact"
import { cn } from "@/lib/utils"

type Choice = "clinic" | PilotVertical

const OPTIONS: { value: Choice; label: string }[] = [
  { value: "clinic", label: "Clinic (Gulf & Egypt)" },
  { value: "hvac", label: "HVAC company" },
  { value: "dental", label: "Dental practice" },
  { value: "windows", label: "Window & door company" },
]

/** Clinics talk to us on WhatsApp (no form): our team, or the demo bot. */
function ClinicWhatsApp() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-xl sm:p-6 md:p-8">
      <h3 className="text-xl font-semibold">Start your 14-day free pilot on WhatsApp</h3>
      <p className="mt-2 text-muted-foreground">
        Clinics in the UAE, Saudi Arabia, Qatar and Egypt: message our team on WhatsApp and we&apos;ll set the pilot up
        with your clinic&apos;s details. No card, no contract.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={TALK_TO_US_WA}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("clinics_contact_click", { location: "contact" })}
          className={primaryCta}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Talk to us on WhatsApp
        </a>
        <a
          href={DEMO_WA}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("clinics_whatsapp_demo_click", { location: "contact" })}
          className={secondaryCta}
        >
          Try the demo on WhatsApp
        </a>
      </div>
    </div>
  )
}

/**
 * /contact: the visitor picks their business. Clinics (the main offer) come first and are selected by
 * default: they talk to us on WhatsApp. HVAC, dental and window & door companies get their pilot form.
 * Links can preselect with ?vertical=clinic, ?vertical=hvac, ?vertical=dental or ?vertical=windows (the
 * windows demo page links here). The HVAC and dental forms and emails are the ones used on /hvac and /dental.
 */
export function ContactPilotForm() {
  const [vertical, setVertical] = useState<Choice>("clinic")

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("vertical")
      if (q === "clinic" || q === "dental" || q === "hvac" || q === "windows") setVertical(q)
    } catch {
      /* ignore */
    }
  }, [])

  return (
    <div>
      <fieldset className="mb-4">
        <legend className="mb-2 text-sm font-semibold text-foreground">Your business</legend>
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-border bg-muted/40 p-1.5 sm:grid-cols-4">
          {OPTIONS.map((o) => (
            <label key={o.value} className="relative">
              <input
                type="radio"
                name="contact-vertical"
                value={o.value}
                checked={vertical === o.value}
                onChange={() => setVertical(o.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "flex h-full min-h-[48px] cursor-pointer items-center justify-center rounded-xl px-2 py-1.5 text-center text-sm leading-tight font-semibold transition-colors",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
                  vertical === o.value ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground hover:bg-background",
                )}
              >
                {o.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {/* key: a fresh form per vertical, so fields and errors never mix. */}
      {vertical === "clinic" ? <ClinicWhatsApp /> : <PilotForm key={vertical} location="contact" vertical={vertical} />}
    </div>
  )
}
