"use client";

import React from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { TESTIMONIALS_DATA, TestimonialItem } from "@/content/testimonials";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  const { locale, t } = useTranslation();

  return (
    <section id="testimonials" className="py-24 sm:py-32 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.testimonials.sectionTitle}
          title={t.testimonials.title}
          subtitle={t.testimonials.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item: TestimonialItem, index: number) => {
            const quote = item.quote[locale];
            const role = item.role[locale];

            return (
              <AnimateOnScroll key={item.id} delay={index * 0.1}>
                <Card
                  hoverEffect
                  className="h-full flex flex-col justify-between p-7 sm:p-8 relative"
                >
                  <Quote className="w-8 h-8 text-neutral-200 dark:text-neutral-800 mb-4" />

                  <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed italic font-normal mb-6 flex-1">
                    “{quote}”
                  </p>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center font-semibold text-xs text-neutral-800 dark:text-neutral-200">
                      {item.avatar}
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
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

