import React from "react";
import { cn } from "@/lib/utils";
import { AnimateOnScroll } from "@/components/shared/animate-on-scroll";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <AnimateOnScroll className={cn("mb-14 md:mb-18", centered && "text-center", className)}>
      {badge && (
        <span className="inline-block px-3.5 py-1 text-xs font-semibold tracking-wider text-neutral-500 uppercase bg-neutral-100 rounded-full dark:bg-neutral-800 dark:text-neutral-400 mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </AnimateOnScroll>
  );
}

