import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { paths } from "@/src/routes/mainRoutes";
import DemoCard from "@/src/pages/demos/_components/DemoCard/DemoCard";
import CanvasMiniapp from "@/src/pages/demos/_components/CanvasMiniapp/CanvasMiniapp";
import {
  CANVAS_DEMO,
  CANVAS_MINIAPP,
  CHAT_DEMO,
  DEMOS_HEADER,
  GAME_DEMO,
} from "@/src/pages/demos/constants";

const FADE = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] as const },
};

export default function DemosExperience() {
  const [miniappOpen, setMiniappOpen] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {miniappOpen ? (
        <motion.section key="miniapp" className="demos-page__miniapp" {...FADE}>
          <button
            type="button"
            className="demos-page__back"
            onClick={() => setMiniappOpen(false)}
          >
            <ArrowLeft size={14} /> {CANVAS_MINIAPP.backLabel}
          </button>
          <CanvasMiniapp />
        </motion.section>
      ) : (
        <motion.section key="list" className="demos-page__list" {...FADE}>
          <header className="demos-page__head">
            <h1 className="demos-page__title">{DEMOS_HEADER.title}</h1>
            <p className="demos-page__lead">{DEMOS_HEADER.lead}</p>
          </header>

          <div className="demos-page__grid">
            <DemoCard {...CHAT_DEMO} index={0} to={paths.chat} featured />
            <DemoCard {...CANVAS_DEMO} index={1} onOpen={() => setMiniappOpen(true)} />
            <DemoCard {...GAME_DEMO} index={2} to={paths.game} />
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
