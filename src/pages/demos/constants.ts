export const FEDERATION_NAME = "main_app";
export const REMOTE_NAME = "demos";
export const REMOTE_ENTRY =
  import.meta.env.VITE_REMOTE_DEMOS_URL ??
  "http://localhost:3001/remoteEntry.js";
export const REMOTE_MODULE = "demos/DemosApp";

export const FEDERATION_OPTIONS = {
  name: FEDERATION_NAME,
  remotes: [
    {
      name: REMOTE_NAME,
      type: "module" as const,
      entry: REMOTE_ENTRY,
    },
  ],
};

export const DEMOS_HEADER = {
  title: "Demos",
  lead: "Try them right here in the browser.",
};

export const GAME_DEMO = {
  title: "The Trip",
  summary: "Top-down neon action game.",
  note: "Keyboard and mouse. Mature themes.",
  tech: ["TypeScript", "Canvas 2D", "Blender"],
  openLabel: "Play The Trip",
  image:
    "https://res.cloudinary.com/dlggumsot/image/upload/v1794400870/Screenshot_2026-11-11_163622_sm9ste.webp",
  imageAlt: "The Trip: neon top-down view of the house party with the player and the crew",
};

export const CHAT_DEMO = {
  title: "Group Chat",
  summary: "Real-time rooms with invite codes.",
  note: "Sign up to start.",
  tech: ["React", "NestJS", "Socket.io"],
  openLabel: "Open Chat",
  image:
    "https://res.cloudinary.com/dlggumsot/image/upload/v1791109631/Screenshot_2026-10-04_141901_kuedn4.webp",
  imageAlt: "Group chat room with messages and an invite code",
  /** The screenshot's content sits on the right. */
  alignRight: true,
};

export const CANVAS_DEMO = {
  title: "Canvas Miniapp",
  summary: "Infinite whiteboard, loaded at runtime.",
  note: "Work in progress.",
  tech: ["React", "Konva.js", "Module Federation"],
  openLabel: "Open Canvas",
  image:
    "https://res.cloudinary.com/dlggumsot/image/upload/v1791109632/Screenshot_2026-10-04_142652_z1ocpl.webp",
  imageAlt: "Whiteboard with shapes, text and a sticky note",
};

export const CANVAS_MINIAPP = {
  barTitle: "// Canvas Miniapp",
  backLabel: "All demos",
  loading: "Loading miniapp...",
  errorTitle: "Failed to load miniapp",
};

export const DEMOS_SEO = {
  title: "Demos — Sevak Avetisyan, Senior Software Engineer",
  description: "Live demos: a Konva whiteboard micro-frontend loaded at runtime via Module Federation, a real-time group chat, and The Trip, a browser action game.",
};
