export const HERO_DATA = {
  name: "Sevak Avetisyan",
  /** Hero titles that rotate word by word. Each entry is one title, one array item per line. */
  titles: [
    ["Senior", "Frontend", "Engineer"],
    ["Full-Stack", "Engineer"],
  ],
  /** Shown under the name in the hero; keep in step with the LinkedIn "Open to" line. */
  availability: "Yerevan, Armenia · UTC+4 · Open to remote and hybrid roles",
  /** PDF in public/, linked from the hero and the header. */
  cvFile: "/Sevak_Avetisyan_Senior_Frontend_Developer_CV.pdf",
  /** Career story under the hero, one item per paragraph. Same text as the LinkedIn About; keep both in step. */
  story: [
    "In my first developer job I moved old vanilla JavaScript to React, and six months later I was at Picsart, building for a platform with 150M+ users.",
    "I started there with landing pages. Over five years I grew into setting up whole pieces of the product from scratch: three micro-frontends, one of them a Google Drive picker that four teams reused, plus a component library that saved 20 hours every sprint. The part I like most is where a design, another team's code and an outside API have to meet, and the person using it never notices the seams.",
    "After Picsart I went deeper into the backend with a real-time chat built on NestJS and PostgreSQL, and gave Claude Code a face: Rusty, a desktop robot that shows what it's doing while I work.",
    "Today I'm a Senior Front-End Developer at Wirestock, building features across the frontend and backend of AI training data projects. I'm always happy to talk about a team where I can take a feature from idea to production.",
  ],
  email: "sevavetisyan97@gmail.com",
  phone: "+374 41 080497",
  linkedin: "https://www.linkedin.com/in/sevak-avetisyan-arm/",
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  role: string;
  year: string;
  status?: string;
  image: string;
  imageAlt: string;
  accent: string;
  icon: string;
  links: { live?: string; repo: string };
  techStack: string[];
  highlights: string[];
  architecture: { title: string; desc: string }[];
  features: { title: string; desc: string }[];
  screenshots?: { src: string; title: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "rusty-companion",
    title: "Rusty Companion",
    tagline: "A little animated robot on your desktop that shows what Claude Code is doing",
    summary:
      "Rusty is a free, open-source desktop companion for Claude Code. While Claude works in the terminal or the Claude desktop app, Rusty thinks, gets busy, points at the browser, asks for your permission, cheers when a task is done and reads a short summary of the reply aloud. Anyone can download it from GitHub and run it on Windows, with macOS in beta.",
    description:
      "Rusty is an original character I designed from my own sketches and built end to end: a boxy burnt-orange screen robot modelled and animated in Blender with a Python script, rendered in a transparent always-on-top Electron window with three.js. Claude Code sends each event (prompt submitted, tool used, permission needed, reply finished) to a local HTTP hook server, and pure, unit-tested modules turn those events into Rusty's moods. Win32 calls through koffi let him find and sit on the active window, and Kokoro-82M runs on the CPU to give him a voice, so nothing leaves your machine. It is a free project for anyone to clone from GitHub and use; it runs daily on Windows 11, should work on macOS too (everything except sitting on windows, not tested yet), and Linux isn't supported yet.",
    role: "Solo developer & designer",
    year: "2026",
    image:
      "https://res.cloudinary.com/dlggumsot/image/upload/v1794910795/Screenshot_2026-11-17_141530_pc7kkx.webp",
    imageAlt: "Rusty, a boxy orange robot with a screen face, saying hi in a speech bubble",
    accent: "#d97757",
    icon: "BotMessageSquare",
    links: {
      repo: "https://github.com/Sew-a/rusty-companion",
    },
    techStack: [
      "Electron",
      "TypeScript",
      "three.js",
      "Blender (Python)",
      "Claude Code hooks",
      "Kokoro TTS",
      "koffi (Win32)",
      "esbuild",
      "Vitest",
    ],
    highlights: [
      "Free and open source: clone it from GitHub, run npm install and npm start",
      "Reacts live to Claude Code in the terminal and in the Claude desktop app's Code tab",
      "Original 3D character, modelled and animated by a re-runnable Blender Python script",
      "Speaks reply summaries with an on-device voice model; no audio or text leaves your computer",
      "Strolls along the taskbar and hops onto the window you click",
    ],
    architecture: [
      {
        title: "Claude Code hooks → local server",
        desc: "An installer adds http hooks to ~/.claude/settings.json that post every Claude Code event to 127.0.0.1. The server always answers instantly with {}, so it never approves or blocks anything for the user, and fails silently when Rusty isn't running.",
      },
      {
        title: "Pure decision modules",
        desc: "The event router, state machine and idle scheduler are plain TypeScript with no Electron imports, covered by Vitest. The renderer only applies their decisions to the model.",
      },
      {
        title: "Blender to glTF pipeline",
        desc: "One Python script builds the model, props, colours and animation clips and exports a ~90 KB glTF. Sync tests keep clip frame ranges, part names and the screen aspect in step between Blender and the app.",
      },
      {
        title: "Desktop integration",
        desc: "A transparent always-on-top Electron window, Win32 calls via koffi to find the active window and the taskbar, and a worker that runs the Kokoro-82M voice model on the CPU.",
      },
    ],
    features: [
      {
        title: "Shows Claude's state",
        desc: "Thinking dots when you send a prompt, a busy look while Claude edits files or runs commands, pointing when it uses the browser, notes on a notepad during research.",
      },
      {
        title: "Asks for permission",
        desc: "Waves both arms and asks out loud when Claude needs your OK; after a minute he knocks on his screen to remind you.",
      },
      {
        title: "Reads replies aloud",
        desc: "Cheers when Claude finishes, shows the answer in a speech bubble and reads the first three sentences, then offers to read the rest.",
      },
      {
        title: "Lives on your desktop",
        desc: "Strolls along the taskbar, sits on the active window, watches your mouse, yawns, sips coffee in the morning and dances after a long task.",
      },
      {
        title: "Spoken skills",
        desc: "Optional Claude Code skills for discussion, brainstorming, quizzes and a daily recap, written to be heard rather than read.",
      },
      {
        title: "Private by default",
        desc: "Everything runs locally: hook events only go to 127.0.0.1 and the voice model runs on your CPU.",
      },
    ],
    screenshots: [
      { src: "/projects/rusty-tour-sheet.png", title: "Every state Rusty can be in" },
      { src: "/projects/rusty-moods-sheet.png", title: "Taking notes, sprinting, resting, dancing, knocking and morning coffee" },
    ],
  },
  {
    slug: "the-trip",
    title: "The Trip",
    tagline: "Top-down neon action game, a playable demo of an upcoming Unity indie title",
    summary:
      "A story-driven top-down action game I designed and built on my own: a house party that turns into a trip through shadow corridors, a boss fight and a maze with no way out, ending quietly back home. It runs in the browser on a custom TypeScript + Canvas 2D engine. This is the demo version; the full indie game is being built in Unity and C#.",
    description:
      "The Trip is a five-act narrative game playable right here on the portfolio. The engine is plain TypeScript with no game framework: a 60 Hz fixed-step loop, circle-vs-wall collision, a camera with screen shake, particles and a sprite renderer on Canvas 2D. React only mounts the canvas and draws the HUD, dialogue and menus from a Zustand store. The characters and props are low-poly models I made in Blender and rendered top-down into a pixel sprite atlas with a Python script, and every sound and the synthwave soundtrack are synthesized live with the Web Audio API. I used Claude as an AI pair programmer throughout. The browser build is a demo to test the story, pacing and combat before the full game in Unity and C#.",
    role: "Solo developer · Design, code & art",
    year: "2026",
    status: "Demo",
    image:
      "https://res.cloudinary.com/dlggumsot/image/upload/v1794400870/Screenshot_2026-11-11_163622_sm9ste.webp",
    imageAlt: "The Trip: neon top-down view of the house party with the player, the crew and the task list",
    accent: "#ff007f",
    icon: "Gamepad2",
    links: {
      live: "/game",
      repo: "https://github.com/Sew-a/Portfolio",
    },
    techStack: [
      "TypeScript",
      "Canvas 2D",
      "Web Audio API",
      "React",
      "Zustand",
      "Blender",
      "Python",
      "Claude",
    ],
    highlights: [
      "Built solo: game design, story, engine code and Blender art",
      "Five acts: party chores, shadow corridors, a three-phase boss, a generated maze and a quiet ending",
      "Custom TypeScript engine with a 60 Hz fixed-step loop on Canvas 2D, no game framework",
      "Low-poly Blender models rendered top-down into a pixel sprite atlas",
      "Playable demo; the full indie game is in development in Unity and C#",
    ],
    architecture: [
      {
        title: "Engine without React in the loop",
        desc: "The engine owns the canvas, input, a 60 Hz fixed-step simulation and rendering. React mounts it once and renders the HUD, dialogue and menus from a Zustand store, so the game loop never re-renders components.",
      },
      {
        title: "Story as data",
        desc: "Every chore and story beat is one entry in a steps table with its task text, target hotspot and interaction. Dialogue trees and scripted scenes live in their own modules, so adding content doesn't touch engine code.",
      },
      {
        title: "Blender to sprite atlas pipeline",
        desc: "A Python script builds the low-poly models in Blender, renders each one top-down with a toon shader and outlines, downscales it to crisp pixels and packs everything into one atlas.png + atlas.json.",
      },
      {
        title: "Synthesized audio",
        desc: "No audio files: the synthwave loop, ambient drones and all sound effects are generated at runtime with the Web Audio API.",
      },
    ],
    features: [
      {
        title: "Five-act story",
        desc: "A house party where the world starts grey and turns colourful, a corridor walk with a choice of paths, a boss, a loneliness scene, a maze and a last act back home.",
      },
      {
        title: "Combat",
        desc: "Knife stab, dash with invincibility frames, hit-stop and screen shake, combo scoring and a graded result screen after fight acts.",
      },
      {
        title: "Boss fight",
        desc: "A three-phase boss with a kick shockwave, a steam cone and a faster final phase.",
      },
      {
        title: "Generated maze",
        desc: "A dark office maze generated every run with depth-first search, footprints showing where you've walked and shadows waiting on the route.",
      },
      {
        title: "Branching dialogue",
        desc: "Conversations with the crew with numbered choices, plus small talk with whoever sits next to you on the couch.",
      },
      {
        title: "Checkpoints",
        desc: "Dying restarts the current act. The reached act is saved in localStorage so you can continue later.",
      },
    ],
  },
  {
    slug: "micro-canvas",
    title: "Micro Canvas",
    tagline: "Miro-like whiteboard shipped as a Module Federation remote",
    summary:
      "An infinite-canvas whiteboard built with React, Konva, and Zustand, deployed on its own and loaded into this portfolio at runtime through Module Federation. Draw, add shapes, text and sticky notes, zoom and pan, then export the board to PNG or JSON.",
    description:
      "Micro Canvas is a standalone Vite app that exposes a single ./DemosApp entry through @module-federation/vite. This portfolio acts as the host: it fetches remoteEntry.js at runtime and mounts the board into its own React root, so the canvas builds and deploys independently from the site. The board is rendered with Konva via react-konva, all state (elements, selection, camera) lives in one Zustand store, and every interaction (pointer, keyboard, zoom, resize, colorize, export) sits in its own single-purpose module, so components only wire handlers up.",
    role: "Creator · Frontend Engineer",
    year: "2026",
    status: "In progress",
    image:
      "https://res.cloudinary.com/dlggumsot/image/upload/v1791109632/Screenshot_2026-10-04_142652_z1ocpl.webp",
    imageAlt: "Micro Canvas whiteboard with shapes, text, a sticky note and freehand arrows",
    accent: "#00f0ff",
    icon: "PenTool",
    links: {
      live: "/demos",
      repo: "https://github.com/Sew-a/micro-canvas-app",
    },
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Module Federation",
      "Konva",
      "react-konva",
      "Zustand",
    ],
    highlights: [
      "Ships as a Module Federation remote and loads into this portfolio at runtime",
      "Infinite dark grid with cursor-anchored zoom and Space / drag-to-pan",
      "Squares, freehand drawing, inline-edited text, and sticky notes",
      "Contextual color panel and resize handles for the selected element",
      "Export the board as a PNG image or as JSON state",
    ],
    architecture: [
      {
        title: "Runtime composition",
        desc: "The remote exposes ./DemosApp via @module-federation/vite. The host loads remoteEntry.js with @module-federation/runtime and mounts the board in its own React root, so each side builds and deploys on its own schedule.",
      },
      {
        title: "Single Zustand store",
        desc: "Elements, selection, active tool, and camera all live in one store. The board stays decoupled from host routing and data, and is ready for persistence or sync later.",
      },
      {
        title: "Interaction modules, not inline handlers",
        desc: "Pointer, keyboard, wheel, transform, colorize, text-edit, export, and zoom logic each live in their own module under lib/interactions. CanvasStage is a thin shell that spreads handlers returned by hooks.",
      },
      {
        title: "Camera-aware rendering",
        desc: "A screen-fixed grid follows the camera, and all placement and drawing math converts screen coordinates to board coordinates, so tools behave the same at any zoom level.",
      },
    ],
    features: [
      {
        title: "Shapes & drawing",
        desc: "Click to drop a square or drag to draw a custom one; drag freehand to draw lines.",
      },
      {
        title: "Text & stickers",
        desc: "The inline editor opens on click and captures the first keystroke. Enter commits, Esc cancels, and double-click re-edits a sticker.",
      },
      {
        title: "Select, move & resize",
        desc: "Click to select, drag to move, resize squares with handles, and Del / Backspace to remove.",
      },
      {
        title: "Color panel",
        desc: "Recolors the border of squares, the stroke of drawings, the text of text nodes, and the fill of stickers.",
      },
      {
        title: "Zoom & pan",
        desc: "Wheel zoom around the cursor, pan with drag, Space or the middle button, plus − / + / Reset controls.",
      },
      {
        title: "Export",
        desc: "Download the board as a PNG image or save its state as a JSON file.",
      },
    ],
  },
  {
    slug: "chat-app",
    title: "Real-time Group Chat",
    tagline: "React client + NestJS / Socket.io backend with invite-code groups",
    summary:
      "A full-stack group chat: sign up, create a group to get an invite code or join one, then message everyone in the room in real time. The React client lives in this portfolio at /chat, and the NestJS backend runs on Railway with PostgreSQL.",
    description:
      "The backend is a NestJS app split into one module per concern (auth, user, group, chat), with Prisma on PostgreSQL, Passport JWT auth with argon2 hashing, and a Socket.io gateway on the /chat namespace. Group membership is checked on every REST call and every WebSocket event. The frontend in this portfolio validates every response with Zod, keeps auth and chat state in Zustand stores, shares one socket connection per token, rejoins rooms after reconnects, and pages through history with a cursor.",
    role: "Creator · Full-stack Engineer",
    year: "2026",
    status: "Live",
    image:
      "https://res.cloudinary.com/dlggumsot/image/upload/v1791109631/Screenshot_2026-10-04_141901_kuedn4.webp",
    imageAlt: "Group chat room with messages and a copyable invite code",
    accent: "#ff2d95",
    icon: "MessagesSquare",
    links: {
      live: "/chat",
      repo: "https://github.com/Sew-a/Chat-app",
    },
    techStack: [
      "React",
      "TypeScript",
      "NestJS",
      "Socket.io",
      "PostgreSQL",
      "Prisma",
      "Zustand",
      "Zod",
      "Passport JWT",
      "Railway Buckets",
      "Railway",
    ],
    highlights: [
      "Real-time messaging over a Socket.io gateway with JWT-authenticated handshakes",
      "Invite-code groups: create a room or join one with an 8-character code",
      "Membership enforced on every REST and WebSocket operation",
      "Cursor-based message history, 30 messages per page",
      "Zod-validated API layer and Zustand stores on the React side",
    ],
    architecture: [
      {
        title: "Modular NestJS backend",
        desc: "Auth, user, group, and chat modules with global Prisma and storage modules. A global ValidationPipe with class-validator DTOs checks every input.",
      },
      {
        title: "REST + WebSockets",
        desc: "REST handles auth, groups, history, and uploads. The /chat Socket.io namespace handles join_group and send_message, broadcasts new_message to the room, and reports rejected events through a structured exception event.",
      },
      {
        title: "Typed client contract",
        desc: "Zod schemas validate every response. A shared fetch layer attaches the Bearer token, surfaces backend messages, and signs the user out on a 401.",
      },
      {
        title: "Socket lifecycle",
        desc: "One shared socket per token. Rooms are rejoined after reconnects, and signing out disconnects the socket and clears chat state.",
      },
    ],
    features: [
      {
        title: "Auth",
        desc: "Email and password sign-up and sign-in with argon2 hashing and a 7-day JWT, plus an optional avatar URL.",
      },
      {
        title: "Groups",
        desc: "Create a group to get a unique invite code, or join with one. Your groups are listed with their codes.",
      },
      {
        title: "Live chat",
        desc: "Messages appear instantly for everyone in the room, with avatars, timestamps, and auto-scroll.",
      },
      {
        title: "History",
        desc: "Load older messages with cursor pagination, 30 messages per page.",
      },
      {
        title: "Image uploads (backend)",
        desc: "Multipart upload to a private Railway Bucket, served back through the API, with a MIME whitelist, a 10 MB cap, and server-side file extensions.",
      },
      {
        title: "Deployment",
        desc: "NestJS and Socket.io on Railway with PostgreSQL and committed Prisma migrations. The client deploys with this portfolio.",
      },
    ],
    screenshots: [
      {
        src: "https://res.cloudinary.com/dlggumsot/image/upload/v1791109632/Screenshot_2026-10-04_141830_fgergl.webp",
        title: "Group list: create a group or join with an invite code",
      },
    ],
  },
  {
    slug: "ai-agents",
    title: "AI Agents & Prompt Engineering Hub",
    tagline: "A practical LLM knowledge platform — prompts, agents & RAG made copyable",
    summary:
      "A curated educational platform teaching prompt engineering, AI agents, RAG, and reusable agent workflows — with copyable examples for ChatGPT, Claude, Gemini, and more. Served statically to thousands, built with Next.js 16 + React Compiler.",
    description:
      "A knowledge hub built around the idea of 'using LLMs like a daily thinking system, not just a chat box.' It covers 9 prompt techniques, the three pillars of AI agents, a deep RAG explainer, 24 copyable library prompts across 8 categories, free-agent tool comparisons, and reusable workflow patterns. The repo is also an experimentation lab: multi-agent skill prompt files, agent-orchestration workflows, and a browser game built by AI agents.",
    role: "Creator · Writer · Engineer",
    year: "2026",
    status: "Live",
    image:
      "https://res.cloudinary.com/dlggumsot/image/upload/v1783354442/Screenshot_2026-07-06_193842_qqp0jb.webp",
    imageAlt: "AI Agents Hub prompts page",
    accent: "#a855f7",
    icon: "Bot",
    links: {
      live: "https://ai-agents.sevavetisyan97.workers.dev",
      repo: "https://github.com/Sew-a/AI-Agents",
    },
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Compiler",
      "CSS Modules",
      "Cloudflare Pages/Workers",
      "OpenNext",
    ],
    highlights: [
      "9 prompt techniques with copyable examples, from zero-shot to Reflexion",
      "AI agents deep-dive: planning, tools, memory, workflows vs agents",
      "RAG & grounding pipeline explained end-to-end (chunking → embeddings → retrieval)",
      "24-prompt library across 8 categories with one-click copy",
      "Static, server-rendered, zero runtime fetching — deployable anywhere",
    ],
    architecture: [
      {
        title: "Typed data modules instead of a CMS",
        desc: "All content lives in strongly typed TS data modules (Technique, AgentWorkflow, LibraryItem…) rendered by server components. The whole site is static and trivially deployable.",
      },
      {
        title: "Server components by default",
        desc: "Only two client components carry real interactivity — library tabs and copy-to-clipboard. Everything else is rendered on the server.",
      },
      {
        title: "Edge deployment",
        desc: "Next.js 16 App Router compiled to Cloudflare Workers via OpenNext + wrangler, with immutable static cache headers and a self-referencing service binding.",
      },
      {
        title: "Token-driven design system",
        desc: "CSS custom properties define the entire dark purple/indigo theme; monospace for prompt blocks, gradient accent headings, staggered entrance animations.",
      },
    ],
    features: [
      {
        title: "Learning guides",
        desc: "Basics, 9 techniques, agents, RAG, and a 6-step learning path — each with how-to steps and a copyable example.",
      },
      {
        title: "Prompt library",
        desc: "24 prompts in 8 categories (Design, Dev, Marketing, Education, Analytics, Reasoning, Agents, Study) with use-case notes.",
      },
      {
        title: "Agent workflows",
        desc: "Prompt contracts, planner→builder→reviewer, agent chatrooms, stochastic consensus, and self-modifying rules engines.",
      },
      {
        title: "Tool comparisons",
        desc: "9 free open-source AI coding tools compared by type, license, self-host capability, and stars, with copyable install commands.",
      },
      {
        title: "Copy-to-clipboard everywhere",
        desc: "Robust Clipboard API with a hidden-textarea execCommand fallback and instant 'Copied!' feedback on every prompt.",
      },
      {
        title: "Experimentation lab",
        desc: "Repo also contains multi-agent skill prompt files, orchestration docs (Claude planner + Codex builder + Gemini researcher), and a browser game.",
      },
    ],
  },
];

export type FeaturedItem = {
  slug: string;
  title: string;
  tagline: string;
  image: string;
  accent: string;
  href?: string;
  comingSoon?: boolean;
  tags: string[];
  /** One measurable result shown under the title. */
  result: string;
  /** Omitted for internal Picsart work that has no public demo or repo. */
  links?: { live?: string; repo?: string };
};

export const FEATURED_WORK: FeaturedItem[] = [
  {
    slug: "rusty-companion",
    title: "Rusty Companion",
    tagline: "Animated desktop robot that shows what Claude Code is doing",
    image: PROJECTS[0].image,
    accent: "#d97757",
    href: "/work/rusty-companion",
    tags: ["Electron", "three.js", "Blender", "Claude Code hooks", "TypeScript"],
    result:
      "Free and open source on GitHub: he thinks, works, asks for permission and reads Claude's replies aloud, all on your machine.",
    links: PROJECTS[0].links,
  },
  {
    slug: "micro-canvas",
    title: "Micro Canvas",
    tagline: "Miro-like whiteboard loaded at runtime via Module Federation",
    image: PROJECTS[2].image,
    accent: "#00f0ff",
    href: "/work/micro-canvas",
    tags: ["React", "TypeScript", "Vite", "Module Federation", "Konva.js"],
    result:
      "Miro-like whiteboard shipped as an independent module and loaded at runtime. LCP 1.50s, CLS 0.00, INP 64ms.",
    links: PROJECTS[2].links,
  },
  {
    slug: "chat-app",
    title: "Real-time Group Chat",
    tagline: "React + NestJS / Socket.io group chat",
    image: PROJECTS[3].image,
    accent: "#ff2d95",
    href: "/work/chat-app",
    tags: ["React", "NestJS", "Socket.io", "PostgreSQL", "Prisma"],
    result:
      "Sign in, create a group, share the invite code, and only people with the code can join. Live updates over WebSockets.",
    links: PROJECTS[3].links,
  },
  {
    slug: "ai-agents",
    title: "AI Agents & Prompt Engineering Hub",
    tagline: "Prompt engineering, agents & RAG made copyable",
    image: PROJECTS[4].image,
    accent: "#a855f7",
    href: "/work/ai-agents",
    tags: ["Next.js 16", "React 19", "Cloudflare"],
    result:
      "11 pages on prompts, agents and RAG, with client-side search and a comparison of 9 open-source coding agents.",
    links: PROJECTS[4].links,
  },
  {
    slug: "google-picker",
    title: "Google Picker micro-frontend",
    tagline: "Google Drive file picker embedded as micro-frontend",
    image: "https://res.cloudinary.com/dlggumsot/image/upload/v1779292516/MyProject2_dvlxy8.png",
    accent: "#00f0ff",
    href: "/work/google-picker",
    tags: ["React", "Module Federation", "Google OAuth", "Google APIs"],
    result: "Google Drive import inside the editor, reused across 4 teams at Picsart.",
  },
  {
    slug: "file-system",
    title: "File System library",
    tagline: "File system with tree view, drag & drop, and file operations",
    image: "https://res.cloudinary.com/dlggumsot/image/upload/v1779292518/MyProject3_yzfsbw.png",
    accent: "#a855f7",
    comingSoon: true,
    tags: ["React", "TypeScript"],
    result:
      "About 15 reusable components with one interface for sidebar and full-screen use, saving 20 hours per sprint.",
  },
];

export const EXPERIENCE = [
  {
    company: "Wirestock",
    location: "Remote",
    period: "Oct 2026 – Present",
    companySummary:
      "AI data company supplying image, video, design and music datasets to AI labs from a global network of creators",
    roles: [
      {
        title: "Senior Front-End Developer",
        period: "Oct 2026 – Present",
        achievements: [
          "Implement new features across the frontend and backend of existing full-stack applications for AI training data projects.",
          "Deliver small, well-scoped features and fixes in established codebases, following the existing architecture, conventions and code review process.",
          "Review code on AI training projects for correctness, quality and maintainability.",
        ],
      },
    ],
  },
  {
    company: "Picsart",
    location: "Yerevan, Armenia",
    period: "May 2021 – Apr 2026",
    companySummary:
      "AI-powered creative platform for photo, video, and design, serving 150M+ users worldwide.",
    roles: [
      {
        title: "Software Engineer II",
        period: "Mar 2025 – Apr 2026",
        achievements: [
          "Architected frontend solutions for the photo editor, File System, component library, and micro-frontend ecosystem serving 150M+ users.",
          "Created a reusable File System library, ~15 reusable components, and a unified interface contract, implementing reusability for both sidebar and full-screen placements with different UIs, saving 20 hours per sprint.",
          "Built the Google Picker micro-frontend from scratch with Module Federation, Google Auth/OAuth, Google APIs, and analytics, enabling users to import files (images, videos, slides) from Google Drive for use in the editor and file system, and enabling reuse across 4 teams.",
          "Reduced production bugs in the core editor by 9.3% through Datadog-driven root-cause analysis, identifying and fixing unhandled API responses by implementing proper error handling.",
        ],
      },
      {
        title: "Software Engineer I",
        period: "Apr 2022 – Feb 2025",
        achievements: [
          "Set up a cross-project Commenting micro-frontend from scratch, using Cursor + Claude for the API integration, which cut delivery from 6 to 3 weeks.",
          "Set up the Storage micro-frontend from scratch and added features to 3+ other Module Federation apps, enabling independent integration and releases.",
          "Automated landing page data migration from local storage to a CDN.",
          "Raised unit test coverage (Jest, React Testing Library) on the landing and File System projects from ~0 to 50–65% within 3–5 weeks.",
        ],
      },
      {
        title: "UI Engineer",
        period: "May 2021 – Apr 2022",
        achievements: [
          "Built and optimized React/Next.js landing pages for web performance.",
          "Increased the main page Lighthouse performance score to 90.",
          "Built and contributed to 20+ landing pages, maintaining Lighthouse scores of 75–85.",
        ],
      },
    ],
  },
  {
    company: "JoinToHire",
    location: "Yerevan, Armenia",
    period: "Nov 2020 – May 2021",
    companySummary:
      "Freelance marketplace connecting businesses with remote digital professionals.",
    roles: [
      {
        title: "Frontend Developer",
        period: "Nov 2020 – May 2021",
        achievements: [
          "Built lightweight landing pages and e-commerce interfaces with HTML, CSS/Sass, JavaScript, jQuery, and React.",
          "Migrated legacy vanilla JavaScript functionality to React, improving maintainability and extensibility.",
          "Optimized frontend performance, achieving 80–90 Lighthouse scores.",
        ],
      },
    ],
  },
];

export const SKILL_CATEGORIES = [
  { cat: "Languages & Core Web", items: ["JavaScript", "TypeScript", "HTML", "GraphQL"] },
  { cat: "Frameworks & Platforms", items: ["React", "Next.js", "Node.js"] },
  { cat: "Architecture", items: ["Micro-frontends", "Module Federation", "Design Systems",] },
  { cat: "State Management", items: ["Context", "Redux", "Zustand"] },
  { cat: "Styling & Design", items: ["CSS", "SASS", "Tailwind", "JSS", "Styled Components", "Framer Motion"] },
  { cat: "Testing & QA", items: ["Jest", "Storybook", "RTL"] },
  { cat: "DevOps & Build", items: ["Git", "Docker", "Webpack", "CI/CD", "Cloudflare"] },
  { cat: "AI-Enhanced Dev", items: ["Claude Code", "Cursor", "Claude", "Copilot", "AI Agents", "Prompt Engineering"] },
  { cat: "Game Development", items: ["Unity", "C#", "Blender", "Pixel Art"] },
];

export const RESUME = {
  name: "Sevak Avetisyan",
  title:
    "Senior Frontend Engineer | React · TypeScript · Next.js | Full-Stack with Node.js & NestJS | Micro-frontends & Design Systems",
  email: "sevavetisyan97@gmail.com",
  phone: "+374 41 080497",
  location: "Yerevan, Armenia",
  linkedin: "https://www.linkedin.com/in/sevak-avetisyan-arm/",
  github: "https://github.com/Sew-a",
  portfolio: "/",
  summary:
    "Senior Frontend Engineer with 5+ years building React and TypeScript products, most of them at Picsart, an AI-powered creative platform with 150M+ users. Currently a Senior Front-End Developer at Wirestock, an AI data company, implementing frontend and backend features in existing full-stack applications for AI training data projects. I focus on frontend architecture, micro-frontends (Module Federation), reusable component libraries, web performance and testing, and I like owning a feature from idea to production. Since April 2026 I have built independent projects with Node.js, NestJS, PostgreSQL, Prisma, Socket.io, Electron and Three.js: a Miro-like whiteboard micro-frontend, a real-time group chat (React client and NestJS backend) and Rusty, an Electron desktop companion for Claude Code.",
  skillGroups: [
    {
      category: "Frontend Development",
      items: ["React", "TypeScript", "JavaScript", "Next.js", "HTML5", "CSS3/Sass", "Tailwind", "JSS", "Konva"],
    },
    {
      category: "State Management & Data",
      items: ["Redux", "Zustand", "TanStack Query", "GraphQL"],
    },
    {
      category: "Architecture",
      items: ["Micro-frontends", "Module Federation", "Frontend Architecture", "Component Architecture", "Reusable Components"],
    },
    {
      category: "Backend & Build",
      items: ["Node.js", "Express", "NestJS", "Socket.io/WebSockets", "MongoDB", "PostgreSQL/Prisma", "Webpack", "Vite", "Docker"],
    },
    {
      category: "Testing, Monitoring & Design Systems",
      items: ["Jest", "React Testing Library", "Storybook", "Datadog"],
    },
    {
      category: "AI-assisted Development",
      items: ["Claude Code", "Cursor", "Claude"],
    },
  ],
  education: {
    degree: "Bachelors, Information Technologies",
    school: "Armenian National University of Architecture and Construction",
    year: "2016 – 2020",
  },
  languages: [
    { name: "Armenian", level: "Native or Bilingual" },
    { name: "Russian", level: "Full Professional" },
    { name: "English", level: "Full Professional" },
  ],
};
