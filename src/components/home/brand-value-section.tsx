"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { BriefcaseBusiness, FolderKanban, Handshake, Map, MessagesSquare, Radio, Wrench } from "lucide-react";

const offers = [
  {
    icon: Radio,
    title: "Live Technology Training",
    body: "Learn in live sessions with guidance as you practice, not only through recordings.",
    tint: "bg-[#f3eeff]",
    border: "border-[#d9cff7]",
    iconWrap: "bg-white border-[#d9cff7]",
  },
  {
    icon: Wrench,
    title: "Hands-On Practical Learning",
    body: "Apply each topic through assignments you can explain and demo.",
    tint: "bg-[#eaf3ff]",
    border: "border-[#c7dbf7]",
    iconWrap: "bg-white border-[#c7dbf7]",
  },
  {
    icon: FolderKanban,
    title: "Industry-Relevant Projects",
    body: "Build guided projects shaped around real product and engineering workflows.",
    tint: "bg-[#e8f8f1]",
    border: "border-[#bfe5d3]",
    iconWrap: "bg-white border-[#bfe5d3]",
  },
  {
    icon: Map,
    title: "Structured Learning Roadmaps",
    body: "Follow a 12-week path from foundations to a capstone you can show.",
    tint: "bg-[#fff4e6]",
    border: "border-[#f0d7b0]",
    iconWrap: "bg-white border-[#f0d7b0]",
  },
  {
    icon: Handshake,
    title: "Expert Mentorship",
    body: "Get feedback when you are stuck so you can keep moving through the work.",
    tint: "bg-[#f3eeff]",
    border: "border-[#d9cff7]",
    iconWrap: "bg-white border-[#d9cff7]",
  },
  {
    icon: MessagesSquare,
    title: "Technical Interview Preparation",
    body: "Practice explaining your projects clearly — the skill interviews actually test.",
    tint: "bg-[#eaf3ff]",
    border: "border-[#c7dbf7]",
    iconWrap: "bg-white border-[#c7dbf7]",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Skill Development",
    body: "Build a portfolio of practical work you can discuss in hiring conversations.",
    tint: "bg-[#e8f8f1]",
    border: "border-[#bfe5d3]",
    iconWrap: "bg-white border-[#bfe5d3]",
  },
];

export function BrandValueSection() {
  return (
    <section className="landing-section section-band-light !py-12 md:!py-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            align="center"
            title="What we offer"
            description="Practical learning programs for students, graduates, beginners, and working professionals."
          />
        </Reveal>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <div
                className={cn(
                  "h-full rounded-[1.35rem] border-2 p-5 shadow-[0_10px_28px_rgba(16,12,40,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,12,40,0.1)]",
                  item.tint,
                  item.border,
                )}
              >
                <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl border", item.iconWrap)}>
                  <item.icon className="h-5 w-5 text-purple" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-sans text-base font-semibold tracking-[-0.02em] text-paper md:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-mist">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
