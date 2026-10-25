export const SITE_CONFIG = {
  name: "Octa's Portfolio",
  title: "Freelance Professional & Developer",
  description: "Personal portfolio showcasing projects, experience, and services.",
  url: "https://yourdomain.com",
  links: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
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

