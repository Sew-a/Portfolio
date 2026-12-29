import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { FadeIn } from "@/src/components/UI";
import { testimonialsData } from "@/src/data/testimonialsData";
import { paths } from "@/src/routes/mainRoutes";

const highlighted = testimonialsData.filter((t) => t.highlight);

export function RecommendationsSection() {
  return (
    <section className="recommendations">
      <FadeIn>
        <span className="recommendations__label">{"// RECOMMENDATIONS"}</span>
        <h2 className="recommendations__title">What my Picsart colleagues say</h2>
        <div className="recommendations__grid">
          {highlighted.map((t) => (
            <figure key={t.id} className="recommendations__card">
              <Quote size={20} className="recommendations__icon" aria-hidden="true" />
              <blockquote className="recommendations__quote">{t.highlight}</blockquote>
              <figcaption className="recommendations__author">
                <span className="recommendations__name">{t.name}</span>
                <span className="recommendations__relation">{t.relation}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link to={paths.work} className="recommendations__more">
          Read all {testimonialsData.length} recommendations <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </FadeIn>
    </section>
  );
}
