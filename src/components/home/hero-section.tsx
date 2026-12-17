"use client";

import { AnimatedBackground } from "@/components/animations/animated-background";
import { HeroOrbit } from "@/components/home/hero-orbit";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { site } from "@/lib/site";
import { motion } from "motion/react";

export function HeroSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="landing-section landing-section--flush-top relative overflow-hidden pb-10 pt-28 md:pb-14 md:pt-32">
      <AnimatedBackground />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <motion.p
            className="font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em] text-paper"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {site.name}
          </motion.p>

          <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,5vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            {reduced ? (
              <>
                The future is built.
                <br />
                <span className="text-gradient">Not waited for.</span>
              </>
            ) : (
              <>
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  The future is built.
                </motion.span>
                <motion.span
                  className="mt-1 block text-gradient"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  Not waited for.
                </motion.span>
              </>
            )}
          </h1>

          <motion.p
            className="mt-5 max-w-lg text-[1rem] leading-7 text-mist"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.5 }}
          >
            Learn next-generation technology. Build real-world projects. Turn your curiosity into practical skills.
          </motion.p>

          <motion.p
            className="mt-4 text-sm text-paper/55"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.24 }}
          >
            {site.duration}
            <span className="mx-2 text-paper/25" aria-hidden="true">
              ·
            </span>
            {site.trialDays}-day free trial
            <span className="mx-2 text-paper/25" aria-hidden="true">
              ·
            </span>
            Online + Offline
          </motion.p>

          <motion.div
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.45 }}
          >
            <PrimaryButton href="/contact">Start your free trial</PrimaryButton>
            <SecondaryButton href="/#courses">Explore courses</SecondaryButton>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroOrbit />
        </motion.div>
      </div>
    </section>
  );
}
