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
    <section id="faq" className="landing-section section-band-soft">
      <div className="mx-auto max-w-[900px]">
        <Reveal>
          <SectionHeading
            align="center"
            title="Clear answers before you enroll"
            description="Honest details on format, trial, and outcomes — without inflated promises."
          />
        </Reveal>

        <div className="mt-10 space-y-3">
          {landingFaqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.question} delay={index * 0.03}>
                <div
                  className={cn(
                    "rounded-[1.25rem] border border-line bg-white transition-shadow duration-300",
                    isOpen && "shadow-[0_16px_40px_rgba(16,12,40,0.08)]",
                  )}
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : index)}
                  >
                    <span className="font-sans text-lg font-semibold tracking-[-0.02em] text-paper">{item.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-purple transition-transform duration-300",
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
