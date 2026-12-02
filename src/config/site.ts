/**
 * ⚠️ TO'LDIRISH SHART — bu yerdagi qiymatlar PLACEHOLDER.
 *
 * Saytda telefon, manzil, Telegram va ijtimoiy tarmoq havolalari
 * umuman yo'q edi. Ular shu fayldan butun saytga tarqaladi, shuning
 * uchun faqat shu faylni tahrirlash kifoya.
 *
 * Har bir "XXX" ni haqiqiy ma'lumot bilan almashtiring.
 */
export const site = {
  name: "Delhi Shop",
  tagline: "Hindistondan asl mahsulotlar",
  description:
    "Hindiston kiyimlari, kosmetika, ayurveda, choy va xushbo'y tutatqilar. O'zbekiston bo'ylab yetkazib berish.",

  /** Saytning yakuniy domeni (canonical va sitemap uchun) */
  url: "https://taj-trail-market.lovable.app",

  contacts: {
    // ⚠️ ALMASHTIRING
    phone: "+998 XX XXX XX XX",
    phoneHref: "tel:+998XXXXXXXXX",
    phoneSecondary: "",
    email: "info@example.com",
    // ⚠️ ALMASHTIRING — do'konning haqiqiy manzili
    address: "Toshkent sh., (ko'cha va uy raqamini kiriting)",
    addressShort: "Toshkent",
    workHours: "Har kuni 09:00 – 21:00",
  },

  social: {
    // ⚠️ ALMASHTIRING yoki bo'sh qoldiring — bo'sh bo'lsa ko'rsatilmaydi
    telegram: "https://t.me/example",
    telegramLabel: "@example",
    instagram: "https://instagram.com/example",
    instagramLabel: "@example",
    whatsapp: "", // masalan: "https://wa.me/998XXXXXXXXX"
  },

  /** Yetkazib berish shartlari — Yetkazib berish sahifasida ko'rsatiladi */
  delivery: {
    freeFrom: 500_000, // so'm — shu summadan yuqori buyurtma bepul
    tashkentPrice: 25_000,
    tashkentTime: "1–2 kun",
    regionsPrice: 40_000,
    regionsTime: "2–5 kun",
    returnDays: 14,
  },
} as const;

/** Narxni o'zbekcha formatda ko'rsatish: 1 290 000 so'm */
export function formatPrice(value: number): string {
  return `${value.toLocaleString("uz-UZ").replace(/,/g, " ")} so'm`;
}
