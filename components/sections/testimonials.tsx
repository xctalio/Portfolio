"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { TESTIMONIALS_DATA, TestimonialItem } from "@/content/testimonials";
import { Quote, CheckCircle } from "lucide-react";

export function TestimonialsSection() {
  const { locale, t } = useTranslation();

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-neutral-100/30 dark:bg-neutral-950/30 border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.testimonials.sectionTitle}
          title={t.testimonials.title}
          subtitle={t.testimonials.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item: TestimonialItem, index: number) => {
            const quote = item.quote?.[locale] ?? item.quote?.id ?? "";
            const role = item.role?.[locale] ?? item.role?.id ?? "";

            return (
              <AnimateOnScroll key={item.id} delay={index * 0.1}>
                <Card
                  hoverEffect
                  className="h-full flex flex-col justify-between p-7 sm:p-8 relative bg-white dark:bg-neutral-900/70 border-neutral-200/80 dark:border-neutral-800/80"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-7 h-7 text-neutral-300 dark:text-neutral-700" />
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
                        {item.projectTag}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal mb-6">
                      “{quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center font-semibold text-xs tracking-wider">
                        {item.initials}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                          {item.name}
                        </h4>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {role}, {item.company}
                        </p>
                      </div>
                    </div>

                    <span title="Verified Collaborator">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    </span>
                  </div>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
