export interface SkillItem {
  name: string;
  category: "frontend" | "backend" | "tools" | "other";
  level?: string;
  icon?: string;
}

export const SKILLS_DATA: SkillItem[] = [
  // Frontend
  { name: "React / Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML5 / CSS3 / Modern JS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "Vue / Nuxt", category: "frontend" },

  // Backend
  { name: "Node.js / Express", category: "backend" },
  { name: "PostgreSQL / Supabase", category: "backend" },
  { name: "REST APIs & GraphQL", category: "backend" },
  { name: "Prisma ORM", category: "backend" },
  { name: "Redis", category: "backend" },

  // Tools
  { name: "Git & GitHub", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Vercel / Cloudflare", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "Postman", category: "tools" },

  // Other
  { name: "Responsive Web Design", category: "other" },
  { name: "SEO & Web Vitals", category: "other" },
  { name: "API Integration", category: "other" },
  { name: "UI/UX Prototyping", category: "other" },
];

