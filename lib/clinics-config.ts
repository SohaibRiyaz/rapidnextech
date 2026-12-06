import { siteConfig } from "@/lib/site-config"
import {
  CALLING_ADDON_PRICE,
  EXTRA_CONVERSATION_AED,
  PLAN_PRICES,
  SETUP_FEE_AED,
  formatAed,
  type ClinicPlanPrice,
} from "@/lib/clinics-pricing"

/**
 * Single source of truth for the clinics homepage ("/", Gulf & Egypt clinics offer).
 * Components only read from here. Blocks tied to a null value are hidden.
 * Prices live in lib/clinics-pricing.ts; WhatsApp links (demo bot, our team) in lib/contact.ts.
 */

/**
 * Phone number for the AI calling demo, e.g. "+971 4 123 4567". Every phone-demo element is hidden while null.
 * There is no UAE number yet, so this stays null.
 */
export const PHONE_DEMO_NUMBER = null as string | null

/** How the "What your team receives" panel of the example calls looks: an email or a WhatsApp message. */
export const SUMMARY_CHANNEL = "email" as "email" | "whatsapp"

/* ------------------------------------------------------------------------------------------------
 * "Talk to it yourself": the browser voice demo (Retell) on the clinics homepage
 *
 * TEMP-DENTAL-AGENT
 * Until a dedicated clinics agent exists, the clinics homepage reuses the DENTAL Retell agent (an English-only
 * dental receptionist called "Maya"). Every temporary value is tagged TEMP-DENTAL-AGENT, here and in
 * components/clinics/demo-section.tsx. Search the code for "TEMP-DENTAL-AGENT" to find them all.
 *
 * To switch to the dedicated clinics agent:
 *   1. CLINIC_RETELL_AGENT_ID      → the clinics agent id ("agent_…"), ideally from a new env var
 *   2. CLINIC_RETELL_AGENT_VERSION → that agent's published version number
 *   3. CLINIC_AGENT_NAME           → the clinics agent's name
 *   4. CLINIC_DEMO_INTRO, CLINIC_DEMO_NOTES → swap in the commented "dedicated agent" versions below
 *      (they bring back "Speaks English and Arabic" and "Example clinic: Lumière Aesthetic Clinic, Dubai")
 *   5. Remove every TEMP-DENTAL-AGENT comment, including this block.
 * The Retell public key, reCAPTCHA key and webhook are shared: keep the clinics agent in the same
 * Retell workspace and point its webhook at the same URL.
 * ---------------------------------------------------------------------------------------------- */

// TEMP-DENTAL-AGENT: the same agent + version as the dental demo (NEXT_PUBLIC_RETELL_AGENT_ID / _VERSION).
export const CLINIC_RETELL_AGENT_ID: string | null = siteConfig.retellDemo.agentId
export const CLINIC_RETELL_AGENT_VERSION: number | null = siteConfig.retellDemo.agentVersion

/**
 * true: the voice demo shows its full UI, but Start only shows CLINIC_DEMO_PLACEHOLDER_MESSAGE
 * (no Retell, no microphone, no network call). false: a real browser call to the agent above.
 */
export const CLINIC_DEMO_PLACEHOLDER = false as boolean
export const CLINIC_DEMO_PLACEHOLDER_MESSAGE =
  "The live voice demo opens soon. Meanwhile, watch the example calls above or try the WhatsApp demo."

// TEMP-DENTAL-AGENT: the dental agent is called Maya. Change to the clinics agent's name.
export const CLINIC_AGENT_NAME = "Maya"

// TEMP-DENTAL-AGENT: describes the dental agent. Swap in the dedicated version below when switching.
export const CLINIC_DEMO_INTRO = "Play the role of a patient calling a dental clinic. No signup."
/** Label above the browser voice demo. */
export const CLINIC_DEMO_LABEL =
  "Demo in English (dental clinic). It speaks Arabic and English, and your version uses your clinic's details."
// Dedicated clinics agent:
// export const CLINIC_DEMO_INTRO = "Play the role of a patient asking about a treatment, a price or an appointment. No signup."

export const CLINIC_DEMO_MIC_NOTE = "Your browser will ask for microphone permission. Use headphones for best results."

// TEMP-DENTAL-AGENT: the first two notes describe the shared dental agent. Swap in the dedicated
// version below when switching.
// (What the first two notes said is now CLINIC_DEMO_LABEL, shown above the demo.)
export const CLINIC_DEMO_NOTES = [CLINIC_DEMO_MIC_NOTE]
// Dedicated clinics agent:
// export const CLINIC_DEMO_NOTES = [
//   "Speaks English and Arabic",
//   "Example clinic: Lumière Aesthetic Clinic, Dubai",
//   CLINIC_DEMO_MIC_NOTE,
// ]

/** Staff can reply from the WhatsApp Business app on their phone. When false, every mention of it is removed. */
export const COEXISTENCE_ENABLED = true as boolean

export const PILOT = "14-day free pilot · no card · no contract"
export const SETUP_WAIVED_NOTE = "Setup fee waived for our first 3 clinics"

export type ClinicPlan = {
  id: "starter" | "growth" | "group"
  name: string
  price: ClinicPlanPrice
  badge?: string
  cta: string
  /** Line shown above the feature list, e.g. "Everything in Starter, plus:". */
  includesPrevious?: string
  features: string[]
  conversations: number
}

export const PLANS: ClinicPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: PLAN_PRICES.starter,
    cta: "Start the free pilot",
    features: [
      "1 WhatsApp number",
      "English + Arabic, text and voice notes",
      "Dashboard with live takeover and hand-back",
      "Books patients straight into your calendar or booking system",
      "Escalation to staff",
    ],
    conversations: 500,
  },
  {
    id: "growth",
    name: "Growth",
    price: PLAN_PRICES.growth,
    badge: "Most popular",
    cta: "Start the free pilot",
    includesPrevious: "Everything in Starter, plus:",
    features: [
      "Separate flows per treatment or department",
      "Appointment reminders (up to 300/month)",
      "Follow-ups for enquiries that went quiet",
      "Monthly fine-tuning",
    ],
    conversations: 1500,
  },
  {
    id: "group",
    name: "Clinic Group",
    price: PLAN_PRICES.group,
    cta: "Talk to us",
    includesPrevious: "Everything in Growth, plus:",
    features: [
      "Up to 3 WhatsApp numbers or branches",
      "Multi-user dashboard",
      "Monthly performance review",
      "Priority changes",
    ],
    conversations: 4000,
  },
]

export const CALLING_ADDON = {
  name: "AI calling add-on",
  ...CALLING_ADDON_PRICE,
  note: "Local number setup included.",
}

export const OVERAGE = {
  terms: [
    `Extra conversations: ${formatAed(EXTRA_CONVERSATION_AED)} each`,
    "WhatsApp's own fees for marketing and follow-up templates are billed at cost",
    `Setup: ${formatAed(SETUP_FEE_AED)} per location (waived for our first 3 clinics)`,
    "Month-to-month, cancel anytime",
  ],
}

export const CONVERSATION_DEFINITION = "A conversation is one patient's chat thread within a day."

export const EGYPT_NOTE = "Egypt clinics can ask for local pricing."

export const LANGUAGES_NOTE = "English and Arabic, fine-tuned with your team during setup."

/** Direct booking (what happens once a clinic is live). */
export const DIRECT_BOOKING = "Books patients straight into your calendar or booking system."

/** How booking works during the free pilot (How it works step 3, pilot box). */
export const PILOT_BOOKING_NOTE =
  "During the free pilot, booking requests go to your team to confirm, so we don't need access to your systems. Direct booking is connected when you go live."

/*
 * Data handling. Plain facts only: no regulations or certifications are named.
 * TODO(confirm before merge): each fact below must be confirmed by the owner.
 */
export const DATA_FACTS = {
  // TODO(confirm before merge): it only uses the clinic's information and the patient's messages.
  uses: "It only uses the information your clinic gives it and your patients' own messages.",
  // TODO(confirm before merge): it doesn't access the clinic's medical records.
  noRecords: "It doesn't access your clinic's medical records.",
  // TODO(confirm before merge): conversation data is deleted on request when a clinic cancels.
  deletion: "If you cancel, your conversation data is deleted on request.",
}

/** One short trust line near pricing (details in the FAQ). */
export const TRUST_LINE = `${DATA_FACTS.uses} ${DATA_FACTS.noRecords}`
