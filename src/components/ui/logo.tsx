"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { motion } from "motion/react";
import Link from "next/link";

/** CSL monogram — geometric mark with purple → blue → lime stroke. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="csl-mark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="0.55" stopColor="#00CFFF" />
          <stop offset="1" stopColor="#B8FF5C" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="#10111A" stroke="url(#csl-mark)" strokeWidth="1.5" />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="url(#csl-mark)"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.04em"
      >
        CSL
      </text>
      <circle cx="32" cy="11" r="1.35" fill="#B8FF5C" />
    </svg>
  );
}

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const reduced = usePrefersReducedMotion();

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 bg-transparent leading-none ${className}`}
      aria-label="CYBER STUDIO LAB, home"
    >
      <motion.span
        className="inline-flex"
        whileHover={reduced ? undefined : { rotate: -4, scale: 1.04 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
      >
        <LogoMark className="h-9 w-9" />
      </motion.span>
      <span className="flex flex-col">
        <span className="font-display text-[0.98rem] font-semibold tracking-[-0.01em] text-paper md:text-[1.08rem]">
          Cyber Studio <span className="text-gradient">Lab</span>
        </span>
        {!compact && (
          <span className="mt-0.5 whitespace-nowrap font-sans text-[0.7rem] tracking-[-0.01em] text-mist transition-colors group-hover:text-paper">
            Learn. Build. Launch.
          </span>
        )}
      </span>
    </Link>
  );
}
