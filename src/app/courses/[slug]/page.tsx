import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { courses, getCourse } from "@/data/courses";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";
import { notFound } from "next/navigation";

/** Course pages read `params`, so this route is allowed to block on navigation. */
export const instant = false;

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

  return (
    <div className="px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <div className="mx-auto max-w-[1100px]">
        <div className={`relative overflow-hidden rounded-[2rem] border border-line bg-ink-secondary p-8 md:p-12`}>
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${course.accentClass}`} aria-hidden="true" />
          <div className="relative">
            <div className="flex flex-wrap gap-2">
              <Badge tone="purple">{course.duration}</Badge>
              <Badge tone="blue">{course.level}</Badge>
              <Badge tone="mist">{course.formats.join(" + ")}</Badge>
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-paper">
              {course.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-mist md:text-lg">{course.summary}</p>
            <p className="mt-4 font-mono text-sm text-lime">
              Approx. {course.priceRange} · {site.trialDays}-day free trial
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="/#trial">Start Free Trial</PrimaryButton>
              <SecondaryButton href="/#roadmap">View Roadmap</SecondaryButton>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <GlassCard>
            <h2 className="font-display text-2xl tracking-[-0.03em]">Technologies covered</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {course.technologies.map((tech) => (
                <span key={tech} className="rounded-lg border border-line px-3 py-1.5 text-sm text-paper/85">
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <h2 className="font-display text-2xl tracking-[-0.03em]">Skills you will develop</h2>
            <ul className="mt-4 space-y-2 text-sm text-mist">
              {course.skills.map((skill) => (
                <li key={skill}>• {skill}</li>
              ))}
            </ul>
          </GlassCard>
        </div>

        <GlassCard className="mt-6">
          <h2 className="font-display text-2xl tracking-[-0.03em]">Practical projects</h2>
          <p className="mt-2 text-sm text-mist">Guided educational projects inside the curriculum.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {course.projects.map((project) => (
              <li key={project} className="rounded-xl border border-line bg-black/20 px-4 py-3 text-sm text-paper/85">
                {project}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="mt-6">
          <h2 className="font-display text-2xl tracking-[-0.03em]">12-week curriculum</h2>
          <div className="mt-6 space-y-3">
            {course.curriculum.map((week) => (
              <div key={week.week} className="rounded-2xl border border-line bg-black/20 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-blue">Week {week.week}</span>
                  {week.milestone && <Badge tone="lime">{week.milestone}</Badge>}
                </div>
                <h3 className="mt-2 font-display text-xl tracking-[-0.03em] text-paper">{week.title}</h3>
                <p className="mt-2 text-sm text-mist">{week.topics.join(" · ")}</p>
                <p className="mt-2 text-sm text-paper/80">
                  <span className="text-mist">Assignment:</span> {week.assignment}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="mt-10 rounded-[1.5rem] border border-purple/30 bg-purple/10 p-8 text-center">
          <h2 className="font-display text-3xl tracking-[-0.04em]">Ready to start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-mist">
            Begin with a {site.trialDays}-day free trial. No payment details required to explore the experience.
          </p>
          <div className="mt-6 flex justify-center">
            <PrimaryButton href="/contact">Register your interest</PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
