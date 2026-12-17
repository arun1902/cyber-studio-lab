"use client";

import { Reveal } from "@/components/animations/reveal";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";

export function FinalCtaSection() {
  return (
    <section className="landing-section pb-16 md:pb-20">
      <Reveal>
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[1.5rem] border border-line bg-ink-secondary/60 px-6 py-10 text-center md:px-12 md:py-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_240px_at_50%_0%,rgba(139,92,246,0.18),transparent_60%)]"
            aria-hidden="true"
          />
          <p className="relative text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-blue">Ready when you are</p>
          <h2 className="relative mt-3 font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-paper">
            Your next chapter
            <br />
            <span className="text-gradient">starts here.</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-[0.95rem] leading-7 text-mist">
            Start with a free trial conversation. Choose a path. Build the skills that show up in your portfolio.
          </p>
          <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton href="/contact">Start learning free</PrimaryButton>
            <SecondaryButton href="/#courses">Browse courses</SecondaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
