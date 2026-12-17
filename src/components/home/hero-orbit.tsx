"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const snippets = [
  { text: "const future = await build()", x: "8%", y: "18%", delay: 0.1 },
  { text: "npm run ship", x: "72%", y: "22%", delay: 0.25 },
  { text: "docker compose up", x: "6%", y: "68%", delay: 0.35 },
  { text: "SELECT * FROM skills", x: "68%", y: "72%", delay: 0.2 },
];

const labels = [
  { text: "AI", x: "18%", y: "32%", tone: "text-sky-300" },
  { text: "Python", x: "78%", y: "38%", tone: "text-lime" },
  { text: "React", x: "22%", y: "78%", tone: "text-blue" },
  { text: "DevOps", x: "74%", y: "62%", tone: "text-amber-300" },
];

export function HeroOrbit() {
  const reduced = usePrefersReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(sx, [-40, 40], [-6, 6]);
  const rotateX = useTransform(sy, [-40, 40], [6, -6]);

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[500px]"
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={(event) => {
        if (reduced) return;
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 70);
        my.set(((event.clientY - rect.top) / rect.height - 0.5) * 70);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="absolute inset-[12%] rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.35),transparent_48%),radial-gradient(circle_at_70%_70%,rgba(180,241,23,0.18),transparent_55%),#121826] shadow-[0_30px_80px_rgba(14,165,233,0.2)]" />
      <div className={cn("absolute inset-[24%] rounded-full border border-white/10", !reduced && "float-soft-a")} />
      <div className={cn("absolute inset-[36%] rounded-full border border-white/8", !reduced && "float-soft-b")} />
      <div className="absolute inset-[42%] rounded-full bg-sky-400/20 blur-2xl" />
      <div className="absolute inset-[48%] rounded-full border border-white/10 bg-[#0b0f19]/70 backdrop-blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_20px_rgba(180,241,23,0.7)]" />

      {snippets.map((item) => (
        <motion.div
          key={item.text}
          className="absolute hidden rounded-full border border-white/10 bg-[#0b0f19]/75 px-3 py-1.5 font-mono text-[0.65rem] text-mist backdrop-blur md:block"
          style={{ left: item.x, top: item.y }}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: item.delay, duration: 0.55 }}
        >
          {item.text}
        </motion.div>
      ))}

      {labels.map((item, index) => (
        <motion.span
          key={item.text}
          className={cn(
            "absolute rounded-full border border-white/10 bg-[#121826]/85 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] backdrop-blur",
            item.tone,
            !reduced && (index % 2 === 0 ? "float-soft-a" : "float-soft-b"),
          )}
          style={{ left: item.x, top: item.y }}
          initial={reduced ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18 + index * 0.07 }}
        >
          {item.text}
        </motion.span>
      ))}
    </motion.div>
  );
}
