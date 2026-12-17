"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export function AnimatedBackground({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <div
        className={cn(
          "absolute -right-[12%] top-[-8%] h-[55vh] w-[55vh] rounded-full bg-sky-400/20 blur-[120px]",
          !reduced && "orb-drift-b",
        )}
      />
      <div
        className={cn(
          "absolute -left-[16%] bottom-[-18%] h-[45vh] w-[45vh] rounded-full bg-indigo-400/15 blur-[130px]",
          !reduced && "orb-drift-a",
        )}
      />
      <div
        className={cn(
          "absolute left-[40%] top-[30%] h-[30vh] w-[30vh] rounded-full bg-lime/10 blur-[100px]",
          !reduced && "orb-drift-a",
        )}
      />
    </div>
  );
}
