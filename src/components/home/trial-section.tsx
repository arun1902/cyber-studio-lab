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
    <section id="trial" className="landing-section section-band-dark">
      <Reveal>
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md md:p-12">
          <div
            className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-purple/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />

          <p className="relative text-sm font-medium text-white/70">{site.trialDays}-day free trial</p>
          <h2 className="relative mt-3 max-w-3xl font-sans text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            7 days. Zero pressure.
            <br />
            All potential.
          </h2>
          <p className="relative mt-4 max-w-2xl text-[1rem] leading-7 text-white/70">
            Explore the learning experience before you choose a 3-month technology program.
          </p>

          <ul className="relative mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-white/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15 text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="relative mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrimaryButton href="/contact" tone="inverse">
              Claim your free trial
            </PrimaryButton>
            <SecondaryButton href="/#faq" className="border-white/25 text-white hover:border-white/45 hover:bg-white/10">
              Read the FAQ
            </SecondaryButton>
          </div>
          <p className="relative mt-4 text-xs leading-5 text-white/55">
            Free-trial enquiry notifies our team instantly. Account dashboards ship in a later phase.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
