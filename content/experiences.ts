export interface ExperienceItem {
  id: string;
  role: {
    id: string;
    en: string;
  };
  company: string;
  period: {
    id: string;
    en: string;
  };
  location: string;
  type: string;
  summary: {
    id: string;
    en: string;
  };
  bullets: {
    id: string[];
    en: string[];
  };
  technologies: string[];
}

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "1",
    role: {
      id: "Frontend Engineer & Web Consultant",
      en: "Frontend Engineer & Web Consultant",
    },
    company: "Independent Freelance",
    period: {
      id: "2023 — Sekarang",
      en: "2023 — Present",
    },
    location: "Remote",
    type: "Contract / Freelance",
    summary: {
      id: "Membantu founders dan tim produk meluncurkan web application berkinerja tinggi dengan antarmuka craft dan kode terstruktur.",
      en: "Partnering with founders and engineering teams to ship high-velocity web apps with craft-quality UI and robust architectures.",
    },
    bullets: {
      id: [
        "Membangun dan merombak 8+ web app skala produksi menggunakan Next.js App Router dan TypeScript.",
        "Mengurangi rata-rata waktu loading halaman (LCP) hingga 45% lewat migrasi ke Server Components dan optimasi asset.",
        "Merancang arsitektur design system reusable yang memangkas waktu iterasi fitur baru hingga 30%.",
      ],
      en: [
        "Shipped and modernized 8+ production web applications using Next.js App Router and strict TypeScript.",
        "Decreased average Largest Contentful Paint (LCP) by 45% through RSC migration and proactive asset budgeting.",
        "Authored modular design system libraries that accelerated cross-team feature velocity by 30%.",
      ],
    },
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase"],
  },
  {
    id: "2",
    role: {
      id: "Fullstack Web Developer",
      en: "Fullstack Web Developer",
    },
    company: "Digital Product Studio",
    period: {
      id: "2021 — 2023",
      en: "2021 — 2023",
    },
    location: "Jakarta, ID",
    type: "Full-time",
    summary: {
      id: "Mengembangkan portal enterprise, internal tool operasional, dan integrasi backend API berlatensi rendah.",
      en: "Built enterprise client portals, internal operational tooling, and low-latency API integrations.",
    },
    bullets: {
      id: [
        "Memimpin pengembangan modul analytics internal dengan visualisasi data real-time untuk lebih dari 20.000 pengguna aktif bulanan.",
        "Mengembangkan REST & GraphQL endpoint yang efisien dengan cache Redis dan query PostgreSQL teroptimasi.",
        "Menerapkan automated CI/CD pipeline pada Vercel dan GitHub Actions untuk deployment tanpa downtime.",
      ],
      en: [
        "Led frontend engineering of an internal analytics suite supporting over 20,000 monthly active users.",
        "Engineered scalable REST/GraphQL endpoints with Redis caching layers and optimized PostgreSQL indexes.",
        "Standardized continuous deployment pipelines on Vercel and GitHub Actions for zero-downtime releases.",
      ],
    },
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "Tailwind CSS"],
  },
  {
    id: "3",
    role: {
      id: "Junior Frontend Engineer",
      en: "Junior Frontend Engineer",
    },
    company: "Tech Innovation Hub",
    period: {
      id: "2020 — 2021",
      en: "2020 — 2021",
    },
    location: "Bandung, ID",
    type: "Full-time",
    summary: {
      id: "Berkolaborasi erat dengan product designer untuk menerjemahkan prototype Figma menjadi komponen UI web yang responsif.",
      en: "Collaborated closely with product designers to translate Figma design specs into responsive, production-ready web UI.",
    },
    bullets: {
      id: [
        "Mengembangkan 40+ komponen antarmuka yang ramah pengguna dengan fokus pada responsiveness antar ukuran layar.",
        "Memperbaiki performa bundle JavaScript dan kepatuhan standar web accessibility (WCAG).",
      ],
      en: [
        "Delivered 40+ cross-browser responsive UI components from Figma prototypes with zero visual drift.",
        "Audited accessibility gaps and improved Lighthouse scores from 68 to 94+ across core flows.",
      ],
    },
    technologies: ["JavaScript (ES6+)", "React", "CSS Modules", "Git", "Figma", "REST APIs"],
  },
];
