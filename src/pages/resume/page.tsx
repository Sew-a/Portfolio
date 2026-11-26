import ResumePage from "@/src/components/Resume/Resume";
import Seo from "@/src/components/Seo";
import "@/src/styles/sections.scss";

export default function Resume() {
  return (
    <div>
      <Seo
        title="Résumé — Sevak Avetisyan"
        description="Résumé of Sevak Avetisyan, Senior Front-End Developer at Wirestock: 5+ years with React, TypeScript and micro-frontends, most of them at Picsart. Open to remote roles in EMEA or worldwide."
      />
      <ResumePage />
    </div>
  );
}
