"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-neutral-900/90 text-white dark:bg-white/90 dark:text-neutral-950 shadow-lg backdrop-blur-md border border-neutral-700/40 dark:border-white/20 hover:scale-105 active:scale-95 transition-all duration-200 animate-in fade-in zoom-in-90"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}

