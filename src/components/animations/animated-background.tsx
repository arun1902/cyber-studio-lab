"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export function AnimatedBackground({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <div className="grid-field absolute inset-0 opacity-70" />
      <div
        className={cn(
          "absolute -left-[10%] top-[8%] h-[420px] w-[420px] rounded-full bg-purple/20 blur-[100px]",
          !reduced && "orb-drift-a",
        )}
      />
      <div
        className={cn(
          "absolute -right-[8%] top-[18%] h-[380px] w-[380px] rounded-full bg-blue/15 blur-[110px]",
          !reduced && "orb-drift-b",
        )}
      />
      <div
        className={cn(
          "absolute bottom-[-10%] left-[30%] h-[320px] w-[320px] rounded-full bg-lime/10 blur-[120px]",
          !reduced && "orb-drift-a",
        )}
      />
      {!reduced && (
        <div className="scan-line absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue/40 to-transparent" />
      )}
    </div>
  );
}
