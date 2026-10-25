"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { EXPERIENCES_DATA, ExperienceItem } from "@/content/experiences";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  const { locale, t } = useTranslation();

  return (
    <section id="experience" className="py-24 sm:py-32 bg-neutral-50/50 dark:bg-neutral-950/50 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.experience.sectionTitle}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div className="relative pl-6 sm:pl-8 border-l border-neutral-200 dark:border-neutral-800 space-y-12">
          {EXPERIENCES_DATA.map((item: ExperienceItem, index: number) => {
            const role = item.role[locale];
            const period = item.period[locale];
            const description = item.description[locale];

            return (
              <AnimateOnScroll key={item.id} delay={index * 0.1} className="relative">
                {/* Timeline node */}
                <span className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-neutral-900 border-2 border-neutral-900 dark:border-white shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 dark:bg-white" />
                </span>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
                      {role}
                    </h3>
                    <span className="text-xs font-mono font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 px-2.5 py-1 rounded-full">
                      {period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
                    {item.company}
                  </p>

                  <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-[11px] font-medium rounded-full border border-neutral-200/80 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 text-neutral-600 dark:text-neutral-400"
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

