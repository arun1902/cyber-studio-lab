"use client";

import { Reveal } from "@/components/animations/reveal";
import { CourseCard } from "@/components/ui/course-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/data/courses";

export function CoursesSection() {
  return (
    <section id="courses" className="landing-section section-band-soft !py-12 md:!py-16">
      <div className="relative mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeading
            align="center"
            title="Explore Our Learning Programs"
            description="Structured technology courses with live training, practical projects, and a 12-week roadmap. Online sessions, with offline options where available."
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
