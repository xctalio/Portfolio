"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { EXPERIENCES_DATA, ExperienceItem } from "@/content/experiences";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";

export function ExperienceSection() {
  const { locale, t } = useTranslation();

  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.experience.sectionTitle}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div className="relative pl-6 sm:pl-8 border-l border-neutral-200 dark:border-neutral-800 space-y-12">
          {EXPERIENCES_DATA.map((item: ExperienceItem, index: number) => {
            const role = item.role?.[locale] ?? item.role?.id ?? "";
            const period = item.period?.[locale] ?? item.period?.id ?? "";
            const summary = item.summary?.[locale] ?? (item as any).description?.[locale] ?? "";
            const bullets = item.bullets?.[locale] ?? [];

            return (
              <AnimateOnScroll key={item.id} delay={index * 0.1} className="relative">
                {/* Node indicator */}
                <span className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-neutral-900 border-2 border-neutral-900 dark:border-white shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 dark:bg-white" />
                </span>

                <div className="bg-white dark:bg-neutral-900/60 p-6 sm:p-7 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 shadow-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                      {role}
                    </h3>
                    <span className="text-xs font-mono font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-full">
                      {period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-3">
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                      {item.company}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-neutral-400" />
                      {item.location} ({item.type})
                    </span>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-4">
                    {summary}
                  </p>

                  {/* Bullet achievements */}
                  <ul className="space-y-2 mb-5">
                    {bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
