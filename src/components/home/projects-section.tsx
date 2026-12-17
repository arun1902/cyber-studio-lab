"use client";

import { Reveal } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { FilterChip } from "@/components/ui/filter-chip";
import { SectionHeading } from "@/components/ui/section-heading";
import { showcaseProjects, type ProjectCardTone } from "@/data/projects";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";

const featuredIds = [
  "ai-chatbot",
  "doc-intelligence",
  "ai-automation",
  "dockerized-web",
  "cicd-pipeline",
  "cloud-deploy",
  "rest-api",
  "student-system",
] as const;

const filters = ["All", "AI Development", "DevOps", "Python"] as const;

const toneClass: Record<ProjectCardTone, string> = {
  lilac: "bg-[linear-gradient(160deg,#efeaff_0%,#e4dbff_100%)]",
  sky: "bg-[linear-gradient(160deg,#e8f2ff_0%,#d9ebff_100%)]",
  mint: "bg-[linear-gradient(160deg,#e9fbf3_0%,#d5f5e8_100%)]",
  sand: "bg-[linear-gradient(160deg,#fff6e8_0%,#ffe8c8_100%)]",
  white: "bg-[linear-gradient(160deg,#f4f4f5_0%,#eaeaec_100%)]",
};

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [activeId, setActiveId] = useState<string | null>(null);

  const featured = useMemo(
    () => featuredIds.map((id) => showcaseProjects.find((project) => project.id === id)).filter((project) => project != null),
    [],
  );
  const projects = useMemo(
    () => (filter === "All" ? featured : featured.filter((project) => project.category === filter)),
    [featured, filter],
  );
  const active = featured.find((project) => project.id === activeId) ?? null;

  return (
    <section id="projects" className="landing-section section-band-light !py-12 md:!py-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            align="center"
            title={
              <>
                Build work you can
                <br />
                demo with confidence
              </>
            }
            description="Guided educational projects inside the curriculum — designed to look and feel like real product work."
          />
        </Reveal>

        <div className="mx-auto mt-6 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full bg-ink-secondary p-1">
          {filters.map((item) => (
            <FilterChip key={item} active={filter === item} onClick={() => setFilter(item)}>
              {item}
            </FilterChip>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.03}>
              <button type="button" className="group w-full text-left" onClick={() => setActiveId(project.id)}>
                <div
                  className={cn(
                    "relative aspect-[3/4] overflow-hidden rounded-[1.35rem] transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_22px_50px_rgba(16,12,40,0.14)]",
                    toneClass[project.cardTone],
                  )}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,12,40,0.08)_0%,transparent_28%,rgba(16,12,40,0.82)_100%)]" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[0.65rem] font-medium text-white backdrop-blur-md">
                    {project.category}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-3.5 md:p-4">
                    <p className="font-sans text-sm font-semibold leading-snug tracking-[-0.02em] text-white md:text-base">
                      {project.title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-[0.7rem] text-white/75 md:text-xs">
                      {project.stack.slice(0, 2).join(" · ")}
                    </p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-[1.5rem] bg-white shadow-2xl"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={cn("relative h-56 overflow-hidden sm:h-64", toneClass[active.cardTone])}>
                <Image src={active.image} alt={`${active.title} preview`} fill sizes="576px" className="object-cover" />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge tone="purple">Guided educational project</Badge>
                    <h3 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.02em] text-paper">{active.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="rounded-full border border-line px-3 py-2 text-sm text-mist hover:text-paper"
                    onClick={() => setActiveId(null)}
                  >
                    Close
                  </button>
                </div>
                <p className="mt-3 text-sm leading-7 text-mist">{active.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-ink-secondary px-3 py-1 text-xs text-paper">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
