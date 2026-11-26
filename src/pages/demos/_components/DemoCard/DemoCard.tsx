import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface DemoCardProps {
  label: string;
  title: string;
  summary: string;
  note: string;
  tech: string[];
  barTitle: string;
  openLabel: string;
  /** Screenshot or drawn mock shown in the window. */
  preview: React.ReactNode;
  /** In-app route to open, or a click handler for demos that open in place. */
  to?: string;
  onOpen?: () => void;
  index: number;
}

export default function DemoCard({
  label,
  title,
  summary,
  note,
  tech,
  barTitle,
  openLabel,
  preview,
  to,
  onOpen,
  index,
}: DemoCardProps) {
  return (
    <motion.article
      className="demo-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <div className="demo-card__window">
        <div className="demo-card__bar">
          <span className="demo-card__dot demo-card__dot--red" />
          <span className="demo-card__dot demo-card__dot--yellow" />
          <span className="demo-card__dot demo-card__dot--green" />
          <span className="demo-card__bar-title">{barTitle}</span>
        </div>
        <div className="demo-card__preview">{preview}</div>
      </div>

      <div className="demo-card__body">
        <span className="demo-card__label">{label}</span>
        <h2 className="demo-card__title">{title}</h2>
        <p className="demo-card__summary">{summary}</p>
        <ul className="demo-card__tech">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="demo-card__note">{note}</p>

        {to ? (
          <Link to={to} className="demo-card__open">
            {openLabel}
          </Link>
        ) : (
          <button type="button" className="demo-card__open" onClick={onOpen}>
            {openLabel}
          </button>
        )}
      </div>
    </motion.article>
  );
}
