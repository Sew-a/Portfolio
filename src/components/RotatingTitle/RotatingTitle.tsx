import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import "./styles.scss";

type RotatingTitleProps = {
  /** Each title is a list of lines; the component cycles through them. */
  titles: string[][];
  /** How long a title stays on screen before the next one comes in. */
  holdMs?: number;
  className?: string;
};

const EASE_OUT = [0.21, 0.47, 0.32, 0.98] as const;

// Words rise out of a soft blur one after another, then lift away the same way.
const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: "-0.3em",
    filter: "blur(8px)",
    transition: { duration: 0.35, ease: "easeIn" },
  },
};

// Reduced motion: same rhythm, but only a fade (no movement).
const calmWordVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)" },
  visible: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, filter: "blur(6px)", transition: { duration: 0.3, ease: "easeIn" } },
};

const titleVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
  exit: { transition: { staggerChildren: 0.05 } },
};

export default function RotatingTitle({ titles, holdMs = 3200, className = "" }: RotatingTitleProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const lines = titles[index];

  useEffect(() => {
    if (titles.length < 2) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % titles.length),
      holdMs,
    );
    return () => window.clearTimeout(timer);
  }, [index, holdMs, titles.length]);

  const words = reduceMotion ? calmWordVariants : wordVariants;

  return (
    <h1 className={`rotating-title ${className}`} aria-label={lines.join(" ")}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          className="rotating-title__set"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          aria-hidden="true"
        >
          {lines.map((line) => (
            <span className="rotating-title__line" key={line}>
              {line.split(" ").map((word) => (
                <motion.span className="rotating-title__word" key={word} variants={words}>
                  {word}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </h1>
  );
}
