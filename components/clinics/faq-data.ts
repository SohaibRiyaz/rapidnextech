import { COEXISTENCE_ENABLED, CONVERSATION_DEFINITION, DATA_FACTS } from "@/lib/clinics-config"
import { EXTRA_CONVERSATION_AED, SETUP_FEE_AED, formatAed } from "@/lib/clinics-pricing"
import type { FaqItem } from "@/lib/seo"

// Single source for the clinics homepage FAQ: rendered on the page and emitted as FAQPage JSON-LD.
// Every answer comes from the product facts in lib/clinics-config.ts and lib/clinics-pricing.ts. Keep it that way.

export function getClinicsFaqs(): FaqItem[] {
  return [
    {
      question: "Does it work on our existing WhatsApp number?",
      answer: COEXISTENCE_ENABLED
        ? "Yes. It runs on your clinic's existing WhatsApp Business number, so patients message the number they already know. Your staff can keep using the WhatsApp Business app on their phones and reply from there whenever they want."
        : "Yes. It runs on your clinic's existing WhatsApp Business number, so patients message the number they already know.",
    },
    {
      question: "Does it reply in Arabic as well as English?",
      answer:
        "Yes. It understands text and voice notes in English and Arabic, and replies in the patient's language. The Arabic is fine-tuned with your team during setup so it sounds right for your clinic and your patients.",
    },
    {
      question: "Can our staff see the chats and take over?",
      answer: COEXISTENCE_ENABLED
        ? "Yes. Your staff see every chat in one dashboard. They can take over any conversation there, or straight from the WhatsApp Business app on their phone, and hand it back to the AI with one tap."
        : "Yes. Your staff see every chat in one dashboard. They can take over any conversation there and hand it back to the AI with one tap.",
    },
    {
      question: "Can it book straight into our calendar or system?",
      answer:
        "Yes. There are two booking modes, and your front desk stays in control of both. In request mode, the assistant collects the patient's details and your front desk confirms; this is the default during the pilot. With direct booking, the assistant books straight into your Google Calendar or booking system; this is available after the pilot.",
    },
    {
      question: "What happens with medical or urgent questions?",
      answer:
        "They go to your clinic team. The assistant never diagnoses or gives medical advice. It tells the patient that a team member will follow up and passes the conversation on. Urgent messages are escalated to your staff straight away, following the rules you set.",
    },
    {
      question: "What happens if the AI can't answer?",
      answer:
        "It tells the patient a team member will follow up and passes the conversation to your staff.",
    },
    {
      question: "What counts as a conversation?",
      answer: `${CONVERSATION_DEFINITION} Each plan includes a monthly number of conversations; extra conversations are ${formatAed(EXTRA_CONVERSATION_AED)} each.`,
    },
    {
      question: "Who pays WhatsApp's fees?",
      answer:
        "WhatsApp charges its own fees for marketing and follow-up template messages. We bill those at cost, with no mark-up. Replies to patients who message you are covered by your plan.",
    },
    {
      question: "How is patient data handled?",
      answer: `${DATA_FACTS.uses} ${DATA_FACTS.noRecords} ${DATA_FACTS.aiService} ${DATA_FACTS.deletion}`,
    },
    {
      question: "How long does setup take?",
      answer: `We configure it with your treatments, prices, hours and rules, then test and refine it with your team before it goes live. Setup is ${formatAed(SETUP_FEE_AED)} per location, waived for our first 3 clinics, and the 14-day pilot is free.`,
    },
    {
      question: "How do we cancel?",
      answer:
        "Plans are month-to-month with no contract. You can cancel anytime by messaging us on WhatsApp. The 14-day pilot needs no card, so there is nothing to cancel if you decide not to continue.",
    },
  ]
}
