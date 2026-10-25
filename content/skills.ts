export interface SkillItem {
  name: string;
  category: "daily" | "frontend" | "backend" | "tooling";
  note: {
    id: string;
    en: string;
  };
  level: "Advanced" | "Proficient" | "Core";
  badge?: string;
}

export const SKILLS_DATA: SkillItem[] = [
  // Daily Drivers
  {
    name: "TypeScript",
    category: "daily",
    level: "Advanced",
    badge: "Strict Mode",
    note: {
      id: "Standar utama untuk seluruh proyek produksi dengan type safety menyeluruh",
      en: "Primary language for production web apps with strict type contracts",
    },
  },
  {
    name: "Next.js 16 / React 19",
    category: "daily",
    level: "Advanced",
    badge: "App Router",
    note: {
      id: "Spesialis App Router, Server Components (RSC), dan Partial Prerendering",
      en: "App Router, React Server Components (RSC), and cache invalidation",
    },
  },
  {
    name: "Tailwind CSS v4",
    category: "daily",
    level: "Advanced",
    badge: "CSS-in-JS alternative",
    note: {
      id: "Desain sistem berbasis token cepat dengan zero runtime CSS overhead",
      en: "Design-token driven styling with zero runtime stylesheet overhead",
    },
  },
  {
    name: "Git & Clean Workflow",
    category: "daily",
    level: "Advanced",
    badge: "Trunk-based",
    note: {
      id: "Conventional commits, branch management, dan PR review terstruktur",
      en: "Conventional commits, rebase workflows, and clean code review standards",
    },
  },

  // Frontend & UI
  {
    name: "Framer Motion",
    category: "frontend",
    level: "Proficient",
    badge: "Micro-interactions",
    note: {
      id: "Animasi antarmuka halus dengan dukungan reduced-motion bagi aksesibilitas",
      en: "Fluid micro-animations with strict prefers-reduced-motion safety",
    },
  },
  {
    name: "Radix Primitives / Headless UI",
    category: "frontend",
    level: "Advanced",
    badge: "A11y Compliant",
    note: {
      id: "Membangun komponen interaktif kompleks yang patuh standar aksesibilitas WCAG",
      en: "Accessible component architecture with focus management and ARIA states",
    },
  },
  {
    name: "Web Performance & Core Vitals",
    category: "frontend",
    level: "Advanced",
    badge: "100/100 Lighthouse",
    note: {
      id: "Optimasi LCP, CLS, INP, tree-shaking bundle, dan dynamic prefetching",
      en: "Deep optimization of LCP, CLS, INP, bundle budgeting, and lazy loading",
    },
  },
  {
    name: "Zustand & TanStack Query",
    category: "frontend",
    level: "Proficient",
    badge: "State Management",
    note: {
      id: "Manajemen server cache, optimistic updates, dan lightweight client state",
      en: "Server state caching, optimistic UI updates, and lightweight client stores",
    },
  },

  // Backend & Cloud
  {
    name: "Node.js & Edge Runtime",
    category: "backend",
    level: "Proficient",
    badge: "Serverless",
    note: {
      id: "Membangun REST API dan Edge functions dengan cold-start minimal",
      en: "Building low-latency REST APIs and Edge functions for modern web apps",
    },
  },
  {
    name: "PostgreSQL & Prisma / Drizzle",
    category: "backend",
    level: "Proficient",
    badge: "Relational DB",
    note: {
      id: "Desain skema relasional, migrasi database aman, dan optimasi query",
      en: "Relational schema design, automated migrations, and indexed query tuning",
    },
  },
  {
    name: "Supabase & Auth",
    category: "backend",
    level: "Proficient",
    badge: "BaaS",
    note: {
      id: "Row Level Security (RLS), OAuth providers, dan realtime database subscriptions",
      en: "Row Level Security (RLS), OAuth social login, and real-time triggers",
    },
  },
  {
    name: "REST & WebSocket Architecture",
    category: "backend",
    level: "Core",
    badge: "Realtime",
    note: {
      id: "Protokol komunikasi dua arah untuk live streaming data dan polling efisien",
      en: "Bi-directional communication channels for streaming and live notifications",
    },
  },

  // Tooling & Infra
  {
    name: "Docker & Containerization",
    category: "tooling",
    level: "Core",
    badge: "DevOps",
    note: {
      id: "Lingkungan development reproducible dan deployment multi-stage build",
      en: "Reproducible container setups and multi-stage container optimization",
    },
  },
  {
    name: "Vercel / Cloudflare Edge",
    category: "tooling",
    level: "Advanced",
    badge: "CI/CD & CDN",
    note: {
      id: "Deployment otomatis, preview branch environments, dan routing edge rules",
      en: "Zero-config CI/CD pipelines, branch preview URLs, and edge caching rules",
    },
  },
  {
    name: "Figma to Code Engineering",
    category: "tooling",
    level: "Advanced",
    badge: "Design Hand-off",
    note: {
      id: "Penerjemahan desain piksel-presisi menjadi kode semantik siap pakai",
      en: "Pixel-accurate translation from Figma components into semantic code",
    },
  },
  {
    name: "Testing (Vitest & Playwright)",
    category: "tooling",
    level: "Core",
    badge: "E2E & Unit",
    note: {
      id: "Unit testing logika bisnis kritis dan automated smoke testing alur pengguna",
      en: "Unit testing for critical business logic and end-to-end user flow smoke tests",
    },
  },
];
