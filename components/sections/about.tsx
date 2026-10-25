"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileDown,
  MapPin,
  Clock,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 sm:py-32 border-t border-neutral-200/60 dark:border-neutral-800/60 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.about.sectionTitle}
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        {/* Bento Grid Layout (Apple / Linear-style) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bento Card 1: Core Story & Biography (Large 8 cols) */}
          <AnimateOnScroll className="md:col-span-8" delay={0.05}>
            <Card className="h-full p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-neutral-100 dark:bg-neutral-800/30 rounded-full blur-3xl -z-10 pointer-events-none group-hover:scale-110 transition-transform duration-500" />
              
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 dark:bg-white inline-block" />
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Engineering Background
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 mb-4">
                  {SITE_CONFIG.fullName}
                </h3>

                <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 font-normal leading-relaxed mb-4">
                  {t.about.bioLead}
                </p>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                  {t.about.bioBody}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-4">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="sm" className="gap-2">
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{t.about.downloadResume}</span>
                  </Button>
                </a>

                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Strict Type Safety & Zero AI Hallucinations</span>
                </div>
              </div>
            </Card>
          </AnimateOnScroll>

          {/* Bento Card 2: Location & Live Timezone (4 cols) */}
          <AnimateOnScroll className="md:col-span-4" delay={0.1}>
            <Card className="h-full p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Remote Ready
                  </span>
                </div>

                <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                  {t.about.locationLabel}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 dark:text-white">
                  {SITE_CONFIG.location}
                </h4>

                <div className="mt-4 p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800 flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neutral-400" />
                  <div>
                    <div className="text-xs font-mono text-neutral-700 dark:text-neutral-300">
                      {SITE_CONFIG.timezone}
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                      Flexible overlap for US/EU/APAC clients
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-100 dark:border-neutral-800">
                Smooth asynchronous communication & daily check-ins.
              </div>
            </Card>
          </AnimateOnScroll>

          {/* Bento Card 3: Current Focus / Tech Radar (4 cols) */}
          <AnimateOnScroll className="md:col-span-4" delay={0.15}>
            <Card className="h-full p-7 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 mb-4">
                  <Compass className="w-4 h-4" />
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                  {t.about.currentFocusLabel}
                </div>
                <h4 className="text-base font-semibold text-neutral-900 dark:text-white mb-2">
                  Frontier Web Tech
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {t.about.currentFocusText}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Next.js 16", "React 19", "Tailwind v4", "WASM"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          </AnimateOnScroll>

          {/* Bento Card 4: Architecture Philosophy (4 cols) */}
          <AnimateOnScroll className="md:col-span-4" delay={0.2}>
            <Card className="h-full p-7 flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 mb-4">
                  <Zap className="w-4 h-4" />
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                  {t.about.stackPhilosophyLabel}
                </div>
                <h4 className="text-base font-semibold text-neutral-900 dark:text-white mb-2">
                  Performance-First
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {t.about.stackPhilosophyText}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-mono text-neutral-500 dark:text-neutral-400">
                <span>Bundle target</span>
                <span className="font-semibold text-neutral-900 dark:text-white">&lt; 40kB initial</span>
              </div>
            </Card>
          </AnimateOnScroll>

          {/* Bento Card 5: Tangible Metrics (4 cols) */}
          <AnimateOnScroll className="md:col-span-4" delay={0.25}>
            <Card className="h-full p-7 flex flex-col justify-between bg-neutral-900 text-white dark:bg-neutral-900/90 dark:border-neutral-800">
              <div>
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white mb-4">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1">
                  Track Record
                </div>
                <h4 className="text-base font-semibold text-white">
                  Proven Delivery
                </h4>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <span className="text-xs text-neutral-400">{t.about.yearsExp}</span>
                  <span className="text-2xl font-mono font-semibold text-white">
                    {SITE_CONFIG.yearsExperience}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <span className="text-xs text-neutral-400">{t.about.projectsDone}</span>
                  <span className="text-2xl font-mono font-semibold text-white">
                    {SITE_CONFIG.completedProjects}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-neutral-400">{t.about.satisfiedClients}</span>
                  <span className="text-2xl font-mono font-semibold text-emerald-400">
                    100%
                  </span>
                </div>
              </div>
            </Card>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
