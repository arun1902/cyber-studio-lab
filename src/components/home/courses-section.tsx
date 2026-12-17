"use client";

import { Reveal } from "@/components/animations/reveal";
import { CourseCard } from "@/components/ui/course-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/data/courses";
import { site } from "@/lib/site";

export function CoursesSection() {
  return (
    <section id="courses" className="landing-section">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_300px_at_85%_15%,rgba(139,92,246,0.1),transparent)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            eyebrow="Programs"
            title={
              <>
                Five paths.
                <br />
                One standard: ship.
              </>
            }
            description={`${site.duration} of instructor-led learning. Approx. ${site.pricing}. Online and offline batches available.`}
          />
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
