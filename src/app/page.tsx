import { BrandValueSection } from "@/components/home/brand-value-section";
import { CoursesSection } from "@/components/home/courses-section";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { RoadmapSection } from "@/components/home/roadmap-section";
import { ScrollProgress } from "@/components/home/scroll-progress";
import { TrialSection } from "@/components/home/trial-section";
import { WhySection } from "@/components/home/why-section";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <HeroSection />
      <BrandValueSection />
      <CoursesSection />
      <RoadmapSection />
      <ProjectsSection />
      <WhySection />
      <TrialSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
