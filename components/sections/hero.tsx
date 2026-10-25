"use client";

import React, { useState } from "react";
import { useTranslation } from "@/components/shared/language-context";
import { SITE_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Gauge,
  Sparkles,
  Check,
  Terminal,
  Eye,
  GitBranch,
  Layers,
  Cpu,
} from "lucide-react";

export function HeroSection() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<"preview" | "perf" | "code">("preview");
  const [interactiveCount, setInteractiveCount] = useState(64);
  const [liked, setLiked] = useState(false);

  return (
    <section className="relative min-h-[94vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Subtle Dot-Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-70 dark:opacity-35 pointer-events-none -z-20" />

      {/* Atmospheric Radial Gradient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[360px] bg-neutral-300/35 dark:bg-neutral-800/25 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full text-center">
        {/* Terminal / Status Badge Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0, 1] }}
          className="inline-flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          {/* Status pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md text-xs font-mono text-neutral-800 dark:text-neutral-200 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-neutral-400 dark:text-neutral-500 font-sans">status:</span>
            <span>{SITE_CONFIG.availability}</span>
          </div>

          {/* Location & Timezone pill */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200/60 dark:border-neutral-800/60 bg-neutral-100/70 dark:bg-neutral-900/40 text-xs font-mono text-neutral-500 dark:text-neutral-400">
            <span>{SITE_CONFIG.location}</span>
            <span>•</span>
            <span>{SITE_CONFIG.timezone}</span>
          </div>
        </motion.div>

        {/* Main Headings */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.25, 0.4, 0, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-xs font-mono tracking-wider text-neutral-400 dark:text-neutral-500 mb-3 flex items-center justify-center gap-1.5">
            <span className="text-emerald-500">$</span>
            <span>whoami</span>
            <span className="w-2 h-4 bg-neutral-400 dark:bg-neutral-500 animate-pulse inline-block" />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.08]">
            {t.hero.greeting}{" "}
            <span className="relative inline-block text-neutral-950 dark:text-white">
              {SITE_CONFIG.name}
              <span className="absolute left-0 bottom-1 w-full h-[3px] bg-neutral-900/80 dark:bg-white/80 rounded-full" />
            </span>
            .
          </h1>

          <p className="mt-5 text-xl sm:text-2xl font-medium text-neutral-800 dark:text-neutral-200">
            {t.hero.role}
          </p>

          <p className="mt-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed font-normal">
            {t.hero.tagline}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.25, 0.4, 0, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a href="#projects">
            <Button size="lg" className="gap-2 group shadow-sm">
              <span>{t.hero.ctaProjects}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" size="lg">
              {t.hero.ctaContact}
            </Button>
          </a>
        </motion.div>

        {/* IDE & Craft Workbench Mockup (Tamal Sen developer atmosphere + Apple precision) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.25, 0.4, 0, 1] }}
          className="mt-14 max-w-3xl mx-auto rounded-2xl border border-neutral-200/90 dark:border-neutral-800/90 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl shadow-xl overflow-hidden text-left"
        >
          {/* Editor Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100/70 dark:bg-neutral-950/70">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              
              <div className="ml-3 hidden sm:flex items-center gap-1.5 text-xs font-mono text-neutral-400 dark:text-neutral-500">
                <GitBranch className="w-3.5 h-3.5 text-emerald-500" />
                <span>main*</span>
                <span className="text-neutral-300 dark:text-neutral-700">•</span>
                <span>portfolio-workbench.tsx</span>
              </div>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex items-center gap-1 bg-neutral-200/60 dark:bg-neutral-800/60 p-1 rounded-lg text-xs font-medium">
              <button
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                  activeTab === "preview"
                    ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-semibold"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live UI</span>
              </button>

              <button
                onClick={() => setActiveTab("perf")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                  activeTab === "perf"
                    ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-semibold"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>Audit</span>
              </button>

              <button
                onClick={() => setActiveTab("code")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all ${
                  activeTab === "code"
                    ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs font-semibold"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Source</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Live Interactive Component Preview */}
          {activeTab === "preview" && (
            <div className="p-6 sm:p-8 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-md mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Zero Runtime Overhead
                  </div>
                  <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                    Interactive Component State
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Click the applaud button to trigger reactive state updates.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setLiked(!liked);
                    setInteractiveCount(liked ? interactiveCount - 1 : interactiveCount + 1);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 active:scale-95 ${
                    liked
                      ? "bg-rose-50 text-rose-600 border border-rose-200 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-400"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{liked ? "Craft Liked!" : "Applaud Craft"}</span>
                  <span className="font-mono bg-white/80 dark:bg-neutral-900/80 px-2 py-0.5 rounded-full text-[10px]">
                    {interactiveCount}
                  </span>
                </button>
              </div>

              {/* Live metrics cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6">
                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950/50 border border-neutral-100 dark:border-neutral-800/80">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                    Render Latency
                  </div>
                  <div className="text-2xl font-mono font-semibold text-neutral-900 dark:text-white mt-1">
                    ~16ms
                  </div>
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                    <Check className="w-3 h-3" /> 60fps Smooth Loop
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950/50 border border-neutral-100 dark:border-neutral-800/80">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                    Bundle Weight
                  </div>
                  <div className="text-2xl font-mono font-semibold text-neutral-900 dark:text-white mt-1">
                    &lt; 38kB
                  </div>
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Tree-shakeable
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-950/50 border border-neutral-100 dark:border-neutral-800/80">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                    A11y Compliance
                  </div>
                  <div className="text-2xl font-mono font-semibold text-neutral-900 dark:text-white mt-1">
                    WCAG AA
                  </div>
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Keyboard First
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Performance Audit */}
          {activeTab === "perf" && (
            <div className="p-6 sm:p-8 animate-in fade-in duration-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-base font-semibold text-neutral-900 dark:text-white">
                    Core Web Vitals Audit
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Real-world audited metrics on production deployments.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold border border-emerald-500/20">
                  100/100 Perfect
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Performance (LCP: 0.4s)
                    </span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">100%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Accessibility (Contrast & ARIA)
                    </span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">100%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Best Practices (HTTPS, Modern Formats)
                    </span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">100%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-neutral-700 dark:text-neutral-300">
                      SEO & Structured Metadata
                    </span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">100%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Code source with IDE line numbers */}
          {activeTab === "code" && (
            <div className="p-5 sm:p-6 bg-neutral-950 text-neutral-100 font-mono text-xs overflow-x-auto leading-relaxed animate-in fade-in duration-200">
              <div className="flex gap-4">
                <div className="select-none text-neutral-600 text-right space-y-0.5">
                  <div>01</div>
                  <div>02</div>
                  <div>03</div>
                  <div>04</div>
                  <div>05</div>
                  <div>06</div>
                  <div>07</div>
                  <div>08</div>
                  <div>09</div>
                  <div>10</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-neutral-500">// Next.js 16 Server Component (Strict TypeScript)</div>
                  <div>
                    <span className="text-indigo-400">export async function</span>{" "}
                    <span className="text-amber-300">ProductShowcase</span>
                    {"({"} <span className="text-sky-300">slug</span> {"}: "}
                    <span className="text-emerald-400">PageProps</span>
                    {") {"}
                  </div>
                  <div className="pl-4">
                    <span className="text-indigo-400">const</span> product ={" "}
                    <span className="text-indigo-400">await</span> getProduct(slug);
                  </div>
                  <div className="pl-4">
                    <span className="text-indigo-400">return</span> (
                  </div>
                  <div className="pl-8 text-neutral-300">
                    &lt;<span className="text-rose-400">section</span> className=
                    <span className="text-amber-200">
                      &quot;grid grid-cols-2 gap-8 py-16&quot;
                    </span>
                    &gt;
                  </div>
                  <div className="pl-12 text-neutral-300">
                    &lt;<span className="text-rose-400">ProductDetails</span> data=
                    {"{product}"} /&gt;
                  </div>
                  <div className="pl-8 text-neutral-300">
                    &lt;/<span className="text-rose-400">section</span>&gt;
                  </div>
                  <div className="pl-4">);</div>
                  <div>{"}"}</div>
                </div>
              </div>
            </div>
          )}

          {/* IDE Bottom Status Bar */}
          <div className="flex items-center justify-between px-4 py-2 border-t border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100/80 dark:bg-neutral-950/80 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Ready
              </span>
              <span>UTF-8</span>
              <span className="hidden sm:inline">TypeScript 5.x</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline">Prettier: Formatted</span>
              <span>Spaces: 2</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
