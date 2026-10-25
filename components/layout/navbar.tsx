"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/components/shared/language-context";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { Menu, X, Globe, FileDown, Terminal } from "lucide-react";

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
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-4xl rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-neutral-200/90 dark:border-white/10 shadow-lg py-2 px-4 sm:px-6"
            : "bg-white/70 dark:bg-neutral-900/70 backdrop-blur-md border border-neutral-200/70 dark:border-neutral-800/80 shadow-sm py-2.5 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Developer / IDE-style Prompt Brand */}
          <Link
            href="/"
            className="text-xs sm:text-sm font-mono font-medium tracking-tight text-neutral-900 dark:text-neutral-100 flex items-center gap-2 group"
          >
            <div className="w-6 h-6 rounded-md bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center font-bold text-[10px] group-hover:scale-105 transition-transform">
              <Terminal className="w-3.5 h-3.5" />
            </div>
            <span className="text-neutral-400 dark:text-neutral-500">~/</span>
            <span className="font-semibold text-neutral-900 dark:text-white group-hover:text-emerald-500 transition-colors">
              {SITE_CONFIG.name.toLowerCase()}
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-full text-xs font-medium text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/60 transition-all"
              >
                {navLabelMap[item.labelKey] || item.labelKey}
              </a>
            ))}
          </nav>

          {/* Actions: Language & Resume & Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Resume button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100 transition-all shadow-xs"
            >
              <FileDown className="w-3 h-3" />
              <span>{t.nav.resume}</span>
            </a>

            {/* Language Switcher */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono font-medium border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 transition-colors"
              aria-label="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-neutral-400" />
              <span className="font-semibold uppercase">{locale}</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-neutral-200/80 dark:border-neutral-800 flex flex-col gap-1 pb-2 animate-in fade-in slide-in-from-top-1 duration-150">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-neutral-700 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/70 transition-colors"
              >
                {navLabelMap[item.labelKey] || item.labelKey}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{t.nav.resume} (PDF)</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
