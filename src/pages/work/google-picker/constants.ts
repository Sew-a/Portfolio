// Google Picker case study (internal Picsart work: no public demo or repo).
// Facts must match LinkedIn and the CV: built from scratch with Module Federation,
// Google Auth/OAuth, Google APIs and analytics, imports images, videos and slides
// from Google Drive into the editor and the File System, reused across 4 teams.

export const GOOGLE_PICKER_SEO = {
  title: "Google Picker micro-frontend — Sevak Avetisyan",
  description:
    "Case study: a Google Drive import micro-frontend built from scratch with Module Federation at Picsart (150M+ users), reused across 4 teams.",
};

export const GOOGLE_PICKER = {
  meta: ["Picsart · internal", "Software Engineer II", "Built from scratch"],
  title: "Google Picker micro-frontend",
  tagline: "Google Drive import inside the Picsart editor and File System",
  summary:
    "I built the Google Picker micro-frontend from scratch with Module Federation. It lets users import images, videos and slides from Google Drive into the photo editor and the File System. The integration covered Google Auth/OAuth, Google APIs and analytics, and the module was reused across 4 teams on a platform with 150M+ users.",
  tech: ["React", "TypeScript", "Module Federation", "Google OAuth", "Google APIs", "Google Drive", "Analytics"],
  note: "Internal Picsart work, so there is no public demo or source code. The diagram shows the shape of the integration, not private code.",
  results: [
    { value: "4", label: "teams reused the module" },
    { value: "150M+", label: "users on the platform" },
    { value: "0 → 1", label: "built from scratch" },
  ],
};

export const DIAGRAM = {
  label: "// ARCHITECTURE",
  title: "How it fits together",
  hosts: {
    title: "Host apps",
    items: ["Photo editor", "File System", "Other team apps (4 teams in total)"],
  },
  loadEdge: "loads at runtime via Module Federation",
  remote: {
    title: "Google Picker micro-frontend",
    items: ["Google Auth / OAuth", "Drive file picker: images, videos, slides", "Analytics events"],
  },
  apiEdge: "OAuth + API calls",
  google: {
    title: "Google services",
    items: ["Google OAuth", "Google Drive APIs"],
  },
  returnEdge: "Picked files come back into the host for editing or storage",
};

export const DECISIONS = {
  label: "// DECISIONS",
  title: "Why it was built this way",
  items: [
    {
      title: "One module, many hosts",
      desc: "Shipping Drive import as a Module Federation remote meant each team embedded the same picker instead of building its own. Four teams ended up reusing it.",
    },
    {
      title: "The whole Google integration in one place",
      desc: "Google Auth/OAuth, the Google API calls and the analytics live inside the micro-frontend, so a host gets Drive import as a single integration.",
    },
    {
      title: "Works for the editor and the File System",
      desc: "The same module serves the photo editor and the File System, the reusable component library I built for sidebar and full-screen placements.",
    },
    {
      title: "Measured from day one",
      desc: "Analytics were part of the integration, not an afterthought, so product could see how people used Drive import.",
    },
  ],
};

export const QUOTE = {
  text: "He has deep expertise in Google services integrations - from authentication and APIs to analytics-related tooling and even Drive.",
  author: "Gegham Arevshatyan",
  role: "Sr. Software Engineer and Team Leader in Front-end, Picsart",
};
