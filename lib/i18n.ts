export type Locale = "id" | "en";

export interface Translations {
  nav: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    testimonials: string;
    contact: string;
    resume: string;
  };
  hero: {
    greeting: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
    availableBadge: string;
    localTime: string;
    previewTitle: string;
  };
  about: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    bioLead: string;
    bioBody: string;
    downloadResume: string;
    currentFocusLabel: string;
    currentFocusText: string;
    locationLabel: string;
    stackPhilosophyLabel: string;
    stackPhilosophyText: string;
    yearsExp: string;
    projectsDone: string;
    satisfiedClients: string;
  };
  skills: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    dailyDrivers: string;
    frameworks: string;
    backendAndCloud: string;
    tooling: string;
  };
  projects: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    all: string;
    viewLive: string;
    viewCode: string;
    featuresLabel: string;
    featuredTag: string;
    otherWorks: string;
  };
  experience: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    present: string;
  };
  testimonials: {
    sectionTitle: string;
    title: string;
    subtitle: string;
  };
  contact: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    directReachTitle: string;
    directReachSubtitle: string;
    responseTime: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submitting: string;
    successMessage: string;
    errorMessage: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export const translations: Record<Locale, Translations> = {
  id: {
    nav: {
      about: "Tentang",
      skills: "Stack",
      projects: "Karya",
      experience: "Pengalaman",
      testimonials: "Ulasan",
      contact: "Kontak",
      resume: "Resume",
    },
    hero: {
      greeting: "Halo, saya",
      role: "Software Engineer & Frontend Specialist",
      tagline: "Membangun web app modern dengan arsitektur bersih, performa loading instan, dan micro-interaction yang presisi.",
      ctaProjects: "Eksplorasi Karya",
      ctaContact: "Mulai Diskusi",
      availableBadge: "Tersedia untuk proyek freelance & kontrak",
      localTime: "Waktu Lokal",
      previewTitle: "Craft Interface Preview",
    },
    about: {
      sectionTitle: "TENTANG SAYA",
      title: "Menjembatani desain antarmuka dan rekayasa perangkat lunak.",
      subtitle: "Fokus pada pembuatan web app yang cepat, tahan lama, dan menyenangkan digunakan.",
      bioLead: "Saya adalah software engineer yang terbiasa membangun produk digital dari nol hingga tahap production yang stabil.",
      bioBody: "Bagi saya, kualitas web bukan hanya soal tampilan visual yang rapi, tetapi juga latensi yang rendah, aksesibilitas keyboard yang mulus, struktur state yang terprediksi, dan pengalaman developer yang mudah dirawat.",
      downloadResume: "Unduh Resume (PDF)",
      currentFocusLabel: "Eksplorasi Saat Ini",
      currentFocusText: "Next.js 16 Server Actions, Turbopack, Tailwind v4, & Animasi berbasis Gesture",
      locationLabel: "Basis Kerja",
      stackPhilosophyLabel: "Filosofi Kode",
      stackPhilosophyText: "Minimal dependencies, strict TypeScript, dan performa web vitals 100/100.",
      yearsExp: "Tahun Pengalaman",
      projectsDone: "Proyek Selesai",
      satisfiedClients: "Klien & Partner Puas",
    },
    skills: {
      sectionTitle: "TECH STACK",
      title: "Peralatan andalan untuk production.",
      subtitle: "Dipilih berdasarkan keandalan, performa eksekusi, dan ekosistem pendukung.",
      dailyDrivers: "Alat Harian",
      frameworks: "Frontend & UI",
      backendAndCloud: "Backend & Data",
      tooling: "Tooling & Infra",
    },
    projects: {
      sectionTitle: "PROYEK TERPILIH",
      title: "Karya nyata dengan problem solving yang jelas.",
      subtitle: "Aplikasi web fungsional yang dibangun dengan standar performa dan kode modern.",
      all: "Semua",
      viewLive: "Kunjungi Web",
      viewCode: "Lihat Kode",
      featuresLabel: "Highlight Teknis",
      featuredTag: "Proyek Unggulan",
      otherWorks: "Eksplorasi & Proyek Lainnya",
    },
    experience: {
      sectionTitle: "PERJALANAN KARIER",
      title: "Riwayat peran dan kontribusi teknis.",
      subtitle: "Pengalaman bekerja secara tim maupun mandiri untuk produk skala nyata.",
      present: "Sekarang",
    },
    testimonials: {
      sectionTitle: "ULASAN REKAN & KLIEN",
      title: "Feedback dari kolaborator langsung.",
      subtitle: "Kepercayaan dibangun melalui komunikasi transparan dan hasil kerja yang solid.",
    },
    contact: {
      sectionTitle: "HUBUNGI SAYA",
      title: "Punya rencana proyek atau butuh bantuan engineer?",
      subtitle: "Mari berdiskusi tentang scope, arsitektur, atau timeline pekerjaan Anda.",
      directReachTitle: "Kanal Langsung",
      directReachSubtitle: "Respon cepat dalam waktu kurang dari 24 jam kerja.",
      responseTime: "Rata-rata respon < 24 jam",
      nameLabel: "Nama Anda",
      namePlaceholder: "Masukkan nama Anda",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@perusahaan.com",
      subjectLabel: "Subjek",
      subjectPlaceholder: "Misal: Kolaborasi pembuatan web app / kontrak freelance",
      messageLabel: "Pesan atau Detail Proyek",
      messagePlaceholder: "Jelaskan ringkas tentang proyek, teknologi yang diinginkan, atau timeline...",
      submitButton: "Kirimkan Pesan",
      submitting: "Sedang Mengirim...",
      successMessage: "Pesan berhasil dikirim! Saya akan menghubungi Anda secepatnya.",
      errorMessage: "Gagal mengirimkan pesan. Silakan gunakan link email langsung.",
    },
    footer: {
      rights: "Seluruh hak cipta dilindungi.",
      builtWith: "Dirancang & dibangun dengan Next.js, TypeScript, Tailwind CSS, & Framer Motion.",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Stack",
      projects: "Works",
      experience: "Experience",
      testimonials: "Reviews",
      contact: "Contact",
      resume: "Resume",
    },
    hero: {
      greeting: "Hey, I'm",
      role: "Software Engineer & Frontend Specialist",
      tagline: "Crafting modern web apps with clean architecture, near-instant load times, and deliberate micro-interactions.",
      ctaProjects: "Explore Works",
      ctaContact: "Get in Touch",
      availableBadge: "Available for freelance & contract work",
      localTime: "Local Time",
      previewTitle: "Craft Interface Preview",
    },
    about: {
      sectionTitle: "ABOUT ME",
      title: "Bridging interface aesthetics and solid engineering.",
      subtitle: "Focused on building web apps that are resilient, lightning-fast, and enjoyable to use.",
      bioLead: "I am a software engineer experienced in taking digital products from rough whiteboard sketches to rock-solid production environments.",
      bioBody: "To me, great web engineering isn't just about sharp visual layouts. It is about minimal network overhead, smooth keyboard accessibility, predictable state lifecycles, and maintainable developer ergonomics.",
      downloadResume: "Download Resume (PDF)",
      currentFocusLabel: "Currently Exploring",
      currentFocusText: "Next.js 16 Server Actions, Turbopack, Tailwind v4, & Gesture-driven UI",
      locationLabel: "Location",
      stackPhilosophyLabel: "Core Principle",
      stackPhilosophyText: "Minimal runtime bloat, strict TypeScript, and 100/100 Core Web Vitals.",
      yearsExp: "Years of Experience",
      projectsDone: "Shipped Projects",
      satisfiedClients: "Happy Clients & Teams",
    },
    skills: {
      sectionTitle: "TECH STACK",
      title: "Tools of the trade for production.",
      subtitle: "Curated based on reliability, execution speed, and robust ecosystems.",
      dailyDrivers: "Daily Drivers",
      frameworks: "Frontend & UI",
      backendAndCloud: "Backend & Data",
      tooling: "Tooling & Infra",
    },
    projects: {
      sectionTitle: "SELECTED WORKS",
      title: "Real products with measurable engineering impact.",
      subtitle: "Functional web applications built with modern architectural standards.",
      all: "All",
      viewLive: "Live Demo",
      viewCode: "Source Code",
      featuresLabel: "Technical Highlights",
      featuredTag: "Featured Case Study",
      otherWorks: "Other Noteworthy Works",
    },
    experience: {
      sectionTitle: "CAREER TIMELINE",
      title: "Roles and technical milestones.",
      subtitle: "Collaborating with teams and independent clients to deliver production systems.",
      present: "Present",
    },
    testimonials: {
      sectionTitle: "TESTIMONIALS",
      title: "Feedback from partners and teammates.",
      subtitle: "Trust is earned through transparent communication and dependable delivery.",
    },
    contact: {
      sectionTitle: "GET IN TOUCH",
      title: "Have a project idea or need engineering help?",
      subtitle: "Let's discuss your scope, tech stack requirements, or production timeline.",
      directReachTitle: "Direct Channels",
      directReachSubtitle: "Fast response within 24 working hours.",
      responseTime: "Typical response < 24 hrs",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Email Address",
      emailPlaceholder: "alex@company.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g. Frontend contract / new web app build",
      messageLabel: "Message or Project Brief",
      messagePlaceholder: "Briefly outline your goals, timeline, and any specific requirements...",
      submitButton: "Send Message",
      submitting: "Sending...",
      successMessage: "Message sent! I'll be in touch with you shortly.",
      errorMessage: "Failed to send message. Please reach out via direct email.",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Designed and built with Next.js, TypeScript, Tailwind CSS, & Framer Motion.",
    },
  },
};
