import {
  HeroSection,
  IntroSection,
  FeaturedWorkSection,
  ExperienceSection,
  SkillsSection,
  RecommendationsSection,
} from "@/src/components/HomeSections";
import ApproachSection from "@/src/components/ApproachSection";
import Seo from "@/src/components/Seo";
import "@/src/styles/sections.scss";

export default function Homepage() {
  return (
    <main className="portfolio-home">
      <Seo
        title="Sevak Avetisyan — Senior Frontend & Full-Stack Engineer · React, TypeScript, NestJS"
        description="Senior Frontend Engineer at Wirestock with 5+ years building React and TypeScript products, most of them at Picsart (150M+ users). Micro-frontends, design systems and full-stack work with Node.js and NestJS."
      />
      <HeroSection />
      <IntroSection />
      <FeaturedWorkSection />
      <RecommendationsSection />
      <ExperienceSection />
      <ApproachSection />
      <SkillsSection />
    </main>
  );
}
