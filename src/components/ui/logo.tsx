"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="csl-mark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#673DE6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#csl-mark)" />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="var(--font-source), sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.04em"
      >
        CSL
      </text>
    </svg>
  );
}

export function Logo({
  className = "",
  compact = false,
  invert = false,
}: {
  className?: string;
  compact?: boolean;
  invert?: boolean;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="CYBER STUDIO LAB, home"
    >
      <LogoMark className={compact ? "h-9 w-9" : "h-10 w-10"} />
      <motion.span
        className={cn(
          "text-[0.95rem] font-semibold tracking-[-0.02em] sm:text-base",
          invert ? "text-white" : "text-paper",
        )}
        initial={reduced ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        Cyber Studio Lab
      </motion.span>
    </Link>
  );
}
