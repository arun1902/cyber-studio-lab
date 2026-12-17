"use client";

import { Reveal } from "@/components/animations/reveal";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";

export function FinalCtaSection() {
  return (
    <section className="landing-section section-band-light pb-16 md:pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#673de6_0%,#2f1c6a_55%,#1c0f45_100%)] px-6 py-14 text-center shadow-[0_28px_70px_rgba(47,28,106,0.35)] md:px-12 md:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_320px_at_50%_0%,rgba(255,255,255,0.18),transparent_60%)]"
            aria-hidden="true"
          />
          <p className="relative text-sm font-medium text-white/70">Ready when you are</p>
          <h2 className="relative mt-3 font-sans text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            Your next chapter
            <br />
            starts here.
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-[1rem] leading-7 text-white/70">
            Start with a 7-day free trial. Choose a learning program. Build skills you can show in your work.
          </p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton href="/contact" tone="inverse">
              Start 7-Day Free Trial
            </PrimaryButton>
            <SecondaryButton href="/#courses" className="border-white/25 text-white hover:border-white/45 hover:bg-white/10">
              Explore Programs
            </SecondaryButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
