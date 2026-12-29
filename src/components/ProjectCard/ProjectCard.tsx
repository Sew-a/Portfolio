import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "@/src/components/Image";
import { paths } from "@/src/routes/mainRoutes";
import type { Project } from "@/src/data/portfolioData";
import LiveLink from "./LiveLink";
import "./styles.scss";

interface ProjectCardProps {
  project: Project;
  reverse?: boolean;
}

export default function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  const casePath = `${paths.work}/${project.slug}`;

  return (
    <motion.article
      className={`featured-project featured-project--${project.slug} ${reverse ? "featured-project--reverse" : ""}`}
      style={{ "--project-accent": project.accent } as React.CSSProperties}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {/* The title links to the same page, so this copy stays out of the tab order. */}
      <Link to={casePath} className="featured-project__media" tabIndex={-1} aria-hidden="true">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={720}
          height={450}
          className="featured-project__shot"
        />
      </Link>

      <div className="featured-project__body">
        <h3 className="featured-project__title">
          <Link to={casePath}>{project.title}</Link>
        </h3>
        <p className="featured-project__tagline">{project.tagline}</p>
        <p className="featured-project__summary">{project.summary}</p>

        <ul className="featured-project__highlights">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item}>
              <CheckCircle2 size={15} className="featured-project__check" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <ul className="featured-project__tech">
          {project.keyTech.map((tech) => (
            <li key={tech} className="featured-project__chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="featured-project__links">
          <Link to={casePath} className="featured-project__link featured-project__link--primary">
            Case study <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {project.links.live && (
            <LiveLink href={project.links.live} className="featured-project__link">
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
            </LiveLink>
          )}
          <a href={project.links.repo} target="_blank" rel="noreferrer" className="featured-project__link">
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
