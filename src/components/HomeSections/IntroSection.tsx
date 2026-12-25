import { HERO_DATA } from "@/src/data/portfolioData";
import { FadeIn } from "@/src/components/UI";

export function IntroSection() {
  return (
    <section className="intro">
      <FadeIn>
        <div className="intro__text">
          {HERO_DATA.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
