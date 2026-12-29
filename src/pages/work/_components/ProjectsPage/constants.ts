export const PROJECTS_HERO = {
  label: "// SELECTED WORK",
  title: "Work",
  dot: ".",
  lead:
    "I design systems and build them end to end. On the front end that means React and TypeScript, micro-frontends with Module Federation and shared component libraries. On the back end it means NestJS APIs, real-time messaging with Socket.io and PostgreSQL. I also work in C#, .NET and Unity, building game mechanics and physics.",
};

export const SYSTEM_DIAGRAM = {
  summary:
    "System design: a canvas micro-frontend loads into the React app through Module Federation. The app talks to a NestJS API over REST and Socket.io, which stores data in PostgreSQL and images in object storage.",
  nodes: [
    { id: "remote", title: "Canvas remote", detail: "React and Konva", x: 140, y: 6 },
    { id: "client", title: "React app", detail: "TypeScript and Zustand", x: 140, y: 126 },
    { id: "api", title: "NestJS API", detail: "JWT auth and gateway", x: 140, y: 246 },
    { id: "db", title: "PostgreSQL", detail: "Users, groups, messages", x: 20, y: 372 },
    { id: "files", title: "Object storage", detail: "Uploaded images", x: 260, y: 372 },
  ],
  links: [
    { d: "M240 74V124", label: "Module Federation", x: 252, y: 104 },
    { d: "M240 194V244", label: "REST and Socket.io", x: 252, y: 224 },
    { d: "M200 314C200 345 120 340 120 370", label: "Prisma", x: 92, y: 336 },
    { d: "M280 314C280 345 360 340 360 370", label: "", x: 0, y: 0 },
  ],
};

export const PROJECTS_HERO_ANIMATIONS = {
  label: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.15 },
  },
  title: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.75,
      delay: 0.25,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
  },
  lead: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.4 },
  },
};

export const PROJECTS_HEADING = {
  title: "Work / Projects",
  label: "// CASE STUDIES",
};