"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/components/shared/language-context";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { Menu, X, Globe } from "lucide-react";

export function Navbar() {
  const { locale, toggleLocale, t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLabelMap: Record<string, string> = {
    "nav.about": t.nav.about,
    "nav.skills": t.nav.skills,
    "nav.projects": t.nav.projects,
    "nav.experience": t.nav.experience,
    "nav.testimonials": t.nav.testimonials,
    "nav.contact": t.nav.contact,
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200/60 dark:border-neutral-800/60 py-3 shadow-xs"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2 group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 dark:bg-neutral-50 group-hover:scale-125 transition-transform duration-200" />
          <span>{SITE_CONFIG.name}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50 transition-colors"
            >
              {navLabelMap[item.labelKey] || item.labelKey}
            </a>
          ))}
        </nav>

        {/* Language Switcher & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 transition-colors"
            aria-label="Toggle Language"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="font-semibold uppercase">{locale}</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-lg px-6 py-5 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-neutral-50 py-1 transition-colors"
            >
              {navLabelMap[item.labelKey] || item.labelKey}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

