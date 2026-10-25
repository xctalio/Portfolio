<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Portfolio — Agent Guidelines

## 1. Project Overview

Personal portfolio website for a **Freelancer / General Software Engineer**. The site is **bilingual** (Indonesian + English) with a **craft-driven, developer-centric aesthetic** (blending the IDE atmosphere of `tamalsen.dev` with Apple/Linear minimalist precision), **interactive visual elements**, and **smooth Framer Motion animations**.

### Anti-AI-Slop & Craft Principles
- **No Generic AI Jargon**: Avoid robotic corporate phrases (e.g. "mewujudkan visi digital sinergis", "delivering bespoke synergy"). Write authentic, clear, and direct developer copy.
- **Developer & IDE Atmosphere (tamalsen.dev inspired)**: Subtle terminal prompt kickers (`~/developer $ whoami`), branch indicators (`git:main*`), line-numbered code tabs, status bars, and monospace accents.
- **Rich Visual Craft (Apple / Linear-style)**: Avoid empty grey placeholder boxes or cheap text placeholders (like giant "DEV" watermarks). Use realistic browser frames with traffic-light dots, interactive bento layouts, live code previews, and micro-interactions.
- **Alternating Project Showcases**: Top featured projects use a high-impact horizontal layout (interactive browser mockup on one side, technical problem-solving case study on the other) followed by secondary compact cards.
- **Single Source of Truth**: Centralize personal identity (Name, Role, Location, Links) in `lib/constants.ts` so changing details takes only one edit.
- **Tangible Project Details**: Frame projects around real engineering problems solved (e.g. latency budgets, responsive layouts, data caching) rather than vague buzzwords.

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Fonts | Geist Sans + Geist Mono (via `next/font/google`) |
| Build Tool | Webpack bundling (`next build --webpack` for Windows stability) |
| Deployment | Vercel (target) |

### Sections (ordered)

1. **Hero / Landing** — High-impact intro with live availability, interactive craft preview widget, and dual CTAs
2. **About Me (Bento Grid)** — Multi-card bento with bio, live timezone/location, tech philosophy, and quick stats
3. **Skills / Tech Stack** — Categorized cards with visual proficiency indicators and daily-driver tools
4. **Projects / Works** — Realistic browser/window frames with tags, key metrics, and direct links
5. **Experience / Timeline** — Editorial timeline with company badges and tangible impact bullets
6. **Testimonials** — Authentic client & collaborator feedback cards
7. **Contact** — Dual-column layout: direct channels & response time on left, clean interactive form on right

---

## 2. Architecture & File Structure

```
app/
├── (site)/                    # Main site route group
│   ├── layout.tsx             # Site shell: Navbar + Footer
│   ├── page.tsx               # Homepage (all sections combined)
│   ├── projects/
│   │   ├── page.tsx           # Projects listing
│   │   └── [slug]/
│   │       └── page.tsx       # Project detail
│   └── blog/
│       ├── page.tsx           # Blog listing
│       └── [slug]/
│           └── page.tsx       # Blog post detail
├── layout.tsx                 # Root layout (html, body, fonts, providers)
├── globals.css                # Tailwind + CSS custom properties
├── not-found.tsx              # Custom 404
└── sitemap.ts                 # Dynamic sitemap for SEO

components/
├── ui/                        # Reusable primitives (Button, Card, Badge, etc.)
├── sections/                  # Homepage sections (Hero, About, Skills, etc.)
├── layout/                    # Navbar, Footer, MobileMenu
└── shared/                    # SectionHeading, AnimateOnScroll, LanguageSwitcher

content/
├── projects.ts                # Project data (typed array)
├── experiences.ts             # Experience/timeline data
├── skills.ts                  # Skills data grouped by category
├── testimonials.ts            # Testimonials data
└── blog/                      # MDX blog posts (if using MDX)
    └── *.mdx

lib/
├── i18n.ts                    # Translations dictionary (id/en)
├── constants.ts               # Site metadata, social links, nav items
└── utils.ts                   # Shared utility functions (cn, formatDate, etc.)

public/
├── images/                    # Static images (profile photo, project screenshots)
├── icons/                     # Tech/skill SVG icons
└── resume.pdf                 # Downloadable resume (optional)
```

### Key Conventions

- Use **route groups** `(site)` to share layout (Navbar/Footer) without affecting URL
- Keep homepage as a **single page** with all sections; individual Projects and Blog posts get their own routes
- Content data lives in `content/` as typed TypeScript files — no CMS needed for initial version
- All components are **Server Components by default**; add `"use client"` only when needed (animations, interactivity, form state)

---

## 3. Design System

### Visual Identity

- **Style**: Minimalist, Apple-inspired. Generous whitespace, elegant typography, subtle depth
- **Layout**: Centered content, max-width container (1200px), consistent section spacing
- **Border radius**: Rounded-2xl for cards, rounded-full for buttons/badges
- **Shadows**: Subtle, layered shadows (`shadow-sm`, `shadow-md`) — no harsh drop shadows

### Color Palette (CSS Custom Properties in `globals.css`)

```
Light Mode:
  --background:    #ffffff
  --foreground:    #0a0a0a
  --muted:         #f5f5f5
  --muted-fg:      #737373
  --accent:        #0a0a0a    (or a subtle brand color)
  --border:        #e5e5e5

Dark Mode:
  --background:    #0a0a0a
  --foreground:    #fafafa
  --muted:         #171717
  --muted-fg:      #a3a3a3
  --accent:        #fafafa
  --border:        #262626
```

Use `@theme inline` in Tailwind v4 to register these as theme tokens.

### Typography

- **Headings**: Geist Sans, `font-semibold`, tight tracking (`tracking-tight`)
- **Body**: Geist Sans, `font-normal`, relaxed leading (`leading-relaxed`)
- **Code/mono**: Geist Mono
- **Scale**: Use Tailwind's default scale. Section titles `text-4xl md:text-5xl`, subtitles `text-lg md:text-xl`, body `text-base`

### Responsive Breakpoints

Follow Tailwind defaults: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`.

- **Mobile-first** — base styles target mobile, then progressively enhance
- Navbar collapses to hamburger menu on mobile
- Section grid layouts: 1 col → 2 col → 3 col

---

## 4. Animation Guidelines (Framer Motion)

### Principles

- **Purposeful**: Every animation should guide attention, not distract
- **Fast**: Durations 0.3–0.6s max. Stagger delays 0.05–0.1s
- **Easing**: Use `[0.25, 0.4, 0, 1]` (Apple-like ease) or `easeOut`
- **Reduced motion**: Always respect `prefers-reduced-motion` — wrap animations with a check or use Framer Motion's `useReducedMotion`

### Standard Patterns

| Pattern | Usage | Properties |
|---------|-------|-----------|
| **Fade Up** | Section titles, cards on scroll | `opacity: 0→1, y: 24→0` |
| **Fade In** | Subtle content reveals | `opacity: 0→1` |
| **Stagger Children** | Skill cards, project grid, timeline items | Parent uses `staggerChildren: 0.08` |
| **Scale on Hover** | Cards, buttons | `scale: 1→1.02`, `transition: { duration: 0.2 }` |
| **Slide In** | Mobile menu, modals | `x: "100%"→0` |

### Scroll Animations

Use a reusable `<AnimateOnScroll>` wrapper component:
- Uses `motion.div` with `whileInView`
- `viewport={{ once: true, margin: "-100px" }}` — trigger once, slightly before element enters view
- Default: fade up (`opacity: 0→1, y: 24→0`)

### Do NOT

- Animate page transitions between routes (keep it snappy)
- Use spring physics with high bounce — keep it controlled
- Add parallax effects — breaks minimalist feel
- Animate layout shifts that cause CLS

---

## 5. Bilingual (i18n) Strategy

### Approach: Client-side dictionary switching (no route-based i18n)

Use a simple context-based approach:

```
lib/i18n.ts        → Dictionary object { id: {...}, en: {...} }
LanguageProvider   → React Context providing current locale + toggle
useTranslation()   → Hook to access t() function
```

- **Default language**: Indonesian (`id`)
- **Switcher**: Toggle button in Navbar (ID / EN)
- **Persistence**: Store preference in `localStorage`
- Content data in `content/` should have bilingual fields where needed: `{ id: "...", en: "..." }`

### SEO Consideration

- Set `<html lang={locale}>` dynamically
- Use `alternate` hreflang meta tags if needed later

---

## 6. Section Implementation Details

### 6.1 Hero / Landing

- Full viewport height (`min-h-screen`)
- Large heading: name/title
- Short tagline/subtitle
- CTA button(s): "View Projects", "Contact Me"
- Subtle background element or gradient (optional, keep minimal)
- Animate: fade up with stagger

### 6.2 About Me

- Two-column layout (image + text) on desktop, stacked on mobile
- Profile photo with subtle rounded corners or circle crop
- 2–3 short paragraphs
- Optional: link to downloadable resume

### 6.3 Skills / Tech Stack

- Group by category: Frontend, Backend, Tools, etc.
- Card or badge grid with tech icons
- Use simple SVG icons from `public/icons/` or inline SVGs
- Animate: stagger children on scroll

### 6.4 Projects / Works

- Filterable grid (All / Web / Mobile / Design, etc.)
- Card with thumbnail, title, short description, tech tags
- Click → project detail page (`/projects/[slug]`)
- Detail page: full description, gallery/screenshots, links (live demo, GitHub)
- Animate: stagger grid items

### 6.5 Experience / Timeline

- Vertical timeline layout
- Each entry: role, company/client, date range, brief description
- Alternating left/right on desktop, single column on mobile
- Animate: fade in each item on scroll

### 6.6 Blog / Articles

- List page with article cards (title, excerpt, date, reading time)
- Detail page: full MDX content with syntax highlighting
- Consider using `next-mdx-remote` or similar for MDX rendering
- Animate: fade up article cards

### 6.7 Testimonials

- Carousel/slider with client quotes
- Each: quote text, client name, role/company, optional avatar
- Auto-play with pause on hover (optional)
- Animate: fade/slide transitions between quotes

### 6.8 Contact

- Clean form: Name, Email, Subject, Message
- Client-side validation (required fields, email format)
- Submit via API route (`app/api/contact/route.ts`) → send email (Resend, Nodemailer, or similar)
- Show success/error states with smooth transitions
- Optional: social links row below form

---

## 7. SEO & Performance

### Metadata

- Define comprehensive `metadata` in root layout and per-page
- Include: title template, description, Open Graph, Twitter Card
- Add `sitemap.ts` for dynamic sitemap generation
- Add `robots.ts` for crawl control

### Performance

- Use `next/image` for ALL images — never raw `<img>`
- Lazy load below-fold sections/images
- Keep JS bundle small: avoid heavy libraries; Framer Motion is the only large client dependency
- Use Server Components wherever possible
- Fonts: preloaded via `next/font` (already configured)

### Accessibility

- Semantic HTML: proper heading hierarchy (h1 → h2 → h3)
- All images have descriptive `alt` text
- Interactive elements are keyboard-navigable
- Color contrast meets WCAG AA minimum
- Skip-to-content link
- Form labels and error messages are accessible

---

## 8. Code Standards

### Naming

- **Files**: `kebab-case.tsx` for components, `camelCase.ts` for utilities
- **Components**: `PascalCase`
- **Functions/variables**: `camelCase`
- **CSS classes**: Tailwind utilities only — no custom CSS classes unless absolutely necessary

### Component Guidelines

- Prefer Server Components; use `"use client"` only when required
- Extract repeated UI patterns into `components/ui/`
- Co-locate types with their usage; shared types go in relevant files
- Use the `cn()` utility (clsx + tailwind-merge) for conditional class merging

### Imports

- Use path alias `@/` for all internal imports
- Group imports: React/Next → external libs → internal modules → types

### Quality

- TypeScript strict mode — no `any`, no `@ts-ignore`
- All props should be typed
- Use `satisfies` for data arrays to get type inference + validation
