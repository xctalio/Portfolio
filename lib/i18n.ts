export type Locale = "id" | "en";

export interface Translations {
  nav: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    testimonials: string;
    contact: string;
  };
  hero: {
    greeting: string;
    role: string;
    tagline: string;
    ctaProjects: string;
    ctaContact: string;
    availableBadge: string;
  };
  about: {
    sectionTitle: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    downloadResume: string;
    yearsExp: string;
    projectsDone: string;
    satisfiedClients: string;
  };
  skills: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    frontend: string;
    backend: string;
    tools: string;
    other: string;
  };
  projects: {
    sectionTitle: string;
    title: string;
    subtitle: string;
    all: string;
    viewLive: string;
    viewCode: string;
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
      skills: "Keahlian",
      projects: "Proyek",
      experience: "Pengalaman",
      testimonials: "Testimoni",
      contact: "Kontak",
    },
    hero: {
      greeting: "Halo, saya",
      role: "Freelance Developer & Kreator Digital",
      tagline: "Membangun produk digital modern yang cepat, elegan, dan berorientasi pada hasil nyata untuk bisnis Anda.",
      ctaProjects: "Lihat Proyek",
      ctaContact: "Hubungi Saya",
      availableBadge: "Tersedia untuk proyek baru",
    },
    about: {
      sectionTitle: "TENTANG SAYA",
      title: "Solusi digital presisi dengan sentuhan estetika minimalis.",
      p1: "Saya adalah seorang profesional lepas yang fokus membantu klien mewujudkan ide menjadi produk web berkualitas tinggi, responsif, dan mudah digunakan.",
      p2: "Dengan pengalaman di berbagai skala proyek, saya mengutamakan performa, arsitektur kode yang bersih, serta pengalaman pengguna (UX) yang mulus layaknya standar produk kelas dunia.",
      p3: "Selalu berkolaborasi secara transparan, adaptif terhadap kebutuhan bisnis, dan siap menjadi partner teknologi terpercaya Anda.",
      downloadResume: "Unduh CV",
      yearsExp: "Tahun Pengalaman",
      projectsDone: "Proyek Selesai",
      satisfiedClients: "Klien Puas",
    },
    skills: {
      sectionTitle: "KEAHLIAN & TEKNOLOGI",
      title: "Peralatan andalan untuk menghadirkan kualitas terbaik.",
      subtitle: "Dipilih dengan cermat untuk memastikan kecepatan, skalabilitas, dan kemudahan pemeliharaan.",
      frontend: "Frontend",
      backend: "Backend & Basis Data",
      tools: "Alat & Workflow",
      other: "Lainnya",
    },
    projects: {
      sectionTitle: "PROYEK TERPILIH",
      title: "Karya yang memadukan desain dan teknologi.",
      subtitle: "Beberapa hasil kerja terbaru untuk klien dan proyek inovasi mandiri.",
      all: "Semua",
      viewLive: "Lihat Website",
      viewCode: "Kode Sumber",
    },
    experience: {
      sectionTitle: "PERJALANAN KARIER",
      title: "Jejak langkah profesional.",
      subtitle: "Pengalaman kerja, kolaborasi freelance, dan milestone yang telah dicapai.",
      present: "Sekarang",
    },
    testimonials: {
      sectionTitle: "TESTIMONI",
      title: "Apa kata mereka yang telah berkolaborasi.",
      subtitle: "Kepuasan klien dan partner adalah tolak ukur keberhasilan setiap proyek.",
    },
    contact: {
      sectionTitle: "HUBUNGI SAYA",
      title: "Mari diskusikan ide atau proyek impian Anda.",
      subtitle: "Kirimkan pesan dan saya akan merespons dalam waktu 1x24 jam.",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Masukkan nama Anda",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@perusahaan.com",
      subjectLabel: "Subjek",
      subjectPlaceholder: "Topik diskusi atau proyek",
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan sedikit tentang proyek atau kebutuhan Anda...",
      submitButton: "Kirim Pesan",
      submitting: "Mengirim...",
      successMessage: "Terima kasih! Pesan Anda telah terkirim.",
      errorMessage: "Gagal mengirim pesan. Silakan coba lagi atau email langsung.",
    },
    footer: {
      rights: "Hak cipta dilindungi undang-undang.",
      builtWith: "Dibuat dengan Next.js, Tailwind CSS, & Framer Motion.",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      testimonials: "Testimonials",
      contact: "Contact",
    },
    hero: {
      greeting: "Hello, I am",
      role: "Freelance Developer & Digital Creator",
      tagline: "Crafting modern, lightning-fast, and refined digital solutions tailored to elevate your business.",
      ctaProjects: "View Projects",
      ctaContact: "Get in Touch",
      availableBadge: "Available for new projects",
    },
    about: {
      sectionTitle: "ABOUT ME",
      title: "Precision engineering with minimalist aesthetics.",
      p1: "I am a freelance professional dedicated to transforming concepts into high-performing, intuitive web products that users love.",
      p2: "With diverse project experience, I prioritize speed, clean code architecture, and a seamless user experience comparable to top-tier products.",
      p3: "I value transparent communication, agile problem-solving, and building enduring tech partnerships with ambitious clients.",
      downloadResume: "Download CV",
      yearsExp: "Years Experience",
      projectsDone: "Projects Delivered",
      satisfiedClients: "Happy Clients",
    },
    skills: {
      sectionTitle: "SKILLS & TECH STACK",
      title: "Curated tools for exceptional outcomes.",
      subtitle: "Hand-picked for reliability, performance, and long-term scalability.",
      frontend: "Frontend",
      backend: "Backend & Databases",
      tools: "Tools & Workflow",
      other: "Others",
    },
    projects: {
      sectionTitle: "FEATURED WORK",
      title: "Where design meets robust execution.",
      subtitle: "A showcase of selected client deliverables and independent innovations.",
      all: "All",
      viewLive: "Live Demo",
      viewCode: "Source Code",
    },
    experience: {
      sectionTitle: "CAREER TIMELINE",
      title: "Professional milestones.",
      subtitle: "Key roles, client collaborations, and the story of continuous craft evolution.",
      present: "Present",
    },
    testimonials: {
      sectionTitle: "TESTIMONIALS",
      title: "What clients and collaborators say.",
      subtitle: "Trust and real-world results are the ultimate benchmark.",
    },
    contact: {
      sectionTitle: "GET IN TOUCH",
      title: "Let's bring your next project to life.",
      subtitle: "Send a message and I'll get back to you within 24 hours.",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. John Doe",
      emailLabel: "Email Address",
      emailPlaceholder: "john@example.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Project inquiry or consultation",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project, timeline, and goals...",
      submitButton: "Send Message",
      submitting: "Sending...",
      successMessage: "Thank you! Your message has been sent successfully.",
      errorMessage: "Failed to send message. Please try again or email directly.",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with Next.js, Tailwind CSS, & Framer Motion.",
    },
  },
};

