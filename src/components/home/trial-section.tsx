"use client";

import { Reveal } from "@/components/animations/reveal";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { site } from "@/lib/site";
import { Check } from "lucide-react";

const points = [
  "Free registration",
  "No payment details required",
  "Choose your preferred course",
  "Live learning experience, subject to available sessions",
];

export function TrialSection() {
  return (
    <section id="trial" className="landing-section">
      <Reveal>
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[1.5rem] border border-purple/25 bg-[linear-gradient(135deg,rgba(139,92,246,0.2),rgba(0,207,255,0.1),rgba(8,9,13,0.96))] p-6 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue/20 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-purple/20 blur-3xl" aria-hidden="true" />

          <p className="relative text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-lime">
            {site.trialDays}-day free trial
          </p>
          <h2 className="relative mt-3 max-w-3xl font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-paper">
            7 days. Zero pressure.
            <br />
            <span className="text-gradient">All potential.</span>
          </h2>
          <p className="relative mt-4 max-w-2xl text-[0.95rem] leading-7 text-paper/80">
            Explore our learning experience before choosing your 12-week technology journey.
          </p>

          <ul className="relative mt-7 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-paper/85">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime/15 text-lime">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrimaryButton href="/contact">Claim your free trial</PrimaryButton>
            <SecondaryButton href="/#faq">Read the FAQ</SecondaryButton>
          </div>
          <p className="relative mt-4 text-xs leading-5 text-mist">
            Free-trial enquiry notifies our team instantly. Account dashboards ship in a later phase.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
