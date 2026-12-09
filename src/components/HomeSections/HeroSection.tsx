import { motion } from "framer-motion";
import { HERO_DATA } from "@/src/data/portfolioData";
import { ActionButton, FadeIn } from "@/src/components/UI";
import { ACTION_BUTTON_TYPE } from "@/src/components/types";
import { paths } from "@/src/routes/mainRoutes";
import RotatingTitle from "@/src/components/RotatingTitle";
import ProjectSlider from "@/src/components/ProjectSlider";
import { HERO_ANIMATIONS } from "./constants";

export function HeroSection() {
  return (
    <FadeIn>
      <section className="hero">
        <div className="hero__grid-dots" aria-hidden="true" />
        <div className="hero__content">
          <motion.div className="hero__text" {...HERO_ANIMATIONS.text}>
            <p className="hero__name">{HERO_DATA.name}</p>
            <RotatingTitle titles={HERO_DATA.titles} />
            <p className="hero__availability">{HERO_DATA.availability}</p>
            <motion.div className="hero__cta" {...HERO_ANIMATIONS.cta}>
              <ActionButton
                title="My Experience"
                link="#experience"
                buttonType={ACTION_BUTTON_TYPE.PRIMARY}
              />
              <ActionButton
                title="Download CV"
                link={HERO_DATA.cvFile}
                buttonType={ACTION_BUTTON_TYPE.GHOST}
              />
              <ActionButton
                title="Demos"
                link={paths.demos}
                buttonType={ACTION_BUTTON_TYPE.GHOST}
              />
            </motion.div>
          </motion.div>
          <motion.div className="hero__slider" {...HERO_ANIMATIONS.slider}>
            <ProjectSlider />
          </motion.div>
        </div>
      </section>
    </FadeIn>
  );
}
