"use client";

import { Reveal } from "@/components/animations/reveal";
import { courses, type CourseAccent } from "@/data/courses";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { Check, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";

const look: Record<
  CourseAccent,
  {
    pill: string;
    stage: string;
    node: string;
    nodeActive: string;
    line: string;
    image: string;
  }
> = {
  purple: {
    pill: "linear-gradient(120deg,#8b5cf6,#2f1c6a)",
    stage: "from-[#2f1c6a] via-[#3b2490] to-[#140a33]",
    node: "border-[#e7e7ea] bg-white text-[#1d1e20] hover:border-[#c4b5fd]",
    nodeActive: "border-transparent bg-[#2f1c6a] text-white shadow-[0_16px_40px_rgba(47,28,106,0.28)]",
    line: "bg-[#e4e4e7]",
    image: "/projects/programs/prog-ai.jpg",
  },
  blue: {
    pill: "#2563eb",
    stage: "from-[#0b1f44] via-[#12306a] to-[#071428]",
    node: "border-[#bfdbfe] bg-white/70 text-[#334155] hover:bg-white",
    nodeActive: "border-transparent bg-[#1d4ed8] text-white shadow-[0_16px_40px_rgba(29,78,216,0.25)]",
    line: "bg-[#93c5fd]/50",
    image: "/projects/programs/prog-devops.jpg",
  },
  lime: {
    pill: "#059669",
    stage: "from-[#052e16] via-[#064e3b] to-[#022c22]",
    node: "border-[#a7f3d0] bg-white/70 text-[#14532d] hover:bg-white",
    nodeActive: "border-transparent bg-[#047857] text-white shadow-[0_16px_40px_rgba(4,120,87,0.22)]",
    line: "bg-[#6ee7b7]/60",
    image: "/projects/programs/prog-python.jpg",
  },
  violet: {
    pill: "#673de6",
    stage: "from-[#1e1033] via-[#2f1c6a] to-[#140a33]",
    node: "border-[#ddd6fe] bg-white/70 text-[#4c1d95] hover:bg-white",
    nodeActive: "border-transparent bg-[#673de6] text-white shadow-[0_16px_40px_rgba(103,61,230,0.22)]",
    line: "bg-[#c4b5fd]/60",
    image: "/projects/programs/prog-fullstack.jpg",
  },
  cyan: {
    pill: "#d97706",
    stage: "from-[#431407] via-[#7c2d12] to-[#1c0a04]",
    node: "border-[#fed7aa] bg-white/70 text-[#9a3412] hover:bg-white",
    nodeActive: "border-transparent bg-[#c2410c] text-white shadow-[0_16px_40px_rgba(194,65,12,0.22)]",
    line: "bg-[#fdba74]/70",
    image: "/projects/programs/prog-cyber.jpg",
  },
};

export function RoadmapSection() {
  const reduced = usePrefersReducedMotion();
  const [activeSlug, setActiveSlug] = useState(courses[0].slug);
  const [openWeek, setOpenWeek] = useState(1);
  const course = useMemo(() => courses.find((item) => item.slug === activeSlug) ?? courses[0], [activeSlug]);
  const theme = look[course.accent];
  const week = course.curriculum.find((item) => item.week === openWeek) ?? course.curriculum[0];

  return (
    <section id="roadmap" className="landing-section section-band-light !py-12 md:!py-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d9cff7] bg-[#f3eeff] px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-purple">
              Structured learning path
            </p>
            <h2 className="mt-5 font-sans text-[clamp(2.1rem,4.8vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-paper">
              Three months.
              <br />
              Twelve weeks.
              <br />
              <span className="text-purple">One clear roadmap.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-7 text-mist">
              Live sessions, practical assignments, and offline options where available —
              with a <span className="font-semibold text-paper">7-day free trial</span> to explore before you commit.
            </p>
            <div className="mx-auto mt-7 flex max-w-lg flex-wrap items-center justify-center gap-2.5">
              {[
                { label: "12 weeks", detail: "guided path" },
                { label: "Live + offline", detail: "flexible formats" },
                { label: "7-day trial", detail: "no payment needed" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border-2 border-[#e4dff2] bg-white px-4 py-2.5 text-left shadow-[0_8px_24px_rgba(16,12,40,0.04)]"
                >
                  <p className="text-sm font-semibold tracking-[-0.02em] text-paper">{item.label}</p>
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.08em] text-mist">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-7 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full bg-[#f4f4f5] p-1.5">
          {courses.map((item) => {
            const active = activeSlug === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => {
                  setActiveSlug(item.slug);
                  setOpenWeek(1);
                }}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  active ? "text-white" : "text-mist hover:text-paper",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="roadmap-tab-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: look[item.accent].pill }}
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-[1]">{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={course.slug}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className={cn("relative min-h-[460px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br p-7 md:min-h-[520px] md:p-10", theme.stage)}>
              <Image
                src={theme.image}
                alt={`${course.title} learning workspace`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center opacity-55"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(8,6,14,0.78)_0%,rgba(8,6,14,0.42)_46%,rgba(8,6,14,0.18)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,6,14,0.12)_0%,rgba(8,6,14,0.08)_45%,rgba(8,6,14,0.72)_100%)]" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${course.slug}-${week.week}`}
                  className="relative flex h-full flex-col"
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/75 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
                      {course.title}
                    </p>
                    {week.milestone ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur-sm">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        Milestone
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-7 font-sans text-[5rem] font-bold leading-none tracking-[-0.07em] text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.45)] md:text-[7rem]">
                    {String(week.week).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 max-w-lg font-sans text-[2rem] font-bold leading-[1.1] tracking-[-0.045em] text-white drop-shadow-[0_6px_22px_rgba(0,0,0,0.4)] md:text-[2.65rem]">
                    {week.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-white/80 md:text-base">{week.assignment}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {week.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-white/20 bg-white/12 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {week.milestone ? (
                    <p className="mt-auto pt-10 text-sm font-semibold text-white">You ship: {week.milestone}</p>
                  ) : (
                    <p className="mt-auto pt-10 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/70">
                      Week {week.week} of 12
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative max-h-[560px] overflow-y-auto rounded-[1.75rem] bg-[#f7f7f8] p-3 md:p-4">
              <div className={cn("absolute bottom-6 left-[1.65rem] top-6 w-px", theme.line)} aria-hidden="true" />
              <ol className="relative space-y-2">
                {course.curriculum.map((item) => {
                  const active = item.week === week.week;
                  return (
                    <li key={item.week}>
                      <button
                        type="button"
                        onClick={() => setOpenWeek(item.week)}
                        className={cn(
                          "relative flex w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left transition-colors",
                          active ? theme.nodeActive : theme.node,
                        )}
                      >
                        <span
                          className={cn(
                            "relative z-[1] mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold",
                            active ? "bg-white/20 text-current" : "bg-[#f3f0ff] text-[#1d1e20]",
                          )}
                        >
                          {active ? <Check className="h-3.5 w-3.5" /> : item.week}
                        </span>
                        <span>
                          <span className={cn("block text-[0.65rem] font-semibold uppercase tracking-[0.12em]", active ? "opacity-80" : "text-[#6b7280]")}>
                            Week {item.week}
                          </span>
                          <span className="mt-0.5 block font-sans text-[0.95rem] font-semibold tracking-[-0.02em] text-current">
                            {item.title}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
