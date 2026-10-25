"use client";

import React, { useState } from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { SKILLS_DATA, SkillItem } from "@/content/skills";
import { Code2, Server, Wrench, Sparkles, Layers } from "lucide-react";

export function SkillsSection() {
  const { locale, t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { key: "all", label: "All Stack", icon: Layers },
    { key: "daily", label: t.skills.dailyDrivers, icon: Sparkles },
    { key: "frontend", label: t.skills.frameworks, icon: Code2 },
    { key: "backend", label: t.skills.backendAndCloud, icon: Server },
    { key: "tooling", label: t.skills.tooling, icon: Wrench },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-neutral-100/40 dark:bg-neutral-950/40 border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.skills.sectionTitle}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-xs"
                    : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200/60 dark:border-neutral-800/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Stack Grid with Practical Engineering Context */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill: SkillItem, index: number) => {
            const note = skill.note?.[locale] ?? skill.note?.id ?? "";

            return (
              <AnimateOnScroll key={skill.name} delay={(index % 4) * 0.05}>
                <Card
                  hoverEffect
                  className="h-full p-5 flex flex-col justify-between group border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/70"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <h4 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
                        {skill.name}
                      </h4>
                      {skill.badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                          {skill.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
                      {note}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-neutral-400 dark:text-neutral-500">Tier</span>
                    <span
                      className={`font-semibold ${
                        skill.level === "Advanced"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-neutral-700 dark:text-neutral-300"
                      }`}
                    >
                      {skill.level}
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
