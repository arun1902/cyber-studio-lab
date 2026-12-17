"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { FolderKanban, Handshake, Laptop, MapPinned, MessagesSquare, Rocket, Users } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Live instructor-led classes",
    body: "Learn in real time with guided sessions — not just recorded dumps.",
    className: "md:col-span-2",
  },
  {
    icon: Laptop,
    title: "Online learning",
    body: "Join remotely with the same curriculum structure.",
    className: "",
  },
  {
    icon: MapPinned,
    title: "Offline learning",
    body: "Train in person when offline batches are available.",
    className: "",
  },
  {
    icon: Rocket,
    title: "Practical development",
    body: "Weekly builds that compound into a portfolio-ready capstone.",
    className: "md:col-span-2",
  },
  {
    icon: FolderKanban,
    title: "Guided industry projects",
    body: "Project briefs designed around real product and engineering workflows.",
    className: "",
  },
  {
    icon: Handshake,
    title: "Mentorship",
    body: "Feedback loops that help you unstick and improve faster.",
    className: "",
  },
  {
    icon: MessagesSquare,
    title: "Interview preparation",
    body: "Practice explaining your work clearly — the skill interviews actually test.",
    className: "md:col-span-2 lg:col-span-1",
  },
];

export function WhySection() {
  return (
    <section id="why" className="landing-section">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            eyebrow="Why Cyber Studio Lab"
            title={
              <>
                Built like a lab.
                <span className="text-gradient"> Taught like a studio.</span>
              </>
            }
            description="A bento of the experiences that define the program — live learning, practical builds, and career preparation."
          />
        </Reveal>

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.04} className={feature.className}>
              <div
                className={cn(
                  "group relative h-full overflow-hidden rounded-[1.25rem] border border-line bg-ink-secondary/80 p-5 backdrop-blur-xl transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-blue/30 md:p-6",
                )}
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-purple/12 blur-2xl opacity-70 transition-opacity group-hover:opacity-100" />
                <feature.icon className="relative h-5 w-5 text-blue" aria-hidden="true" />
                <h3 className="relative mt-4 font-display text-lg tracking-[-0.02em] text-paper">{feature.title}</h3>
                <p className="relative mt-2 text-sm leading-6 text-mist">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
