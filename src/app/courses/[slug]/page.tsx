import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { courses, getCourse, type CourseAccent } from "@/data/courses";
import { showcaseProjects } from "@/data/projects";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

/** Course pages read `params`, so this route is allowed to block on navigation. */
export const instant = false;

const accentLook: Record<
  CourseAccent,
  {
    chip: string;
    soft: string;
    border: string;
    ink: string;
    mark: string;
    glow: string;
  }
> = {
  purple: {
    chip: "bg-white/15 text-white border-white/20",
    soft: "bg-[#f3eeff]",
    border: "border-[#d9cff7]",
    ink: "text-[#4c1d95]",
    mark: "bg-[#2f1c6a] text-white",
    glow: "from-[#2f1c6a]/80 via-[#1c0f45]/45 to-[#140a33]/85",
  },
  blue: {
    chip: "bg-white/15 text-white border-white/20",
    soft: "bg-[#eaf3ff]",
    border: "border-[#c7dbf7]",
    ink: "text-[#1d4ed8]",
    mark: "bg-[#1d4ed8] text-white",
    glow: "from-[#0b1f44]/80 via-[#12306a]/45 to-[#071428]/85",
  },
  lime: {
    chip: "bg-white/15 text-white border-white/20",
    soft: "bg-[#e8f8f1]",
    border: "border-[#bfe5d3]",
    ink: "text-[#047857]",
    mark: "bg-[#047857] text-white",
    glow: "from-[#052e16]/80 via-[#064e3b]/45 to-[#022c22]/85",
  },
  violet: {
    chip: "bg-white/15 text-white border-white/20",
    soft: "bg-[#f3eeff]",
    border: "border-[#ddd6fe]",
    ink: "text-[#673de6]",
    mark: "bg-[#673de6] text-white",
    glow: "from-[#1e1033]/80 via-[#2f1c6a]/45 to-[#140a33]/85",
  },
  cyan: {
    chip: "bg-white/15 text-white border-white/20",
    soft: "bg-[#fff4e6]",
    border: "border-[#f0d7b0]",
    ink: "text-[#c2410c]",
    mark: "bg-[#c2410c] text-white",
    glow: "from-[#431407]/80 via-[#7c2d12]/45 to-[#1c0a04]/85",
  },
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return pageMeta(course.title, course.summary, `/courses/${course.slug}`);
}

export default async function CourseDetailPage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const look = accentLook[course.accent];
  const projectPreviews = showcaseProjects.filter((project) => project.courseSlug === course.slug).slice(0, 3);
  const projectItems =
    projectPreviews.length > 0
      ? projectPreviews.map((project) => ({ title: project.title, image: project.image }))
      : course.projects.map((title) => ({ title, image: course.cover }));

  return (
    <div className="overflow-hidden bg-[#f4f2f8]">
      <section className="relative min-h-[72vh] px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={course.cover}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className={cn("absolute inset-0 bg-gradient-to-br", look.glow)} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,6,14,0.35)_0%,rgba(8,6,14,0.55)_45%,rgba(8,6,14,0.88)_100%)]" />
        </div>

        <div className="relative mx-auto max-w-[1120px]">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All programs
          </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            <span className={cn("rounded-full border px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em]", look.chip)}>
              {course.duration}
            </span>
            <span className={cn("rounded-full border px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em]", look.chip)}>
              {course.level}
            </span>
            <span className={cn("rounded-full border px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em]", look.chip)}>
              {course.formats.join(" + ")}
            </span>
          </div>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.35fr_0.75fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/65">{site.name}</p>
              <h1 className="mt-3 max-w-3xl font-sans text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-white">
                {course.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 md:text-lg">{course.summary}</p>
            </div>

            <div className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5 backdrop-blur-md md:p-6">
              <p className="text-sm font-semibold text-white">{site.trialDays}-day free trial</p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Explore the learning experience first. No payment details required to enquire.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <PrimaryButton href="/contact" tone="inverse">
                  Start Free Trial
                </PrimaryButton>
                <SecondaryButton href="/#roadmap" className="border-white/25 bg-transparent text-white hover:bg-white/10">
                  View Roadmap
                </SecondaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-[1] -mt-8 px-5 md:px-8">
        <div className="mx-auto grid max-w-[1120px] gap-4 md:grid-cols-3">
          {[
            { label: "Duration", value: course.duration },
            { label: "Level", value: course.level },
            { label: "Format", value: course.formats.join(" + ") },
          ].map((item) => (
            <div
              key={item.label}
              className={cn("rounded-[1.35rem] border-2 bg-white px-5 py-4 shadow-[0_14px_40px_rgba(16,12,40,0.06)]", look.border)}
            >
              <p className={cn("text-[0.68rem] font-bold uppercase tracking-[0.14em]", look.ink)}>{item.label}</p>
              <p className="mt-1 font-sans text-lg font-semibold tracking-[-0.02em] text-paper">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-14 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", look.ink)}>Stack</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.035em] text-paper md:text-4xl">
              Technologies covered
            </h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-mist">
              Tools and frameworks you&apos;ll use across the {course.duration.toLowerCase()} roadmap.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {course.technologies.map((tech) => (
              <span
                key={tech}
                className={cn(
                  "rounded-2xl border-2 px-4 py-3 text-sm font-semibold text-paper shadow-[0_8px_24px_rgba(16,12,40,0.04)]",
                  look.soft,
                  look.border,
                )}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e7e5ef] bg-white px-5 py-14 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", look.ink)}>Outcomes</p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.035em] text-paper md:text-4xl">
                Skills you will develop
              </h2>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {course.skills.map((skill, index) => (
              <li
                key={skill}
                className={cn(
                  "flex items-start gap-3 rounded-[1.25rem] border-2 px-4 py-4",
                  look.soft,
                  look.border,
                )}
              >
                <span className={cn("mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold", look.mark)}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 text-[0.95rem] font-medium text-paper">{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-14 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", look.ink)}>Build</p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.035em] text-paper md:text-4xl">
                Practical projects
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-mist">
                Guided educational projects inside the curriculum — built to look and feel like real product work.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 md:grid-cols-3">
            {projectItems.map((project) => (
              <li
                key={project.title}
                className={cn(
                  "group relative min-h-[260px] overflow-hidden rounded-[1.5rem] border-2 shadow-[0_16px_40px_rgba(16,12,40,0.08)]",
                  look.border,
                )}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-sans text-lg font-semibold tracking-[-0.02em] text-white">{project.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#0f0c18] px-5 py-14 text-white md:px-8 md:py-16">
        <div className="mx-auto max-w-[1120px]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">Curriculum</p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-[-0.035em] md:text-4xl">12-week roadmap</h2>
            <p className="mt-3 text-sm leading-7 text-white/65">
              Week by week from foundations to a capstone you can explain and demo.
            </p>
          </div>

          <ol className="mt-10 space-y-3">
            {course.curriculum.map((week) => (
              <li
                key={week.week}
                className="grid gap-4 rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4 md:grid-cols-[5.5rem_1fr] md:items-start md:gap-6 md:p-5"
              >
                <div className="flex items-center gap-3 md:block">
                  <span className={cn("inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold", look.mark)}>
                    {String(week.week).padStart(2, "0")}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45 md:mt-2">Week</p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-sans text-lg font-semibold tracking-[-0.02em] text-white md:text-xl">
                      {week.title}
                    </h3>
                    {week.milestone ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[0.68rem] font-semibold text-white">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {week.milestone}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/65">{week.topics.join(" · ")}</p>
                  <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/85">
                    <Check className="h-3.5 w-3.5 text-white/55" aria-hidden="true" />
                    Assignment: {week.assignment}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[1.75rem] border-2 border-[#d9cff7] bg-[linear-gradient(145deg,#673de6_0%,#2f1c6a_55%,#1c0f45_100%)] px-6 py-12 shadow-[0_28px_70px_rgba(47,28,106,0.28)] md:px-12 md:py-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_260px_at_50%_0%,rgba(255,255,255,0.16),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-sans text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.03em] text-white">
                Ready to start {course.shortTitle}?
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
                Begin with a {site.trialDays}-day free trial. No payment details required to explore the experience.
              </p>
            </div>
            <PrimaryButton href="/contact" tone="inverse" className="shrink-0">
              Register your interest
              <ArrowUpRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
