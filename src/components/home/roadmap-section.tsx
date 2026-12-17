"use client";

import { Reveal } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { FilterChip } from "@/components/ui/filter-chip";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses, type Course } from "@/data/courses";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

function WeekCard({
  week,
  open,
  onToggle,
}: {
  week: Course["curriculum"][number];
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="min-w-[260px] flex-1">
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "w-full rounded-2xl border px-4 py-4 text-left transition-colors",
          open ? "border-blue/50 bg-blue/10" : "border-line bg-ink-secondary/70 hover:border-purple/40",
        )}
        aria-expanded={open}
        data-cursor="Open"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-blue">Week {week.week}</span>
          {week.milestone && <Badge tone="lime">Milestone</Badge>}
        </div>
        <p className="mt-2 font-display text-lg tracking-[-0.03em] text-paper">{week.title}</p>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-3 rounded-2xl border border-line bg-black/30 p-4 text-sm text-mist">
              <div>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/70">Topics</p>
                <ul className="mt-2 space-y-1">
                  {week.topics.map((topic) => (
                    <li key={topic}>• {topic}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/70">Assignment</p>
                <p className="mt-1 text-paper/85">{week.assignment}</p>
              </div>
              {week.milestone && (
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-lime">Project milestone</p>
                  <p className="mt-1 text-paper/85">{week.milestone}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function RoadmapSection() {
  const reduced = usePrefersReducedMotion();
  const [activeSlug, setActiveSlug] = useState(courses[0].slug);
  const [openWeek, setOpenWeek] = useState(1);
  const course = useMemo(() => courses.find((item) => item.slug === activeSlug) ?? courses[0], [activeSlug]);

  return (
    <section id="roadmap" className="landing-section">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            eyebrow="12-week roadmap"
            title={
              <>
                Your learning journey,
                <span className="text-gradient"> week by week.</span>
              </>
            }
            description="Pick a program to preview the interactive roadmap. Every course moves from foundations to a shipped capstone."
          />
        </Reveal>

        <div className="mt-7 flex flex-wrap gap-2">
          {courses.map((item) => (
            <FilterChip
              key={item.slug}
              active={activeSlug === item.slug}
              onClick={() => {
                setActiveSlug(item.slug);
                setOpenWeek(1);
              }}
            >
              {item.shortTitle}
            </FilterChip>
          ))}
        </div>

        <GlassCard className="mt-5 overflow-hidden p-4 md:p-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-blue">{course.title}</p>
              <p className="mt-2 text-sm text-mist">Expand any week for topics, assignments, and milestones.</p>
            </div>
            <Badge tone="purple">12 weeks</Badge>
          </div>

          <div className="relative mb-6 hidden h-2 overflow-hidden rounded-full bg-white/5 md:block">
            <motion.div
              className="h-full rounded-full bg-[image:var(--gradient-cta)]"
              initial={false}
              animate={{ width: `${(openWeek / 12) * 100}%` }}
              transition={reduced ? { duration: 0 } : { duration: 0.35 }}
            />
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:gap-3 md:overflow-x-auto md:pb-2">
            {course.curriculum.map((week) => (
              <WeekCard
                key={`${course.slug}-${week.week}`}
                week={week}
                open={openWeek === week.week}
                onToggle={() => setOpenWeek((current) => (current === week.week ? 0 : week.week))}
              />
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
