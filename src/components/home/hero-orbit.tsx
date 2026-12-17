"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const snippets = [
  { text: "const future = await build()", x: "8%", y: "18%", delay: 0.1 },
  { text: "npm run ship", x: "72%", y: "22%", delay: 0.25 },
  { text: "docker compose up", x: "6%", y: "68%", delay: 0.35 },
  { text: "SELECT * FROM skills", x: "68%", y: "72%", delay: 0.2 },
];

const labels = [
  { text: "AI", x: "18%", y: "32%", tone: "text-purple" },
  { text: "Python", x: "78%", y: "38%", tone: "text-lime" },
  { text: "React", x: "22%", y: "78%", tone: "text-blue" },
  { text: "DevOps", x: "74%", y: "62%", tone: "text-purple" },
];

export function HeroOrbit() {
  const reduced = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(sx, [-40, 40], [-8, 8]);
  const rotateX = useTransform(sy, [-40, 40], [8, -8]);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.4,
      s: Math.random() * 0.25 + 0.05,
      a: Math.random() * 0.5 + 0.15,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      frame += 1;
      for (const p of particles) {
        p.y -= p.s * 0.002;
        if (p.y < -0.02) p.y = 1.02;
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 207, 255, ${p.a})`;
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // soft constellation lines
      ctx.strokeStyle = "rgba(139, 92, 246, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i += 6) {
        const a = particles[i];
        const b = particles[(i + 3) % particles.length];
        ctx.beginPath();
        ctx.moveTo(a.x * width, a.y * height);
        ctx.lineTo(b.x * width, b.y * height);
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
      void frame;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={(event) => {
        if (reduced) return;
        const rect = event.currentTarget.getBoundingClientRect();
        mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 80);
        my.set(((event.clientY - rect.top) / rect.height - 0.5) * 80);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      <div className="absolute inset-[12%] rounded-full border border-purple/25 bg-[radial-gradient(circle_at_30%_25%,rgba(139,92,246,0.35),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(0,207,255,0.25),transparent_50%),#0c0d14] shadow-[0_0_80px_rgba(139,92,246,0.25)]" />
      <div className={cn("absolute inset-[22%] rounded-full border border-blue/20", !reduced && "float-soft-a")} />
      <div className={cn("absolute inset-[34%] rounded-full border border-lime/15", !reduced && "float-soft-b")} />
      <div className="absolute inset-[40%] rounded-full bg-gradient-to-br from-purple/40 via-blue/20 to-transparent blur-xl" />
      <div className="absolute inset-[46%] rounded-full border border-white/10 bg-ink/60 backdrop-blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue shadow-[0_0_24px_rgba(0,207,255,0.9)]" />

      {snippets.map((item) => (
        <motion.div
          key={item.text}
          className="absolute hidden rounded-lg border border-line bg-ink-secondary/80 px-2.5 py-1.5 font-mono text-[0.65rem] text-mist backdrop-blur md:block"
          style={{ left: item.x, top: item.y }}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: item.delay, duration: 0.6 }}
        >
          {item.text}
        </motion.div>
      ))}

      {labels.map((item, index) => (
        <motion.span
          key={item.text}
          className={cn(
            "absolute rounded-full border border-line bg-black/40 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] backdrop-blur",
            item.tone,
            !reduced && (index % 2 === 0 ? "float-soft-a" : "float-soft-b"),
          )}
          style={{ left: item.x, top: item.y }}
          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 + index * 0.08 }}
        >
          {item.text}
        </motion.span>
      ))}
    </motion.div>
  );
}
