"use client";

import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingFaqs } from "@/data/faq";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="landing-section">
      <div className="mx-auto max-w-[900px]">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title="Clear answers before you enroll."
            description="Honest details on format, pricing, trial, and outcomes — without inflated promises."
          />
        </Reveal>

        <div className="mt-8 space-y-2.5">
          {landingFaqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.question} delay={index * 0.03}>
                <div
                  className={cn(
                    "rounded-2xl border border-line bg-ink-secondary/70 transition-colors",
                    isOpen && "border-purple/35 bg-ink-secondary",
                  )}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span className="font-display text-lg tracking-[-0.02em] text-paper">{item.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-blue transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-7 text-mist">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
