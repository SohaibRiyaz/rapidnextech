"use client"

import Link from "next/link"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { ArrowRight, X } from "lucide-react"
import { trackEvent } from "@/lib/analytics"

/**
 * Cross-offer strip, shown by visitor country:
 *   variant "gulf" (on /hvac): Gulf or Egypt visitors → the clinics homepage "/".
 *   variant "us"   (on "/"):   US visitors → /hvac.
 *
 * The pages stay static: middleware.ts sets the `rnt_geo` cookie (a 2-letter country code) on "/" and
 * /hvac for AE, QA, SA, KW, BH, OM, EG and US, using Vercel's geo header. The strip is in the HTML for
 * everyone but hidden; an inline script right after it shows it before the first paint when the cookie
 * holds one of the variant's countries and the visitor hasn't dismissed it, so nothing moves once the
 * page is visible.
 */

const COOKIE = "rnt_geo"

const VARIANTS = {
  gulf: {
    id: "geo-banner",
    countries: ["AE", "QA", "SA", "KW", "BH", "OM", "EG"],
    dismissKey: "rnt_geo_banner_dismissed",
    href: "/?utm_source=geo_banner",
    label: "Clinics in the Gulf and Egypt",
    text: "In the Gulf or Egypt? See our WhatsApp + AI calling for clinics",
  },
  us: {
    id: "geo-banner-us",
    countries: ["US"],
    dismissKey: "rnt_geo_banner_us_dismissed",
    href: "/hvac?utm_source=geo_banner",
    label: "US HVAC companies",
    text: "Running a US HVAC company? See our AI phone receptionist",
  },
} as const

type Variant = keyof typeof VARIANTS

/** Inline pre-paint check (mirrors readCountry below). Returns the country code or "". */
function inlineScript(variant: Variant) {
  const v = VARIANTS[variant]
  const list = JSON.stringify(v.countries)
  const decide = `function(){try{var m=document.cookie.match(/(?:^|; )${COOKIE}=([A-Z]{2})(?:;|$)/);if(!m||${list}.indexOf(m[1])<0)return"";try{if(localStorage.getItem("${v.dismissKey}"))return""}catch(e){}return m[1]}catch(e){return""}}`
  return `(function(){var c=(${decide})();if(!c)return;var el=document.getElementById("${v.id}");if(el){el.setAttribute("data-show","1");el.setAttribute("data-country",c)}})()`
}

/** Same logic as the inline script, for client-side navigation. */
function readCountry(variant: Variant) {
  const v = VARIANTS[variant]
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([A-Z]{2})(?:;|$)`))
    if (!m || !(v.countries as readonly string[]).includes(m[1])) return ""
    try {
      if (localStorage.getItem(v.dismissKey)) return ""
    } catch {
      /* storage blocked: still show */
    }
    return m[1]
  } catch {
    return ""
  }
}

// Runs before paint on client-side navigation (where React doesn't execute inline scripts).
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

export function GeoBanner({ variant }: { variant: Variant }) {
  const v = VARIANTS[variant]
  const ref = useRef<HTMLDivElement>(null)
  const [dismissed, setDismissed] = useState(false)

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el || el.dataset.show === "1") return
    const country = readCountry(variant)
    if (country) {
      el.dataset.show = "1"
      el.dataset.country = country
    }
  }, [variant])

  useEffect(() => {
    const el = ref.current
    if (el?.dataset.show === "1") trackEvent("geo_banner_view", { country: el.dataset.country, variant })
  }, [variant])

  if (dismissed) return null

  function dismiss() {
    try {
      localStorage.setItem(v.dismissKey, "1")
    } catch {
      /* storage blocked: hide for this visit only */
    }
    setDismissed(true)
  }

  return (
    <>
      <div
        ref={ref}
        id={v.id}
        data-show="0"
        suppressHydrationWarning
        role="region"
        aria-label={v.label}
        // In flow under the fixed header (h-20). The negative bottom margin keeps the hero's own
        // spacing below the strip unchanged.
        className="relative z-20 mt-20 -mb-20 hidden border-b border-primary/20 bg-primary text-primary-foreground data-[show='1']:block"
      >
        <div className="container mx-auto flex items-center gap-2 px-4 sm:px-6">
          <Link
            href={v.href}
            onClick={() => trackEvent("geo_banner_click", { country: ref.current?.dataset.country, variant })}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-1.5 py-2 text-center text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground rounded sm:text-base"
          >
            <span>
              {v.text}{" "}
              <ArrowRight className="inline h-4 w-4 align-[-2px]" aria-hidden="true" />
            </span>
          </Link>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: inlineScript(variant) }} />
    </>
  )
}
