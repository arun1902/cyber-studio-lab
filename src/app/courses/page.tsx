import { CourseCard } from "@/components/ui/course-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/data/courses";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Courses",
  `Explore ${site.name} 12-week programs in AI, DevOps, Python, Full Stack, and Cybersecurity.`,
  "/courses",
);

export default function CoursesPage() {
  return (
    <div className="px-5 pb-24 pt-28 md:px-8 md:pt-32">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Course catalog"
          title={
            <>
              Choose your
              <span className="text-gradient"> 12-week path.</span>
            </>
          }
          description={`Approx. ${site.pricing}. Online and offline formats. ${site.trialDays}-day free trial available.`}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
