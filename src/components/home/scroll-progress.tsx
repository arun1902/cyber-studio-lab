"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  if (reduced) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-[linear-gradient(90deg,#673de6,#8b5cf6,#a78bfa)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
