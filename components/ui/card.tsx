import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
}

export function Card({
  className,
  children,
  hoverEffect = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm dark:border-neutral-800/80 dark:bg-neutral-900/60 transition-all duration-300",
        hoverEffect && "hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

