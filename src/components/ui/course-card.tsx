"use client";

import { Badge } from "@/components/ui/badge";
import type { Course } from "@/data/courses";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { useRef } from "react";

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.14), transparent 45%)`;

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 10);
    rotateY.set((px - 0.5) * 12);
    glareX.set(px * 100);
    glareY.set(py * 100);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  }

  return (
    <motion.div
      ref={ref}
      className={cn("group relative h-full", course.glowClass)}
      style={reduced ? undefined : { rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/courses/${course.slug}`}
        className="glass-border relative flex h-full flex-col overflow-hidden rounded-[1.35rem] bg-ink-secondary p-6 transition-transform duration-300 group-hover:-translate-y-1"
        data-cursor="Explore"
      >
        <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glare }} />
        <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80", course.accentClass)} />

        <div className="relative flex items-start justify-between gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-black/30 font-mono text-xs tracking-[0.14em] text-paper">
            {course.iconLabel}
          </div>
          <Badge tone="mist">{course.duration}</Badge>
        </div>

        <h3 className="relative mt-5 font-display text-xl font-semibold tracking-[-0.015em] text-paper">{course.shortTitle}</h3>
        <p className="relative mt-2 flex-1 text-sm leading-6 text-mist">{course.summary}</p>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {course.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-md border border-line bg-black/20 px-2 py-1 text-[0.7rem] text-paper/80">
              {tech}
            </span>
          ))}
        </div>

        <div className="relative mt-6 flex items-center justify-between border-t border-line pt-4 text-sm text-paper">
          <span className="text-mist">{course.level}</span>
          <span className="inline-flex items-center gap-1 font-medium text-blue">
            Explore course
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
