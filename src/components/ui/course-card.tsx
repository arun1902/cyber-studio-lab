"use client";

import type { Course, CourseAccent } from "@/data/courses";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const themes: Record<
  CourseAccent,
  {
    card: string;
    icon: string;
    badge: string;
    chip: string;
    divider: string;
    cta: string;
    title: string;
    body: string;
    muted: string;
  }
> = {
  purple: {
    card: "border-transparent bg-[linear-gradient(165deg,#2f1c6a_0%,#1c0f45_55%,#140a33_100%)] text-white shadow-[0_22px_50px_rgba(47,28,106,0.28)]",
    icon: "bg-white/15 text-white",
    badge: "border-white/20 bg-white/10 text-white",
    chip: "bg-white/10 text-white/85",
    divider: "border-white/15",
    cta: "text-white",
    title: "text-white",
    body: "text-white/70",
    muted: "text-white/60",
  },
  blue: {
    card: "border-[#cfe3ff] bg-[linear-gradient(165deg,#eef6ff_0%,#dcebff_100%)]",
    icon: "bg-[#3b82f6] text-white",
    badge: "border-[#93c5fd] bg-white/70 text-[#1d4ed8]",
    chip: "bg-white/80 text-[#1e3a8a]/80",
    divider: "border-[#bfdbfe]",
    cta: "text-[#2563eb]",
    title: "text-paper",
    body: "text-mist",
    muted: "text-mist",
  },
  lime: {
    card: "border-[#c6f0d8] bg-[linear-gradient(165deg,#eefbf4_0%,#d8f5e6_100%)]",
    icon: "bg-[#00b67a] text-white",
    badge: "border-[#86efac] bg-white/70 text-[#047857]",
    chip: "bg-white/80 text-[#065f46]/80",
    divider: "border-[#bbf7d0]",
    cta: "text-[#059669]",
    title: "text-paper",
    body: "text-mist",
    muted: "text-mist",
  },
  violet: {
    card: "border-[#e4d7ff] bg-[linear-gradient(165deg,#f5f0ff_0%,#ebe0ff_100%)]",
    icon: "bg-[#673de6] text-white",
    badge: "border-[#c4b5fd] bg-white/70 text-[#5b21b6]",
    chip: "bg-white/80 text-[#4c1d95]/75",
    divider: "border-[#ddd6fe]",
    cta: "text-[#673de6]",
    title: "text-paper",
    body: "text-mist",
    muted: "text-mist",
  },
  cyan: {
    card: "border-[#ffe2b8] bg-[linear-gradient(165deg,#fff8ec_0%,#ffefd2_100%)]",
    icon: "bg-[#f5a524] text-white",
    badge: "border-[#fcd34d] bg-white/70 text-[#b45309]",
    chip: "bg-white/80 text-[#92400e]/80",
    divider: "border-[#fde68a]",
    cta: "text-[#d97706]",
    title: "text-paper",
    body: "text-mist",
    muted: "text-mist",
  },
};

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const reduced = usePrefersReducedMotion();
  const theme = themes[course.accent];

  return (
    <motion.div
      className="group relative h-full"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/courses/${course.slug}`}
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border p-6 transition-[transform,box-shadow] duration-400 hover:-translate-y-1",
          theme.card,
        )}
        data-cursor="Explore"
      >
        <div className="relative -mx-6 -mt-6 mb-5 h-52 overflow-hidden sm:h-56">
          <Image
            src={course.cover}
            alt={`${course.title} learning program`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-40 blur-2xl"
          style={{
            background:
              course.accent === "purple"
                ? "rgba(139,92,246,0.55)"
                : course.accent === "blue"
                  ? "rgba(59,130,246,0.35)"
                  : course.accent === "lime"
                    ? "rgba(0,182,122,0.3)"
                    : course.accent === "violet"
                      ? "rgba(103,61,230,0.28)"
                      : "rgba(245,165,36,0.35)",
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div className={cn("grid h-12 w-12 place-items-center rounded-2xl text-xs font-bold tracking-[0.08em]", theme.icon)}>
            {course.iconLabel}
          </div>
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em]",
              theme.badge,
            )}
          >
            {course.duration}
          </span>
        </div>

        <h3 className={cn("relative mt-5 font-sans text-xl font-semibold tracking-[-0.015em]", theme.title)}>
          {course.title}
        </h3>
        <p className={cn("relative mt-2 text-sm leading-6", theme.body)}>{course.summary}</p>
        <p className={cn("relative mt-3 text-xs leading-5", theme.muted)}>
          Outcomes: {course.skills.slice(0, 2).join(" · ")}
        </p>
        <p className={cn("relative mt-1 flex-1 text-xs leading-5", theme.muted)}>
          Projects: {course.projects.slice(0, 2).join(" · ")}
        </p>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {course.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className={cn("rounded-full px-2.5 py-1 text-[0.7rem] font-medium", theme.chip)}>
              {tech}
            </span>
          ))}
        </div>

        <div className={cn("relative mt-6 flex items-center justify-between border-t pt-4 text-sm", theme.divider)}>
          <span className={theme.muted}>{course.level}</span>
          <span className={cn("inline-flex items-center gap-1 font-semibold", theme.cta)}>
            Explore
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
