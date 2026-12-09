import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Quote } from "lucide-react";
import Seo from "@/src/components/Seo";
import { FadeIn, HeadingText } from "@/src/components/UI";
import { paths } from "@/src/routes/mainRoutes";
import ArchitectureDiagram from "./_components/ArchitectureDiagram";
import { DECISIONS, GOOGLE_PICKER, GOOGLE_PICKER_SEO, QUOTE } from "./constants";
import "@/src/styles/sections.scss";
import "@/src/pages/work/_components/ProjectDetail/styles.scss";
import "./styles.scss";

export default function GooglePickerCaseStudy() {
  return (
    <main
      className="project-detail google-picker"
      style={{ "--project-accent": "#00f0ff" } as CSSProperties}
    >
      <Seo title={GOOGLE_PICKER_SEO.title} description={GOOGLE_PICKER_SEO.description} />

      <div className="project-detail__back">
        <Link to={paths.work}>
          <ArrowLeft size={16} /> All work
        </Link>
      </div>

      <FadeIn>
        <header className="project-detail__hero">
          <div className="project-detail__meta">
            {GOOGLE_PICKER.meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <h1 className="project-detail__title">{GOOGLE_PICKER.title}</h1>
          <p className="project-detail__tagline">{GOOGLE_PICKER.tagline}</p>
          <p className="project-detail__summary">{GOOGLE_PICKER.summary}</p>
          <div className="project-detail__tech">
            {GOOGLE_PICKER.tech.map((tech) => (
              <span key={tech} className="project-detail__chip">
                {tech}
              </span>
            ))}
          </div>
          <p className="google-picker__note">{GOOGLE_PICKER.note}</p>
        </header>
      </FadeIn>

      <div className="google-picker__results">
        {GOOGLE_PICKER.results.map((r) => (
          <div key={r.label} className="google-picker__result">
            <span className="google-picker__result-value">{r.value}</span>
            <span className="google-picker__result-label">{r.label}</span>
          </div>
        ))}
      </div>

      <ArchitectureDiagram />

      <section className="project-detail__architecture">
        <HeadingText title={DECISIONS.title} label={DECISIONS.label} />
        <div className="project-detail__arch-grid">
          {DECISIONS.items.map((item, index) => (
            <div key={item.title} className="project-detail__arch-card">
              <span className="project-detail__arch-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <figure className="google-picker__quote">
        <Quote size={22} aria-hidden="true" className="google-picker__quote-icon" />
        <blockquote>{QUOTE.text}</blockquote>
        <figcaption>
          <strong>{QUOTE.author}</strong> · {QUOTE.role}
        </figcaption>
      </figure>
    </main>
  );
}
