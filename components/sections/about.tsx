"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileDown, CheckCircle2 } from "lucide-react";

export function AboutSection() {
  const { t } = useTranslation();

  const stats = [
    { value: "5+", label: t.about.yearsExp },
    { value: "40+", label: t.about.projectsDone },
    { value: "99%", label: t.about.satisfiedClients },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.about.sectionTitle}
          title={t.about.title}
          centered={false}
          className="max-w-3xl"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Visual Card / Avatar */}
          <AnimateOnScroll className="lg:col-span-5" delay={0.1}>
            <div className="relative rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900 aspect-4/5 flex flex-col justify-end p-8 shadow-sm">
              <div className="absolute inset-0 bg-radial from-neutral-200/50 dark:from-neutral-800/50 to-transparent" />
              
              {/* Minimalist Graphic Representation */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10 dark:opacity-20 pointer-events-none">
                <span className="text-9xl font-mono font-bold tracking-tighter">DEV</span>
              </div>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-neutral-950/90 text-xs font-medium text-neutral-800 dark:text-neutral-200 backdrop-blur-md mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Available Worldwide (Remote)</span>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
                  Octa R.A
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  Banda Aceh, Indonesia (UTC+7)
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right Column: Bio & Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <AnimateOnScroll delay={0.15}>
              <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                {t.about.p1}
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t.about.p2}
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.25}>
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {t.about.p3}
              </p>
            </AnimateOnScroll>

            {/* Metrics */}
            <AnimateOnScroll delay={0.3} className="pt-4">
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                  <Card key={i} className="p-4 sm:p-5 text-center">
                    <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                      {stat.label}
                    </div>
                  </Card>
                ))}
              </div>
            </AnimateOnScroll>

            {/* Action */}
            <AnimateOnScroll delay={0.35} className="pt-2">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" className="gap-2">
                  <FileDown className="w-4 h-4" />
                  <span>{t.about.downloadResume}</span>
                </Button>
              </a>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

