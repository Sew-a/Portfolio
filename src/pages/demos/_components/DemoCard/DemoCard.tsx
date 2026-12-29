import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Image from "@/src/components/Image";

interface DemoCardProps {
  title: string;
  summary: string;
  note: string;
  tech: string[];
  openLabel: string;
  image: string;
  imageAlt: string;
  /** In-app route to open, or a click handler for demos that open in place. */
  to?: string;
  onOpen?: () => void;
  /** The wide, tall tile at the top. */
  featured?: boolean;
  /** Keeps the right side of the screenshot in view when it is cropped. */
  alignRight?: boolean;
  index: number;
}

export default function DemoCard({
  title,
  summary,
  note,
  tech,
  openLabel,
  image,
  imageAlt,
  to,
  onOpen,
  featured = false,
  alignRight = false,
  index,
}: DemoCardProps) {
  const action = (
    <>
      {openLabel} <ArrowRight size={16} aria-hidden="true" />
    </>
  );

  return (
    <motion.article
      className={`demo-card ${featured ? "demo-card--featured" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <Image src={image} alt={imageAlt} width={featured ? 1280 : 720} className={`demo-card__image ${alignRight ? "demo-card__image--right" : ""}`} />

      <div className="demo-card__body">
        <h2 className="demo-card__title">{title}</h2>
        <p className="demo-card__summary">{summary}</p>
        <ul className="demo-card__tech">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="demo-card__actions">
          {to ? (
            <Link to={to} className="demo-card__open">
              {action}
            </Link>
          ) : (
            <button type="button" className="demo-card__open" onClick={onOpen}>
              {action}
            </button>
          )}
          <span className="demo-card__note">{note}</span>
        </div>
      </div>
    </motion.article>
  );
}
