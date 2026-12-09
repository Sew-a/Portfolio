import { ArrowDown, ArrowRight } from "lucide-react";
import { HeadingText } from "@/src/components/UI";
import { DIAGRAM } from "@/src/pages/work/google-picker/constants";

type NodeProps = { title: string; items: string[]; modifier: string };

function DiagramNode({ title, items, modifier }: NodeProps) {
  return (
    <div className={`gp-diagram__node gp-diagram__node--${modifier}`}>
      <h3 className="gp-diagram__node-title">{title}</h3>
      <ul className="gp-diagram__list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Edge({ label }: { label: string }) {
  return (
    <div className="gp-diagram__edge">
      <ArrowRight size={20} className="gp-diagram__arrow gp-diagram__arrow--wide" aria-hidden="true" />
      <ArrowDown size={20} className="gp-diagram__arrow gp-diagram__arrow--narrow" aria-hidden="true" />
      <span className="gp-diagram__edge-label">{label}</span>
    </div>
  );
}

export default function ArchitectureDiagram() {
  return (
    <section className="project-detail__overview gp-diagram">
      <HeadingText title={DIAGRAM.title} label={DIAGRAM.label} />
      <div className="gp-diagram__flow" role="img" aria-label="Host apps load the Google Picker micro-frontend at runtime; it talks to Google OAuth and Drive APIs and returns picked files to the host.">
        <DiagramNode {...DIAGRAM.hosts} modifier="host" />
        <Edge label={DIAGRAM.loadEdge} />
        <DiagramNode {...DIAGRAM.remote} modifier="remote" />
        <Edge label={DIAGRAM.apiEdge} />
        <DiagramNode {...DIAGRAM.google} modifier="google" />
      </div>
      <p className="gp-diagram__return">↩ {DIAGRAM.returnEdge}</p>
    </section>
  );
}
