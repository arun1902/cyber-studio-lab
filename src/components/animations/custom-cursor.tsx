"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const reduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const hover = useMotionValue(0);

  // Soft trailing ring
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.35, restDelta: 0.001 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.35, restDelta: 0.001 });
  const ringScale = useSpring(hover, { stiffness: 300, damping: 24, mass: 0.25 });

  // Center with half-size offsets so transform stays GPU-only
  const ringDrawX = useTransform(ringX, (value) => value - 14);
  const ringDrawY = useTransform(ringY, (value) => value - 14);
  const dotDrawX = useTransform(mouseX, (value) => value - 3);
  const dotDrawY = useTransform(mouseY, (value) => value - 3);
  const ringVisualScale = useTransform(ringScale, [0, 1], [1, 1.4]);
  const dotVisualScale = useTransform(ringScale, [0, 1], [1, 1.2]);

  useEffect(() => {
    if (reduced) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(finePointer.matches);
    sync();
    finePointer.addEventListener("change", sync);
    return () => finePointer.removeEventListener("change", sync);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("has-custom-cursor");
      return;
    }

    document.body.classList.add("has-custom-cursor");
    let hovering = false;

    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (opacity.get() !== 1) opacity.set(1);

      const interactive = Boolean(
        (event.target as HTMLElement | null)?.closest(
          "a, button, [role='button'], input, textarea, select, [data-cursor]",
        ),
      );

      if (interactive !== hovering) {
        hovering = interactive;
        hover.set(interactive ? 1 : 0);
      }
    };

    const onLeave = () => opacity.set(0);
    const onDown = () => hover.set(hovering ? 1.15 : 0.35);
    const onUp = () => hover.set(hovering ? 1 : 0);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mouseX, mouseY, opacity, hover]);

  if (!enabled || reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      <motion.div
        className="absolute top-0 left-0 h-7 w-7 rounded-full border border-[#00CFFF] will-change-transform"
        style={{
          x: ringDrawX,
          y: ringDrawY,
          scale: ringVisualScale,
          opacity,
          boxShadow: "0 0 14px rgba(0, 207, 255, 0.28)",
        }}
      />
      <motion.div
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-white will-change-transform"
        style={{
          x: dotDrawX,
          y: dotDrawY,
          scale: dotVisualScale,
          opacity,
          boxShadow: "0 0 10px rgba(255, 255, 255, 0.65)",
        }}
      />
    </div>
  );
}
