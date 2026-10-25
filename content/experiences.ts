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
  description: {
    id: string;
    en: string;
  };
  technologies: string[];
}

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "1",
    role: {
      id: "Senior Frontend & Web Consultant",
      en: "Senior Frontend & Web Consultant",
    },
    company: "Freelance / Self-Employed",
    period: {
      id: "2023 - Sekarang",
      en: "2023 - Present",
    },
    description: {
      id: "Merancang dan membangun web app kustom, landing page berkonversi tinggi, dan solusi frontend modern untuk klien internasional dan startup lokal.",
      en: "Designing and developing bespoke web apps, high-converting landing pages, and modern frontend architectures for international clients and high-growth startups.",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "2",
    role: {
      id: "Fullstack Web Developer",
      en: "Fullstack Web Developer",
    },
    company: "Digital Studio & Agency",
    period: {
      id: "2021 - 2023",
      en: "2021 - 2023",
    },
    description: {
      id: "Mengembangkan portal bisnis, dashboard internal, dan integrasi backend API dengan fokus pada performa loading dan efisiensi query.",
      en: "Built enterprise client portals, internal workflow dashboards, and resilient REST/GraphQL APIs with strict latency budgets.",
    },
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "3",
    role: {
      id: "Frontend Developer",
      en: "Frontend Developer",
    },
    company: "Tech Venture Studio",
    period: {
      id: "2019 - 2021",
      en: "2019 - 2021",
    },
    description: {
      id: "Berkolaborasi erat dengan tim UI/UX untuk menerjemahkan wireframe Figma menjadi komponen antarmuka yang responsif dan interaktif.",
      en: "Collaborated closely with product designers to translate Figma prototypes into modular, accessible, and responsive user interfaces.",
    },
    technologies: ["JavaScript", "React", "CSS Modules", "Git", "Figma"],
  },
];

