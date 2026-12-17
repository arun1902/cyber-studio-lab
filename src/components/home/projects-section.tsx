"use client";

import { Reveal } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { FilterChip } from "@/components/ui/filter-chip";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { showcaseProjects } from "@/data/projects";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";

const filters = ["All", "AI Development", "DevOps", "Python", "Full Stack", "Cybersecurity"] as const;

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [activeId, setActiveId] = useState<string | null>(null);

  const projects = useMemo(
    () => (filter === "All" ? showcaseProjects : showcaseProjects.filter((project) => project.category === filter)),
    [filter],
  );
  const active = showcaseProjects.find((project) => project.id === activeId) ?? null;

  return (
    <section id="projects" className="landing-section">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            eyebrow="Live projects"
            title={
              <>
                Build work you can
                <span className="text-gradient"> demo.</span>
              </>
            }
            description="These are guided educational projects inside the curriculum. Selected students may also get opportunities on real client work — that is not automatic for every learner."
          />
        </Reveal>

        <div className="mt-7 flex flex-wrap gap-2">
          {filters.map((item) => (
            <FilterChip key={item} active={filter === item} onClick={() => setFilter(item)}>
              {item}
            </FilterChip>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <button type="button" className="h-full w-full text-left" onClick={() => setActiveId(project.id)} data-cursor="View">
                <GlassCard hover className="group h-full overflow-hidden p-0">
                  <div className="relative h-40 overflow-hidden bg-ink">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-secondary/90 via-transparent to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="mist">{project.category}</Badge>
                      <Badge tone="blue">Guided project</Badge>
                    </div>
                    <h3 className="mt-3 font-sans text-lg font-semibold tracking-[-0.015em] text-paper">{project.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-mist">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="rounded-md border border-line px-2 py-1 text-[0.7rem] text-paper/75">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="glass max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl p-0"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative h-48 overflow-hidden sm:h-56">
                <Image src={active.image} alt={`${active.title} preview`} fill sizes="576px" className="object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-secondary to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge tone="blue">Guided educational project</Badge>
                    <h3 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.02em] text-paper">{active.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="rounded-xl border border-line px-3 py-2 text-sm text-mist hover:text-paper"
                    onClick={() => setActiveId(null)}
                  >
                    Close
                  </button>
                </div>
                <p className="mt-4 text-mist">{active.description}</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/60">Stack</p>
                    <p className="mt-2 text-sm text-paper/85">{active.stack.join(" · ")}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/60">Difficulty</p>
                    <p className="mt-2 text-sm text-paper/85">{active.difficulty}</p>
                  </div>
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/60">Skills developed</p>
                  <ul className="mt-2 space-y-1 text-sm text-mist">
                    {active.skills.map((skill) => (
                      <li key={skill}>• {skill}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-paper/60">Learning outcomes</p>
                  <ul className="mt-2 space-y-1 text-sm text-mist">
                    {active.outcomes.map((outcome) => (
                      <li key={outcome}>• {outcome}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
