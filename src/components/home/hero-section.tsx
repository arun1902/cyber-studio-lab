"use client";

import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { site } from "@/lib/site";
import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const gallery = [
  { src: "/projects/programs/prog-ai.jpg", alt: "AI chatbot workspace", label: "AI builds" },
  { src: "/projects/programs/prog-fullstack.jpg", alt: "Full stack website being built", label: "Full stack" },
  { src: "/projects/programs/prog-python.jpg", alt: "Python development environment", label: "Python apps" },
  { src: "/projects/programs/prog-devops.jpg", alt: "Cloud and DevOps dashboards", label: "Cloud & DevOps" },
];

export function HeroSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="landing-section landing-section--flush-top section-band-hero relative overflow-hidden pb-8 pt-28 md:pb-12 md:pt-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.08), transparent 40%), radial-gradient(circle at 85% 15%, rgba(255,255,255,0.1), transparent 35%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[920px] text-center">
        <motion.p
          className="text-sm font-medium tracking-[-0.01em] text-white/70"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {site.name}
        </motion.p>

        <h1 className="mt-5 font-sans text-[clamp(2.75rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.045em] text-white">
          {reduced ? (
            <>
              Your next chapter in technology
              <br />
              starts here.
            </>
          ) : (
            <>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                Your next chapter in technology
              </motion.span>
              <motion.span
                className="mt-1 block"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                starts here.
              </motion.span>
            </>
          )}
        </h1>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-8 text-white/75"
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45 }}
        >
          Explore practical technology courses designed to help you learn in-demand skills, build real projects, and grow your career in the digital world.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.4 }}
        >
          <PrimaryButton href="/#courses" tone="inverse">
            Explore Programs
          </PrimaryButton>
          <SecondaryButton href="/contact" className="border-white/25 text-white hover:border-white/45 hover:bg-white/10">
            Start 7-Day Free Trial
          </SecondaryButton>
        </motion.div>

        <motion.p
          className="mt-5 inline-flex items-center gap-2 text-sm text-white/65"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.36 }}
        >
          <ShieldCheck className="h-4 w-4 text-white/80" aria-hidden="true" />
          {site.trialDays}-day free trial · {site.duration} · Online + Offline
        </motion.p>
      </div>

      <motion.div
        className="relative mx-auto mt-14 grid max-w-[1100px] grid-cols-2 gap-3 sm:gap-4 md:mt-16 md:grid-cols-4 md:gap-5"
        initial={reduced ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {gallery.map((item, index) => (
          <motion.div
            key={item.src}
            className={`relative overflow-hidden rounded-[1.35rem] border border-white/15 bg-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-md ${
              index % 2 === 0 ? "md:translate-y-4" : "md:-translate-y-2"
            } ${!reduced && (index % 2 === 0 ? "float-soft-a" : "float-soft-b")}`}
            style={{ aspectRatio: index === 3 ? "3/4" : "4/5" }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
              priority={index < 2}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c0f45]/80 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              {item.label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
