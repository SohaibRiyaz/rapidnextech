/**
 * WhatsApp links for the clinics pages (homepage, header, footer).
 *
 * DEMO_WA: the demo bot (the AI receptionist itself replies). Every "Try the demo" button.
 * talkToUsWa(): a chat with our team. Every "Talk to us" / "Start pilot" / "Start on WhatsApp" button.
 */

/** Demo bot number (+1 813 214 2552), with its first message already typed. */
export const DEMO_WA = "https://wa.me/18132142552?text=Hi!%20I'd%20like%20to%20try%20your%20AI%20receptionist%20demo."

/** Our team's WhatsApp number (+92 331 4664279), digits only for wa.me. */
const TEAM_WA_NUMBER = "923314664279"
/** The same number, formatted for display (/llm-info). */
export const TEAM_WA_DISPLAY = "+92 331 4664279"

/**
 * Chat with our team. Without a plan: a general pilot enquiry. With a plan name (pricing buttons),
 * the message says which plan they clicked.
 */
export function talkToUsWa(plan?: string) {
  const text = plan
    ? `Hi, I run a clinic and I'm interested in the ${plan} plan. Can we start the free pilot?`
    : "Hi, I run a clinic and I'd like to know more about the free pilot"
  return `https://wa.me/${TEAM_WA_NUMBER}?text=${encodeURIComponent(text)}`
}

/** The general "Talk to us" link (no plan). */
export const TALK_TO_US_WA = talkToUsWa()

/** Blog article buttons: the demo clinic, and a demo request to Sohaib (+971 52 203 5130). */
export const BLOG_DEMO_WA = "https://wa.me/18132142552"
export const BLOG_REQUEST_DEMO_WA =
  "https://wa.me/971522035130?text=Hi%20Sohaib%2C%20I%27d%20like%20a%20demo%20of%20the%20WhatsApp%20assistant%20for%20my%20clinic"
