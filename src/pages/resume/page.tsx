import ResumePage from "@/src/components/Resume/Resume";
import Seo from "@/src/components/Seo";
import "@/src/styles/sections.scss";

export default function Resume() {
  return (
    <div className="pages-spacing">
      <Seo
        title="Résumé — Sevak Avetisyan"
        description="Senior Frontend & Full-Stack Engineer résumé: 5+ years with React, TypeScript, micro-frontends and NestJS at Picsart. Open to remote roles in EMEA or worldwide."
      />
      <ResumePage />
    </div>
  );
}
