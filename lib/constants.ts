export const SITE_CONFIG = {
  // Ganti nama dan informasi kamu di sini:
  name: "Alif", // Nama panggilan (untuk Hero & Navbar)
  fullName: "Alif Raditya", // Nama lengkap (untuk About & Meta)
  role: "Software Engineer & Frontend Specialist",
  tagline: "Building craft interfaces, scalable web applications, and modular design systems.",
  location: "Jakarta, Indonesia",
  timezone: "WIB (UTC+7)",
  availability: "Available for freelance & contract work",
  yearsExperience: "4+",
  completedProjects: "30+",
  title: "Software Engineer & Frontend Specialist",
  description: "Personal portfolio showcasing craft web applications, design systems, and software engineering projects.",
  url: "https://yourportfolio.com",
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    email: "mailto:hello@example.com",
  },
};

export const NAV_ITEMS = [
  { href: "#about", labelKey: "nav.about" },
  { href: "#skills", labelKey: "nav.skills" },
  { href: "#projects", labelKey: "nav.projects" },
  { href: "#experience", labelKey: "nav.experience" },
  { href: "#testimonials", labelKey: "nav.testimonials" },
  { href: "#contact", labelKey: "nav.contact" },
] as const;
