"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Subtle minimalist ambient lighting/gradient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-neutral-200/40 dark:bg-neutral-800/20 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200/90 dark:border-neutral-800/90 bg-neutral-100/60 dark:bg-neutral-900/60 backdrop-blur-sm text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{t.hero.availableBadge}</span>
        </motion.div>

        {/* Main Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.25, 0.4, 0, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.08]"
        >
          {t.hero.greeting} <span className="underline decoration-neutral-300 dark:decoration-neutral-700 decoration-2 underline-offset-8">Octa R.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.25, 0.4, 0, 1] }}
          className="mt-5 text-xl sm:text-2xl font-medium text-neutral-800 dark:text-neutral-200"
        >
          {t.hero.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.25, 0.4, 0, 1] }}
          className="mt-6 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed"
        >
          {t.hero.tagline}
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.25, 0.4, 0, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projects">
            <Button size="lg" className="gap-2 group">
              <span>{t.hero.ctaProjects}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" size="lg">
              {t.hero.ctaContact}
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

