/**
 * Birthday page for Sohail Riaz at /birthday/sohail-riaz, theme "rishta-aunty".
 * Separate from the incoming-call theme (content/birthdays/types.ts, Hammad): its own type lives here,
 * and it is rendered by components/birthday/rishta/experience.tsx. All copy (Roman Urdu) lives in this file.
 */

export type RishtaImage = {
  src: string
  alt: string
  width: number
  height: number
  objectPosition?: string
  caption?: string
}

export type RishtaPoster = RishtaImage & {
  title: string
  /** Full-quality PNG for the Download button (WhatsApp status). */
  download: string
  downloadName: string
}

export type RishtaCard = { emoji: string; name: string; bio: [string, string] }

export type RishtaBirthday = {
  theme: "rishta-aunty"
  slug: string
  displayName: string
  /** Never render a number: the cake uses "?" candles. */
  showAge: false
  /** ISO timestamp with offset. Before this the page shows a countdown (unless ?preview=1). */
  unlockAt: string
  fromName: string
  share: { title: string; description: string; ogHeadline: string; whatsappText: string }
  copy: {
    gate: { title: string; note: string }
    call: {
      caller: string
      subtitle: string
      hint: string
      decline1: string
      decline2: string
      declineMore: string[]
    }
    reveal: { line1: string; ticker: string[] }
    rishtaList: { eyebrow: string; title: string; items: string[]; more: string }
    cake: { title: string; prompt: string; candles: string[]; auntyBubble: string; done: string }
    swipe: {
      eyebrow: string
      title: string
      hint: string
      cards: RishtaCard[]
      leftReactions: string[]
      refillNote: string
      emptyNote: string
      restart: string
      rightMatch: string
    }
    excuses: { eyebrow: string; title: string; button: string; pairs: { excuse: string; comeback: string }[] }
    notice: { eyebrow: string; title: string; stamp: string }
    biodata: { eyebrow: string; title: string; fields: { label: string; value: string }[]; edit: string; locked: string }
    agreement: {
      eyebrow: string
      title: string
      text: string
      signHint: string
      clear: string
      sign: string
      approved: string
      share: string
      final: string
    }
    gallery: { eyebrow: string; title: string; download: string }
    polaroidsTitle: string
  }
  media: {
    auntyAvatar: RishtaImage
    hero: RishtaImage | null
    posters: [RishtaPoster, RishtaPoster, RishtaPoster]
    /** Shown as polaroids by the agreement. Empty array = section skipped. */
    polaroids: RishtaImage[]
  }
}

const base = "/birthday/sohail-riaz"
const poster = { width: 1376, height: 1824 }

export const sohailRiaz: RishtaBirthday = {
  theme: "rishta-aunty",
  slug: "sohail-riaz",
  displayName: "Sohail Riaz",
  showAge: false,
  unlockAt: "2026-12-14T00:00:00+05:00",
  fromName: "Sohaib & family",
  share: {
    title: "Happy Birthday, Sohail 🎉",
    description: "Rishta Aunty is calling… pick up 📞",
    ogHeadline: "Happy Birthday Sohail Riaz 🎂",
    whatsappText: "Sohail ne agreement sign kar diya! 😂🎉 Dekho:",
  },
  copy: {
    gate: { title: "Rishta Season shuru hone mein…", note: "Phone paas rakho. Aunty call karne wali hain. 📞" },
    call: {
      caller: "Rishta Aunty, Lahore",
      subtitle: "Rishta line · calling…",
      hint: "🔊 Sound on? Tap anywhere to hear it ring.",
      decline1: "Aunty NO nahi sunti 😤",
      decline2: "Phir se? 😠",
      declineMore: ["Bhaag ke kahan jaoge? 😏", "Accept karo beta 📞", "Aunty ka phone hai, utha lo 😤"],
    },
    reveal: {
      line1: "HAPPY BIRTHDAY",
      ticker: ["Kunwara since forever", "Rishta season", "Ab to shadi kar lo"],
    },
    rishtaList: {
      eyebrow: "Scene 1",
      title: "Rishta List",
      items: [
        "Doctor Beti – Cooks Biryani ✓",
        "Engineer Ghar – Govt Job ✓",
        "MBA Girl – Loves Chai ✓",
        "Neighbour's Bhatiji – Naik & Pyari ✓",
      ],
      more: "…50+ MORE! Ab Bas Karo!!",
    },
    cake: {
      title: "Make a wish…",
      prompt: "Make a wish… then blow 🎤",
      candles: ["?", "?", "?"],
      auntyBubble: "Wish mein dulhan maangi na? 😏",
      done: "Wish locked in",
    },
    swipe: {
      eyebrow: "Scene 2",
      title: "Rishta Swipe",
      hint: "Swipe karo: ❌ left, 💚 right",
      cards: [
        { emoji: "👩‍⚕️", name: "Doctor Beti", bio: ["MBBS, house job complete.", "Biryani bhi banati hai, BP bhi check karti hai."] },
        { emoji: "👷‍♀️", name: "Engineer Beti", bio: ["Pul bhi banati hai, ghar bhi.", "Tumhari excuses ka design flaw bhi nikaal degi."] },
        { emoji: "🇨🇦", name: "Canada Wali", bio: ["PR already hai, visa ka masla khatam.", "Barf mein bhi chai banati hai."] },
        { emoji: "🌸", name: "Neighbour's Bhatiji", bio: ["Naik & pyari, ghar ke saamne.", "Aunty ki personal guarantee ke saath."] },
        { emoji: "📊", name: "MBA Girl", bio: ["Finance mein MBA, chai ki shaukeen.", "Tumhare budget ka bhi plan bana degi."] },
      ],
      leftReactions: [
        "Hain?!",
        "Ye bhi nahi?!",
        "Beta tumhe chahiye kya?!",
        "Main thak gayi hoon 😩",
        "Koi baat nahi, 50 aur hain queue mein 📋",
      ],
      refillNote: "Queue se naye rishtay aa gaye 📋",
      emptyNote: "Saare rishtay reject?! Aunty ab Ammi se baat karengi 😤",
      restart: "Phir se dekho 🔁",
      rightMatch: "MUBARAK! Date fix 💍",
    },
    excuses: {
      eyebrow: "Scene 3",
      title: "Shadi kyun nahi?",
      button: "Excuse nikalo 🎰",
      pairs: [
        { excuse: "Abhi career pe focus hai", comeback: "Career ke saath biwi bhi focus kar lo" },
        { excuse: "Pehle settle ho jaun", comeback: "Settle shadi ke baad hi hote hain beta" },
        { excuse: "Larki nahi mili", comeback: "50+ ki list hai mere paas 📋" },
        { excuse: "Abhi umar hi kya hai", comeback: "Birthday cake pe '?' candles kyun hain phir?" },
        { excuse: "Pehle Canada jaana hai", comeback: "Canada wali bhi list mein hai 🇨🇦" },
        { excuse: "Shadi ek responsibility hai", comeback: "Tum birthday ki responsibility to le lete ho" },
      ],
    },
    notice: { eyebrow: "Scene 4", title: "Aakhri Warning Notice", stamp: "FINAL NOTICE – NO EXTENSION" },
    biodata: {
      eyebrow: "Scene 5",
      title: "Rishta Biodata",
      fields: [
        { label: "Naam", value: "Sohail Riaz" },
        { label: "Umar", value: "30+ (Puchna Mana Hai)" },
        { label: "Status", value: "Kunwara – Shadi Se Bhaagta Hua" },
        { label: "Demand", value: "Bas Larki Achi Ho" },
        { label: "Hobby", value: "Shadi Se Inkaar Karna" },
        { label: "Kaam", value: "Birthday Manana, Shadi Nahi Karna" },
      ],
      edit: "Edit ✏️",
      locked: "🔒 Locked by Ammi",
    },
    agreement: {
      eyebrow: "Finale",
      title: "Shadi Agreement",
      text: "Main, Sohail Riaz, apni salgirah ke mauqe par shadi ke baare mein SOCHNE ka wada karta hoon. 🤝",
      signHint: "Yahan sign karo ✍️",
      clear: "Clear",
      sign: "Sign ✍️",
      approved: "APPROVED ✅ – Rishta Aunty Association, Lahore",
      share: "Share with the family",
      final: "Happy Birthday Sohail Bhai ❤️ – from Sohaib & family",
    },
    gallery: { eyebrow: "Posters", title: "WhatsApp status ke liye", download: "Download" },
    polaroidsTitle: "Dulha material? 😏",
  },
  media: {
    auntyAvatar: {
      src: `${base}/aunty-avatar.webp`,
      alt: "Illustrated Rishta Aunty with glasses and a pink dupatta",
      width: 320,
      height: 320,
    },
    hero: {
      src: `${base}/hero.webp`,
      alt: "Sohail in a navy suit and red tie",
      width: 900,
      height: 900,
      objectPosition: "50% 30%",
    },
    posters: [
      {
        ...poster,
        src: `${base}/poster-1.webp`,
        alt: "Poster: Happy Birthday Sohail Riaz, 14th December. Rishta Aunty holds a rishta list: Ab to shadi kar lo!",
        title: "Rishta List",
        download: `${base}/poster-1-rishta-list.png`,
        downloadName: "sohail-riaz-rishta-list.png",
      },
      {
        ...poster,
        src: `${base}/poster-2.webp`,
        alt: "Poster: Aakhri Warning Notice from the Rishta Aunty Association, Lahore. Happy Birthday, ab bachna mushkil hai!",
        title: "Aakhri Warning Notice",
        download: `${base}/poster-2-aakhri-warning-notice.png`,
        downloadName: "sohail-riaz-aakhri-warning-notice.png",
      },
      {
        ...poster,
        src: `${base}/poster-3.webp`,
        alt: "Poster: Rishta Biodata Official for Sohail Riaz. Happy Birthday 14th December, ab to shadi kar lo!",
        title: "Rishta Biodata",
        download: `${base}/poster-3-rishta-biodata.png`,
        downloadName: "sohail-riaz-rishta-biodata.png",
      },
    ],
    polaroids: [
      { src: `${base}/photo-1.webp`, alt: "Sohail looking to the side, black and white", width: 720, height: 720, caption: "Rishta ka soch raha hai 🤔" },
      { src: `${base}/photo-2.webp`, alt: "Sohail in sunglasses by a river", width: 899, height: 900, caption: "Sunglasses on, rishtay off 😎" },
      { src: `${base}/photo-3.webp`, alt: "Sohail in a black shalwar kameez and grey scarf on campus", width: 542, height: 900, objectPosition: "50% 25%", caption: "Campus ka hero 🧣" },
      { src: `${base}/photo-4.webp`, alt: "Sohail taking a selfie in sunglasses", width: 480, height: 640, objectPosition: "50% 30%", caption: "Selfie > shaadi photo 🤳" },
    ],
  },
}
