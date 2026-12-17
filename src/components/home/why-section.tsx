"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { FolderKanban, Handshake, Laptop, MapPinned, MessagesSquare, Rocket, Users } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Users,
    title: "Live instructor-led classes",
    body: "Learn in real time with guided sessions — not just recorded dumps.",
    className: "md:col-span-2 md:row-span-2 min-h-[320px] md:min-h-[420px]",
    image: "/projects/experience/exp-live-class.jpg",
    alt: "Instructor teaching a live coding class in front of students and large code screens",
    position: "object-[center_35%]",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  {
    icon: Laptop,
    title: "Online learning",
    body: "Join remotely with the same curriculum structure.",
    className: "min-h-[220px]",
    image: "/projects/experience/exp-online.jpg",
    alt: "Student on a laptop in a live online coding class with a code editor open",
    position: "object-center",
    sizes: "(max-width: 768px) 100vw, 25vw",
  },
  {
    icon: MapPinned,
    title: "Offline learning",
    body: "Train in person when offline batches are available.",
    className: "min-h-[220px]",
    image: "/projects/experience/exp-offline.jpg",
    alt: "Three students collaborating on programming laptops in a classroom",
    position: "object-[center_40%]",
    sizes: "(max-width: 768px) 100vw, 25vw",
  },
  {
    icon: Rocket,
    title: "Practical development",
    body: "Weekly builds that compound into a portfolio-ready capstone.",
    className: "md:col-span-2 min-h-[240px]",
    image: "/projects/experience/exp-practical.jpg",
    alt: "Close-up of a developer writing Python in a code editor",
    position: "object-center",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
  {
    icon: FolderKanban,
    title: "Guided industry projects",
    body: "Project briefs designed around real product and engineering workflows.",
    className: "min-h-[220px]",
    image: "/projects/experience/exp-projects.jpg",
    alt: "Developers reviewing a software architecture diagram beside a laptop with code",
    position: "object-[center_30%]",
    sizes: "(max-width: 768px) 100vw, 25vw",
  },
  {
    icon: Handshake,
    title: "Mentorship",
    body: "Feedback loops that help you unstick and improve faster.",
    className: "min-h-[220px]",
    image: "/projects/experience/exp-mentorship.jpg",
    alt: "Mentor pointing at code on a laptop while guiding a student one to one",
    position: "object-[center_35%]",
    sizes: "(max-width: 768px) 100vw, 25vw",
  },
  {
    icon: MessagesSquare,
    title: "Interview preparation",
    body: "Practice explaining your work clearly — the skill interviews actually test.",
    className: "md:col-span-2 min-h-[220px]",
    image: "/projects/experience/exp-interview.jpg",
    alt: "Candidate explaining a technical diagram to an interviewer during a mock interview",
    position: "object-[center_30%]",
    sizes: "(max-width: 768px) 100vw, 50vw",
  },
];

export function WhySection() {
  return (
    <section id="why" className="landing-section section-band-soft !py-12 md:!py-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            align="center"
            title="A smarter way to learn technology"
            description="Guided learning, practical implementation, mentorship, and project work — combined in one structured program."
          />
        </Reveal>

        <div className="mt-7 grid auto-rows-fr gap-3 md:grid-cols-4 md:gap-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.04} className={feature.className}>
              <div className={cn("group relative h-full min-h-[inherit] overflow-hidden rounded-[1.35rem]")}>
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes={feature.sizes}
                  className={cn(
                    "object-cover transition-transform duration-700 group-hover:scale-105",
                    feature.position,
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/15" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                  <feature.icon className="h-5 w-5 text-white/90" aria-hidden="true" />
                  <h3 className="mt-3 font-sans text-lg font-semibold tracking-[-0.02em]">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{feature.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
