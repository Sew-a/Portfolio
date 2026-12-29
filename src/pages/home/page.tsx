import {
  HeroSection,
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
        title="Sevak Avetisyan — Senior Software Engineer · React, TypeScript, Node.js, NestJS"
        description="Senior Software Engineer, full-stack with React, TypeScript, Node.js and NestJS. AI-native development with Claude Code. Ex-Picsart (150M+ users). Open to remote roles worldwide and on-site or hybrid."
      />
      <HeroSection />
      <FeaturedWorkSection />
      <RecommendationsSection />
      <ExperienceSection />
      <ApproachSection />
      <SkillsSection />
    </main>
  );
}
