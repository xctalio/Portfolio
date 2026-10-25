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
  highlights: {
    id: string[];
    en: string[];
  };
  tags: string[];
  category: "web" | "saas" | "tooling" | "design";
  featured: boolean;
  demoUrl?: string;
  githubUrl?: string;
  stats?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "1",
    slug: "hyper-pulse",
    title: "Pulse — Realtime System Monitor",
    tagline: {
      id: "Platform observability ringan untuk memonitor kesehatan server, latency API, dan error tracking secara live.",
      en: "Lightweight observability dashboard monitoring server health, API latency, and real-time incident traces.",
    },
    description: {
      id: "Dibangun untuk mengatasi dashboard observability yang terlalu berat dan rumit. Menggunakan WebSocket streaming untuk update di bawah 50ms tanpa reload.",
      en: "Built to replace bloated, sluggish observability tools. Leverages streaming WebSockets for sub-50ms live updates with zero client-side lag.",
    },
    highlights: {
      id: [
        "Latensi render grafik 60fps dengan canvas & virtualisasi DOM",
        "Arsitektur serverless edge worker dengan bandwidth minimal",
        "Dukungan multi-tenant dengan enkripsi token akses",
      ],
      en: [
        "60fps chart rendering via DOM virtualization and HTML Canvas",
        "Deployed on edge workers with near-zero cold start overhead",
        "Multi-tenant isolation with encrypted API token validation",
      ],
    },
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "WebSocket", "PostgreSQL"],
    category: "saas",
    featured: true,
    stats: "Sub-50ms Live Sync",
    demoUrl: "https://example.com/pulse-demo",
    githubUrl: "https://github.com/example/pulse-monitor",
  },
  {
    id: "2",
    slug: "atelier-ui",
    title: "Atelier UI — Modular Component Library",
    tagline: {
      id: "Sistem desain dan pustaka komponen React tanpa kompromi performa, 100% accessible dan keyboard-first.",
      en: "Accessible, keyboard-first React component primitives engineered for design systems and fast shipping.",
    },
    description: {
      id: "Koleksi komponen headless yang fleksibel dengan styling Tailwind v4 dan Radix UI primitives. Fokus pada kejelasan API dan compliance WCAG AA.",
      en: "A composable suite of headless primitives powered by Tailwind v4 and accessible Radix roots, ensuring strict WCAG AA conformance.",
    },
    highlights: {
      id: [
        "Zero layout shifts (CLS: 0.00) dan bundle size < 12kB",
        "Navigasi keyboard lengkap (Focus trap & ARIA attributes)",
        "Dokumentasi interaktif dengan live playground",
      ],
      en: [
        "Zero cumulative layout shift (CLS: 0.00) & < 12kB tree-shakeable bundle",
        "Full keyboard navigation with automatic ARIA combobox state",
        "Interactive component playground with real-time prop toggling",
      ],
    },
    tags: ["React 19", "Radix UI", "Tailwind CSS v4", "TypeScript", "Storybook"],
    category: "design",
    featured: true,
    stats: "100/100 Lighthouse",
    demoUrl: "https://example.com/atelier-demo",
    githubUrl: "https://github.com/example/atelier-ui",
  },
  {
    id: "3",
    slug: "strata-cms",
    title: "Strata — Content Engine for Markdown",
    tagline: {
      id: "Aplikasi penulisan berbasis Markdown dengan bidirectional linking dan sinkronisasi offline instan.",
      en: "Local-first Markdown knowledge base featuring bidirectional graph linking and instant sync.",
    },
    description: {
      id: "Aplikasi produktivitas berfokus pada kecepatan mencatat dan organisasi ide tanpa distraksi, dengan penyimpanan lokal terenkripsi di browser.",
      en: "Distraction-free markdown workspace tailored for developers, featuring instantaneous client-side search and encrypted offline storage.",
    },
    highlights: {
      id: [
        "Offline-first via IndexedDB dan Indexed Search WebWorker",
        "Dukungan diagram Mermaid dan LaTeX formulas otomatis",
        "Ekspor multi-format (PDF, Clean HTML, Markdown bundle)",
      ],
      en: [
        "Offline-first architecture using IndexedDB & WebWorker search index",
        "Inline Mermaid diagrams and KaTeX mathematical equation support",
        "Multi-format clean export pipeline (PDF, Raw Markdown, JSON)",
      ],
    },
    tags: ["TypeScript", "IndexedDB", "Web Workers", "Tailwind CSS"],
    category: "tooling",
    featured: true,
    stats: "0ms Network Latency (Offline)",
    demoUrl: "https://example.com/strata-demo",
    githubUrl: "https://github.com/example/strata-cms",
  },
  {
    id: "4",
    slug: "velox-store",
    title: "Velox — Headless Commerce Engine",
    tagline: {
      id: "Storefront e-commerce performa tinggi dengan server-side caching dan multi-currency checkout.",
      en: "Ultra-fast headless commerce storefront with distributed edge caching and resilient checkout flows.",
    },
    description: {
      id: "Solusi toko daring headless yang memangkas waktu load dari 3.2 detik menjadi 340ms, meningkatkan tingkat checkout sebesar 28%.",
      en: "High-performance ecommerce architecture that cut initial paint from 3.2s to 340ms, boosting checkout conversion by 28%.",
    },
    highlights: {
      id: [
        "Partial Pre-rendering (PPR) dan incremental static regeneration",
        "Integrasi pembayaran Stripe dengan Webhook webhook idempotency",
        "Optimasi gambar otomatis dengan format modern AVIF/WebP",
      ],
      en: [
        "Next.js Partial Prerendering (PPR) with fast incremental cache revalidation",
        "Stripe payment integration with idempotent webhook event listeners",
        "Automated responsive AVIF/WebP image pipeline via edge CDN",
      ],
    },
    tags: ["Next.js 16", "Stripe API", "Prisma", "PostgreSQL", "Tailwind CSS"],
    category: "web",
    featured: false,
    stats: "+28% Conversion Rate",
    demoUrl: "https://example.com/velox-demo",
    githubUrl: "https://github.com/example/velox-store",
  },
];
