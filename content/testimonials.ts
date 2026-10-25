export interface TestimonialItem {
  id: string;
  name: string;
  role: {
    id: string;
    en: string;
  };
  company: string;
  avatar?: string;
  quote: {
    id: string;
    en: string;
  };
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "1",
    name: "Alex Pratama",
    role: {
      id: "Founder & CEO",
      en: "Founder & CEO",
    },
    company: "SaaS Scale",
    avatar: "AP",
    quote: {
      id: "Kerja sama yang luar biasa. Hasil website sangat cepat, desainnya bersih dan rapi seperti standar Apple, serta selesai tepat waktu sebelum target peluncuran kami.",
      en: "Outstanding collaboration. The website is blazing fast, with Apple-grade aesthetic precision, delivered ahead of our launch deadline.",
    },
  },
  {
    id: "2",
    name: "Sarah Jenkins",
    role: {
      id: "Product Lead",
      en: "Product Lead",
    },
    company: "Fintech Labs",
    avatar: "SJ",
    quote: {
      id: "Kualitas kode sangat rapi dan mudah di-extend tim internal kami. Komunikasinya sangat proaktif dan solutif di setiap tahap pengembangan.",
      en: "Exceptionally clean code architecture that was easy for our in-house team to scale. Highly proactive and solution-oriented communication throughout.",
    },
  },
  {
    id: "3",
    name: "David Kurniawan",
    role: {
      id: "Head of Marketing",
      en: "Head of Marketing",
    },
    company: "Studio Kreatif",
    avatar: "DK",
    quote: {
      id: "Landing page baru kami meningkatkan rasio konversi hampir 40%. Animasi dan transisinya terasa sangat natural tanpa memperlambat performa.",
      en: "Our revamped landing page boosted conversion rates by nearly 40%. The animations feel completely organic without sacrificing load speed.",
    },
  },
];

