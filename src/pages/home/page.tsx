import {
  HeroSection,
  IntroSection,
  FeaturedWorkSection,
  ExperienceSection,
  SkillsSection,
} from "@/src/components/HomeSections";
import ApproachSection from "@/src/components/ApproachSection";
import Seo from "@/src/components/Seo";
import "@/src/styles/sections.scss";

export default function Homepage() {
  return (
    <main className="portfolio-home">
      <Seo
        title="Sevak Avetisyan — Senior Frontend & Full-Stack Engineer · React, TypeScript, NestJS"
        description="Senior Frontend & Full-Stack Engineer with 5+ years building web apps at scale at Picsart (150M+ users). React, TypeScript, micro-frontends, NestJS and PostgreSQL."
      />
      <HeroSection />
      <IntroSection />
      <FeaturedWorkSection />
      <ExperienceSection />
      <ApproachSection />
      <SkillsSection />
    </main>
  );
}
