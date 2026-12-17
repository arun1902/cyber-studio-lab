import { CourseCard } from "@/components/ui/course-card";
import { courses } from "@/data/courses";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Courses",
  `Explore ${site.name} learning programs in AI, DevOps, Python, Full Stack Web Development, and Cybersecurity.`,
  "/courses",
);

export default function CoursesPage() {
  return (
    <div className="relative overflow-hidden bg-[#f4f2f8]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(ellipse_at_top,rgba(103,61,230,0.14),transparent_58%)]"
      />

      <div className="relative px-5 pb-20 pt-28 md:px-8 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple">Learning programs</p>
            <h1 className="mt-3 font-sans text-[clamp(2.1rem,4.5vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-paper">
              Explore our technology courses
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[1.05rem] leading-7 text-mist">
              3-month programs with a 12-week roadmap. Online and offline options. {site.trialDays}-day free trial.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course, index) => (
              <CourseCard key={course.slug} course={course} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
