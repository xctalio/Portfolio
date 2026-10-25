export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: {
    id: string;
    en: string;
  };
  description: {
    id: string;
    en: string;
  };
  tags: string[];
  category: "web" | "mobile" | "saas" | "design";
  featured: boolean;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "1",
    slug: "nexus-analytics",
    title: "Nexus Analytics Dashboard",
    tagline: {
      id: "Platform visualisasi metrik bisnis berbasis SaaS dengan integrasi real-time.",
      en: "SaaS business analytics visualization platform with real-time streaming data.",
    },
    description: {
      id: "Dashboard analitik komprehensif yang dirancang untuk memantau KPI utama bisnis, funnel konversi, dan performa tim secara instan dengan visualisasi interaktif.",
      en: "A comprehensive analytics dashboard designed to monitor core business KPIs, conversion funnels, and team velocity with interactive charts.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Supabase"],
    category: "saas",
    featured: true,
    image: "/images/project-1.jpg",
    demoUrl: "https://example.com/demo1",
    githubUrl: "https://github.com/example/nexus-analytics",
  },
  {
    id: "2",
    slug: "aurora-commerce",
    title: "Aurora E-Commerce Storefront",
    tagline: {
      id: "Toko online minimalis berkecepatan tinggi dengan integrasi pembayaran multi-gateway.",
      en: "High-performance minimalist online store with multi-gateway payment integration.",
    },
    description: {
      id: "Platform e-commerce modern dengan pengalaman checkout tanpa hambatan, optimasi skor Core Web Vitals sempurna, dan panel administrasi terpusat.",
      en: "A modern headless e-commerce experience with frictionless checkout, perfect Core Web Vitals score, and centralized product management.",
    },
    tags: ["Next.js", "Tailwind CSS", "Stripe", "Prisma", "PostgreSQL"],
    category: "web",
    featured: true,
    image: "/images/project-2.jpg",
    demoUrl: "https://example.com/demo2",
    githubUrl: "https://github.com/example/aurora-commerce",
  },
  {
    id: "3",
    slug: "zenith-notes",
    title: "Zenith Workspace & Notes",
    tagline: {
      id: "Aplikasi produktivitas berbasis Markdown dengan sinkronisasi offline-first.",
      en: "Offline-first Markdown workspace and note-taking application.",
    },
    description: {
      id: "Aplikasi catatan fokus dan minimalis yang mendukung bidirectional linking, formatting instan, dan enkripsi end-to-end.",
      en: "A distraction-free note application featuring bidirectional linking, instant formatting, and end-to-end encrypted sync.",
    },
    tags: ["React", "TypeScript", "IndexedDB", "Tailwind CSS"],
    category: "web",
    featured: true,
    image: "/images/project-3.jpg",
    demoUrl: "https://example.com/demo3",
    githubUrl: "https://github.com/example/zenith-notes",
  },
  {
    id: "4",
    slug: "strata-design-system",
    title: "Strata Design System",
    tagline: {
      id: "Sistem desain modular dan pustaka komponen React dengan dokumentasi interaktif.",
      en: "Modular design system and accessible React UI component library.",
    },
    description: {
      id: "Fondasi desain siap pakai yang dirancang untuk konsistensi visual di berbagai aplikasi web, lengkap dengan standar aksesibilitas WCAG AA.",
      en: "Production-ready UI foundations ensuring brand consistency across web apps, compliant with WCAG AA accessibility standards.",
    },
    tags: ["Storybook", "TypeScript", "Tailwind CSS", "Figma"],
    category: "design",
    featured: false,
    image: "/images/project-4.jpg",
    demoUrl: "https://example.com/demo4",
    githubUrl: "https://github.com/example/strata-ds",
  },
];

