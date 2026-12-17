import { PageHero } from "@/components/layout/page-hero";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "About",
  `${site.name} is a next-generation technology education lab offering 12-week instructor-led programs with a 7-day free trial.`,
  "/about",
);

const principles = [
  {
    title: "Build, don't just watch",
    body: "Every program centers on guided projects and weekly assignments so skills compound into portfolio work.",
  },
  {
    title: "Live instruction",
    body: "Learn with instructors in live sessions — online or offline — with mentorship when you get stuck.",
  },
  {
    title: "Honest career support",
    body: "Interview preparation and placement support are part of the journey. Outcomes are never guaranteed.",
  },
  {
    title: "Ethical by default",
    body: "Security training stays inside authorized labs and teaching contexts. We don't promote unauthorized testing.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero index="01" kicker="About" title="A technology studio for the next generation of builders.">
        {site.name} helps fresh graduates, final-year students, and beginners master practical technology through structured 12-week programs.
      </PageHero>
      <div className="mx-auto grid max-w-[1200px] gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-6 text-lg leading-8 text-paper/85">
          <p className="font-display text-3xl leading-tight tracking-[-0.03em] text-paper">
            {site.tagline} <span className="text-mist">{site.promise}</span>
          </p>
          <p>
            Programs cover AI Development, DevOps & Cloud, Python, Full Stack (React + Next.js), and Cybersecurity Fundamentals —
            with approximate pricing of {site.pricing} and a {site.trialDays}-day free trial.
          </p>
          <p>
            Students work on guided industry-level projects. Opportunities to contribute to real client work may be available for
            selected learners and are not automatic for everyone.
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton href="/#courses">Explore courses</PrimaryButton>
            <SecondaryButton href="/contact">Contact us</SecondaryButton>
          </div>
        </div>
        <ol className="space-y-8">
          {principles.map((principle, index) => (
            <li key={principle.title} className="border-t border-line pt-6">
              <p className="font-mono text-xs text-lime">{String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-3 font-display text-3xl tracking-[-0.035em]">{principle.title}</h2>
              <p className="mt-3 text-mist">{principle.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
