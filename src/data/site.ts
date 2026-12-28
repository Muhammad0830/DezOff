export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  priceSom: number;
  unit: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
}

export function formatSom(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`;
}

export const siteConfig = {
  name: "DezOff",
  tagline: "Toshkentda dezinfeksiya xizmati",
  siteUrl: "https://dezoff.uz",
  phoneDisplay: "+998 77 081 86 86",
  phoneE164: "+998770818686",
  phoneDigits: "998770818686",
  telHref: "tel:+998770818686",
  telegramHref: "https://t.me/+998770818686",
  serviceArea: "Toshkent shahri",
  workingHours: "Har kuni, 24/7",
  openingHoursSchema: "Mo-Su 00:00-23:59",
  ogImage: "/og-image.jpg",
  heroImage: "/images/hero-technician.jpg",
  navLinks: [
    { name: "Xizmatlar", href: "/#services" },
    { name: "Narxlar", href: "/#pricing" },
    { name: "Savollar", href: "/#faq" },
    { name: "Aloqa", href: "/#contact" },
  ],
  pricingNote:
    "Yakuniy narx xona maydoni va sarflanadigan vosita miqdoriga bog'liq. Mutaxassis kelib baholashi bepul.",
  pricingPlans: [
    {
      id: "standard",
      name: "Oddiy vosita",
      description: "Yerto'la, ombor va tashqi hovlilar uchun klassik hidli tarkib",
      priceSom: 150000,
      unit: "/ litr",
      highlighted: false,
      features: [
        "Zararkunandalarga qarshi asosiy eritma",
        "Ishlovdan so'ng 2–3 soat shamollatish talab etiladi",
        "Texnik xonalar, hovli va omborlar uchun qulay",
      ],
    },
    {
      id: "odorless",
      name: "Hidsiz vosita",
      description: "Xonadonlar, bolalar xonasi va ofislar uchun eng ko'p tanlanadigan yechim",
      priceSom: 220000,
      unit: "/ litr",
      badge: "Mashhur",
      highlighted: true,
      features: [
        "O'tkir hidsiz va devorlarda dog' qoldirmaydi",
        "Qisqa shamollatishdan so'ng xonaga kirish mumkin",
        "Oilalar va ofis jamoalari uchun qulay tarkib",
      ],
    },
    {
      id: "premium",
      name: "Premium hidsiz",
      description: "Qandala va chidamli zararkunandalar uchun kuchliroq ta'sirli hidsiz vosita",
      priceSom: 300000,
      unit: "/ litr",
      highlighted: false,
      features: [
        "To'liq hidsiz va kuchaytirilgan ta'sirli tarkib",
        "Yuzalarda uzoqroq saqlanuvchi himoya ta'siri",
        "Murakkab holatlar, kafe va ofislar uchun tavsiya etiladi",
      ],
    },
  ] satisfies PricingPlan[],
} as const;
