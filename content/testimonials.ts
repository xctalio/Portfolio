export interface TestimonialItem {
  id: string;
  name: string;
  role: {
    id: string;
    en: string;
  };
  company: string;
  initials: string;
  quote: {
    id: string;
    en: string;
  };
  projectTag: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "1",
    name: "Rian Hendrawan",
    role: {
      id: "Product Lead",
      en: "Product Lead",
    },
    company: "Archipelago Tech",
    initials: "RH",
    projectTag: "SaaS Platform Rebuild",
    quote: {
      id: "Sangat jarang menemukan engineer yang punya kepekaan visual sekuat kemampuan arsitektur kodenya. Refactor frontend kami selesai 2 minggu lebih cepat dan skor Core Web Vitals kami melonjak ke 99.",
      en: "Rare to find an engineer who balances deep aesthetic intuition with rock-solid code architecture. Our web app was delivered two weeks ahead of schedule with 99+ Core Web Vitals across the board.",
    },
  },
  {
    id: "2",
    name: "Elena Vance",
    role: {
      id: "Engineering Manager",
      en: "Engineering Manager",
    },
    company: "Vantage Systems",
    initials: "EV",
    projectTag: "Design System & Frontend",
    quote: {
      id: "Struktur komponen yang dibuat sangat bersih, didokumentasikan dengan baik, dan mudah diteruskan oleh tim internal. Komunikasi selama sprint sangat jelas dan solutif.",
      en: "The component architecture delivered was clean, thoroughly typed, and effortlessly adopted by our in-house squad. Proactive communication and thoughtful trade-off decisions throughout.",
    },
  },
  {
    id: "3",
    name: "Dimas Suryo",
    role: {
      id: "Co-Founder",
      en: "Co-Founder",
    },
    company: "Kinetik Studio",
    initials: "DS",
    projectTag: "E-Commerce Headless Store",
    quote: {
      id: "Perhatiannya terhadap detail mikro — mulai dari transisi tombol, feedback loading, hingga layout di layar ponsel — membuat web kami terasa seperti aplikasi kelas dunia.",
      en: "Obsessive attention to tactile details — from subtle button feedback to seamless mobile ergonomics — gave our storefront the crisp feel of a tier-one product.",
    },
  },
];
