"use client";

import React, { useState } from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { SKILLS_DATA, SkillItem } from "@/content/skills";
import { Code2, Server, Wrench, Layers } from "lucide-react";

export function SkillsSection() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { key: "all", label: "All", icon: Layers },
    { key: "frontend", label: t.skills.frontend, icon: Code2 },
    { key: "backend", label: t.skills.backend, icon: Server },
    { key: "tools", label: t.skills.tools, icon: Wrench },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-neutral-50/50 dark:bg-neutral-950/50 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.skills.sectionTitle}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
        />

        {/* Category Tabs */}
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

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredSkills.map((skill: SkillItem, index: number) => (
            <AnimateOnScroll key={skill.name} delay={(index % 4) * 0.05}>
              <Card
                hoverEffect
                className="p-4 sm:p-5 flex items-center justify-between text-neutral-800 dark:text-neutral-200 group"
              >
                <span className="text-sm font-medium tracking-tight group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
                  {skill.name}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700 group-hover:bg-neutral-900 dark:group-hover:bg-white transition-colors" />
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

