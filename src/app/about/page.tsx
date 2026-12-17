import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";
import {
  BriefcaseBusiness,
  Handshake,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMeta(
  "About",
  `${site.name} is a technology learning company offering practical 12-week programs with live training and a 7-day free trial.`,
  "/about",
);

const principles = [
  {
    icon: Wrench,
    title: "Build, don't just watch",
    body: "Every program centers on guided projects and weekly assignments so skills compound into portfolio work.",
    tint: "bg-[#f3eeff]",
    border: "border-[#d9cff7]",
  },
  {
    icon: MonitorPlay,
    title: "Live instruction",
    body: "Learn with instructors in live sessions — online or offline — with mentorship when you get stuck.",
    tint: "bg-[#eaf3ff]",
    border: "border-[#c7dbf7]",
  },
  {
    icon: Handshake,
    title: "Honest career support",
    body: "Interview preparation and placement support are part of the journey. Outcomes are never guaranteed.",
    tint: "bg-[#e8f8f1]",
    border: "border-[#bfe5d3]",
  },
  {
    icon: ShieldCheck,
    title: "Ethical by default",
    body: "Security training stays inside authorized labs and teaching contexts. We don't promote unauthorized testing.",
    tint: "bg-[#fff4e6]",
    border: "border-[#f0d7b0]",
  },
] as const;

const highlights = [
  { label: "3 months", detail: "program length" },
  { label: "12 weeks", detail: "guided roadmap" },
  { label: `${site.trialDays}-day`, detail: "free trial" },
  { label: "5 paths", detail: "technology tracks" },
] as const;

const programs = [
  { title: "AI Development", href: "/courses/ai-development", image: "/projects/programs/prog-ai.jpg" },
  { title: "DevOps Engineering", href: "/courses/devops-engineering", image: "/projects/programs/prog-devops.jpg" },
  { title: "Python Development", href: "/courses/python-development", image: "/projects/programs/prog-python.jpg" },
  { title: "Full Stack Web", href: "/courses/full-stack-development", image: "/projects/programs/prog-fullstack.jpg" },
  { title: "Cybersecurity", href: "/courses/cybersecurity", image: "/projects/programs/prog-cyber.jpg" },
] as const;

export default function AboutPage() {
  return (
    <div className="overflow-hidden bg-[#f4f2f8]">
      <section className="relative px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(103,61,230,0.16),transparent_58%)]"
        />

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#d9cff7] bg-[#f3eeff] px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-purple">
              About {site.shortName}
            </p>
            <h1 className="mt-5 max-w-xl font-sans text-[clamp(2.3rem,5vw,3.7rem)] font-bold leading-[1.02] tracking-[-0.045em] text-paper">
              A technology learning company for people building real skills.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-mist md:text-lg">
              {site.name} helps students, graduates, beginners, and working professionals learn practical technology
              through structured 3-month programs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/#courses">Explore programs</PrimaryButton>
              <SecondaryButton href="/contact">Start free trial</SecondaryButton>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-2 border-[#d9cff7] shadow-[0_24px_60px_rgba(16,12,40,0.12)]">
              <Image
                src="/projects/experience/exp-live-class.jpg"
                alt="Students learning in a live technology session"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Live training · Hands-on projects
                </p>
                <p className="mt-3 max-w-sm font-sans text-xl font-semibold tracking-[-0.02em] text-white">
                  {site.tagline}
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border-2 border-[#c7dbf7] bg-white px-4 py-3 shadow-[0_16px_40px_rgba(16,12,40,0.1)] sm:block md:-left-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-purple">{site.trialDays}-day free trial</p>
              <p className="mt-1 text-sm font-medium text-paper">No payment details required</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-6 md:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-[1.35rem] border-2 border-[#e4dff2] bg-white px-5 py-4 shadow-[0_10px_28px_rgba(16,12,40,0.04)]"
            >
              <p className="font-sans text-2xl font-bold tracking-[-0.03em] text-paper">{item.label}</p>
              <p className="mt-1 text-sm text-mist">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <div className="rounded-[1.75rem] border-2 border-[#d9cff7] bg-white p-7 shadow-[0_18px_50px_rgba(16,12,40,0.06)] md:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple">What we believe</p>
            <h2 className="mt-3 font-sans text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.035em] text-paper">
              {site.tagline}
            </h2>
            <p className="mt-4 text-base leading-7 text-mist">{site.promise}</p>
            <p className="mt-5 text-base leading-7 text-mist">
              Programs cover AI Development & Generative AI, DevOps & Cloud Engineering, Python Development, Full Stack
              Web Development, and Cybersecurity Fundamentals — with a {site.trialDays}-day free trial to explore the
              experience.
            </p>
            <p className="mt-4 text-base leading-7 text-mist">
              Students work on guided industry-level projects. Opportunities to contribute to real client work may be
              available for selected learners and are not automatic for everyone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="/#courses">Explore courses</PrimaryButton>
              <SecondaryButton href="/contact">Contact us</SecondaryButton>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-[1.75rem] border-2 border-[#c7dbf7]">
            <Image
              src="/projects/experience/exp-projects.jpg"
              alt="Learners building practical technology projects"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c18]/80 via-[#0f0c18]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                Portfolio-ready project work
              </p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Build guided projects shaped around real product and engineering workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e7e5ef] bg-white px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple">How we teach</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.035em] text-paper md:text-4xl">
              Principles that shape every program
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className={`rounded-[1.5rem] border-2 p-6 shadow-[0_10px_28px_rgba(16,12,40,0.04)] ${principle.tint} ${principle.border}`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white text-purple">
                  <principle.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-sans text-lg font-semibold tracking-[-0.02em] text-paper">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-mist">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple">Programs</p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.035em] text-paper md:text-4xl">
                Technology paths we offer
              </h2>
            </div>
            <SecondaryButton href="/courses">View all courses</SecondaryButton>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {programs.map((program) => (
              <Link
                key={program.href}
                href={program.href}
                className="group relative min-h-[220px] overflow-hidden rounded-[1.4rem] border-2 border-[#e4dff2] shadow-[0_14px_36px_rgba(16,12,40,0.08)]"
              >
                <Image
                  src={program.image}
                  alt={`${program.title} program`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-sans text-base font-semibold tracking-[-0.02em] text-white">{program.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 md:px-8 md:pb-24">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[1.75rem] border-2 border-[#d9cff7] bg-[linear-gradient(145deg,#673de6_0%,#2f1c6a_55%,#1c0f45_100%)] px-6 py-12 shadow-[0_28px_70px_rgba(47,28,106,0.28)] md:px-12 md:py-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_260px_at_50%_0%,rgba(255,255,255,0.16),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-sans text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.03em] text-white">
                Ready to start learning with us?
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
                Begin with a {site.trialDays}-day free trial. No payment details required to explore the experience.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href="/contact" tone="inverse">
                Start free trial
              </PrimaryButton>
              <SecondaryButton href="/#courses" className="border-white/25 bg-transparent text-white hover:bg-white/10">
                Browse programs
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
