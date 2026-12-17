"use client";

import { Reveal } from "@/components/animations/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { BriefcaseBusiness, Code2, GraduationCap, Mic2 } from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "Industry-focused instructors",
    body: "Learn from practitioners who teach with production context, not slide decks alone.",
  },
  {
    icon: Code2,
    title: "Practical projects",
    body: "Ship guided projects every program so your portfolio shows real systems, not just certificates.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional portfolio",
    body: "Document deployments, decisions, and demos that hiring conversations can actually discuss.",
  },
  {
    icon: Mic2,
    title: "Interview preparation",
    body: "Practice technical storytelling and interview fundamentals alongside your weekly build work.",
  },
];

export function BrandValueSection() {
  return (
    <section className="landing-section">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            eyebrow="Brand value"
            title={
              <>
                Stop scrolling.
                <br />
                <span className="text-gradient">Start building.</span>
              </>
            }
            description="Four outcomes we optimize for across every 12-week program."
          />
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <GlassCard hover className="h-full p-5">
                <item.icon className="h-5 w-5 text-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg tracking-[-0.02em] text-paper">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{item.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
