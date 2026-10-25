"use client";

import React, { useState } from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { PROJECTS_DATA, ProjectItem } from "@/content/projects";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";

export function ProjectsSection() {
  const { locale, t } = useTranslation();
  const [filter, setFilter] = useState<string>("all");

  const filterTabs = [
    { key: "all", label: t.projects.all },
    { key: "saas", label: "SaaS" },
    { key: "web", label: "Web App" },
    { key: "design", label: "Design System" },
  ];

  const filteredProjects =
    filter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 sm:py-32 border-t border-neutral-100 dark:border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.projects.sectionTitle}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                filter === tab.key
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                  : "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project: ProjectItem, index: number) => {
            const tagline = project.tagline[locale];
            const description = project.description[locale];

            return (
              <AnimateOnScroll key={project.id} delay={(index % 2) * 0.1}>
                <Card
                  hoverEffect
                  className="group flex flex-col justify-between h-full p-6 sm:p-8 overflow-hidden"
                >
                  <div>
                    {/* Visual Preview Placeholder */}
                    <div className="w-full aspect-16/10 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 mb-6 flex flex-col items-center justify-center relative overflow-hidden border border-neutral-200/50 dark:border-neutral-700/50">
                      <div className="absolute inset-0 bg-radial from-neutral-200/40 dark:from-neutral-700/20 to-transparent" />
                      <div className="relative text-center px-6">
                        <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 block mb-1">
                          {project.category}
                        </span>
                        <h4 className="text-lg font-semibold text-neutral-800 dark:text-neutral-200">
                          {project.title}
                        </h4>
                      </div>
                    </div>

                    {/* Meta & Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>

                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                      {tagline}
                    </p>
                  </div>

                  {/* Links */}
                  <div className="mt-6 pt-5 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs font-medium">
                    <div className="flex items-center gap-4">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-neutral-900 dark:text-neutral-100 hover:underline"
                        >
                          <span>{t.projects.viewLive}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>{t.projects.viewCode}</span>
                        </a>
                      )}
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

