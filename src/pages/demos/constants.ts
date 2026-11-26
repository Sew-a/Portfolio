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
  label: "// Live demos",
  title: "Demos",
  lead: "Three projects you can try right now, in the browser.",
};

export const GAME_DEMO = {
  label: "Game",
  title: "The Trip",
  summary:
    "A top-down neon action game I built solo: custom TypeScript engine on Canvas 2D, Blender characters and a soundtrack synthesized live in the browser.",
  note: "Demo of an upcoming Unity game. Keyboard and mouse; mature themes.",
  tech: ["TypeScript", "Canvas 2D", "Web Audio", "Blender"],
  openLabel: "Play The Trip",
  barTitle: "the-trip.game",
  image:
    "https://res.cloudinary.com/dlggumsot/image/upload/v1794400870/Screenshot_2026-11-11_163622_sm9ste.webp",
  imageAlt: "The Trip: neon top-down view of the house party with the player and the crew",
};

export const CHAT_DEMO = {
  label: "Full-stack",
  title: "Group Chat",
  summary:
    "Real-time group chat with a React client and a NestJS backend. Create a group, share the invite code, and messages arrive instantly over Socket.io.",
  note: "Sign up to start a conversation.",
  tech: ["React", "NestJS", "Socket.io", "PostgreSQL"],
  openLabel: "Open Chat",
  barTitle: "chat.app",
  image:
    "https://res.cloudinary.com/dlggumsot/image/upload/v1791109631/Screenshot_2026-10-04_141901_kuedn4.webp",
  imageAlt: "Group chat room with messages and an invite code",
};

export const CANVAS_DEMO = {
  label: "Micro-frontend",
  title: "Canvas Miniapp",
  summary:
    "Draw shapes and text on an infinite Konva.js canvas, shipped as a separate app and loaded into this site at runtime with Module Federation.",
  note: "Work in progress.",
  tech: ["React", "Konva.js", "Module Federation", "Vite"],
  openLabel: "Open Canvas",
  barTitle: "canvas.miniapp",
};

export const CANVAS_MINIAPP = {
  barTitle: "// Canvas Miniapp",
  backLabel: "All demos",
  loading: "Loading miniapp...",
  errorTitle: "Failed to load miniapp",
};

export const DEMOS_SEO = {
  title: "Demos — Sevak Avetisyan, Senior Frontend & Full-Stack Engineer",
  description: "Live demos: a Konva whiteboard micro-frontend loaded at runtime via Module Federation, a real-time group chat, and The Trip, a browser action game.",
};
