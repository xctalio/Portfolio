"use client";

import React, { useState } from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";
import { Card } from "@/components/ui/card";
import { PROJECTS_DATA, ProjectItem } from "@/content/projects";
import { ExternalLink, ArrowUpRight, CheckCircle, Sparkles, Terminal } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";

export function ProjectsSection() {
  const { locale, t } = useTranslation();
  const [filter, setFilter] = useState<string>("all");

  const filterTabs = [
    { key: "all", label: t.projects.all },
    { key: "saas", label: "SaaS & Systems" },
    { key: "design", label: "Design Systems" },
    { key: "tooling", label: "Developer Tooling" },
  ];

  const filteredProjects =
    filter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filter);

  // Top 2 featured for alternating showcase (Tamal Sen style), rest in grid
  const featuredShowcase = filteredProjects.slice(0, 2);
  const secondaryProjects = filteredProjects.slice(2);

  return (
    <section id="projects" className="py-24 sm:py-32 border-t border-neutral-200/60 dark:border-neutral-800/60 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          badge={t.projects.sectionTitle}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                filter === tab.key
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-xs"
                  : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200/60 dark:border-neutral-800/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Part 1: Alternating Featured Case Studies (Tamal Sen inspired showcase) */}
        <div className="space-y-16 mb-20">
          {featuredShowcase.map((project: ProjectItem, index: number) => {
            const tagline = project.tagline?.[locale] ?? project.tagline?.id ?? "";
            const description = project.description?.[locale] ?? project.description?.id ?? "";
            const highlights = project.highlights?.[locale] ?? project.highlights?.id ?? [];
            const isReversed = index % 2 === 1;

            return (
              <AnimateOnScroll key={project.id} delay={index * 0.1}>
                <div className="rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/90 dark:bg-neutral-900/60 backdrop-blur-sm p-6 sm:p-10 shadow-sm overflow-hidden group">
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
                    
                    {/* Visual Browser Window Frame (Col 7) */}
                    <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                      <div className="rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-950 overflow-hidden shadow-md group-hover:border-neutral-400 dark:group-hover:border-neutral-700 transition-all duration-300">
                        {/* Browser Bar */}
                        <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900/90 border-b border-neutral-800">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                          </div>
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-neutral-800/60 text-[11px] font-mono text-neutral-400">
                            <Terminal className="w-3 h-3 text-neutral-500" />
                            <span>https://{project.slug}.dev</span>
                          </div>
                          <div className="w-8" />
                        </div>

                        {/* Interactive UI Mockup Graphic */}
                        <div className="p-7 sm:p-9 aspect-16/10 flex flex-col justify-between relative bg-radial from-neutral-800/40 via-neutral-900/80 to-neutral-950">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider font-semibold bg-white/10 text-neutral-200 border border-white/10 backdrop-blur-md">
                              {project.category}
                            </span>
                            {project.stats && (
                              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                                <Sparkles className="w-3.5 h-3.5" />
                                {project.stats}
                              </span>
                            )}
                          </div>

                          {/* Schematic UI preview */}
                          <div className="space-y-3 py-6">
                            <div className="flex items-center justify-between">
                              <div className="h-3 w-1/3 bg-neutral-700 rounded-full" />
                              <div className="h-3 w-16 bg-emerald-500/30 rounded-full" />
                            </div>
                            <div className="grid grid-cols-3 gap-2.5 pt-2">
                              <div className="h-16 rounded-xl bg-neutral-900/80 border border-neutral-800 p-2.5 flex flex-col justify-between">
                                <div className="h-2 w-1/2 bg-neutral-700 rounded-full" />
                                <div className="h-4 w-3/4 bg-white/20 rounded-md" />
                              </div>
                              <div className="h-16 rounded-xl bg-neutral-900/80 border border-neutral-800 p-2.5 flex flex-col justify-between">
                                <div className="h-2 w-1/2 bg-neutral-700 rounded-full" />
                                <div className="h-4 w-3/4 bg-emerald-400/30 rounded-md" />
                              </div>
                              <div className="h-16 rounded-xl bg-neutral-900/80 border border-neutral-800 p-2.5 flex flex-col justify-between">
                                <div className="h-2 w-1/2 bg-neutral-700 rounded-full" />
                                <div className="h-4 w-3/4 bg-white/20 rounded-md" />
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                            <span>// Strict TypeScript • Zero Layout Shift</span>
                            <span className="text-emerald-500">Active Node</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content & Details (Col 5) */}
                    <div className={`lg:col-span-5 flex flex-col justify-between ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 mb-2">
                          <span>{t.projects.featuredTag}</span>
                          <span>•</span>
                          <span>0{index + 1}</span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 mb-3">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed mb-4">
                          {description || tagline}
                        </p>

                        {/* Technical Highlights */}
                        <div className="mb-6 space-y-2">
                          {highlights.map((bullet, i) => (
                            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{bullet}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-xs font-mono font-medium rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/60"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 transition-opacity shadow-xs"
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
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span>{t.projects.viewCode}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>

        {/* Part 2: Secondary / Other Noteworthy Works Grid */}
        {secondaryProjects.length > 0 && (
          <div>
            <div className="mb-8 text-center sm:text-left">
              <h3 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {t.projects.otherWorks}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryProjects.map((project: ProjectItem, index: number) => {
                const tagline = project.tagline?.[locale] ?? project.tagline?.id ?? "";

                return (
                  <AnimateOnScroll key={project.id} delay={index * 0.1}>
                    <Card
                      hoverEffect
                      className="group flex flex-col justify-between h-full p-6 border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60"
                    >
                      <div>
                        {/* Mini frame */}
                        <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-100 dark:border-neutral-800">
                          <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                            {project.category}
                          </span>
                          {project.stats && (
                            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                              {project.stats}
                            </span>
                          )}
                        </div>

                        <h4 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors flex items-center justify-between">
                          <span>{project.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                        </h4>

                        <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                          {tagline}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-[11px] font-mono rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-medium">
                        <div className="flex items-center gap-4">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-neutral-900 dark:text-neutral-100 hover:underline"
                            >
                              <span>{t.projects.viewLive}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                            >
                              <GithubIcon className="w-3 h-3" />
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
        )}
      </div>
    </section>
  );
}
