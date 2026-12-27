# Sevak Avetisyan — Portfolio

Personal portfolio of **Sevak Avetisyan, Senior Frontend Engineer** (5+ years, now at Wirestock, previously Picsart, a 150M+ user creative platform).

Besides presenting experience and projects, the site is itself a working showcase. It's a **Module Federation host** that loads a whiteboard micro-frontend at runtime, and it ships the **React client of a real-time group chat** backed by a NestJS + Socket.io API.

> The folder and package are still named `my-nextjs-app` / `next-gig` for historical reasons. The app is a **Vite + React SPA**, not Next.js.

---

## What's in the portfolio

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Hero with the name, a rotating title (words rise in from a blur; fade only with reduced motion), an availability line and Experience / Download CV / Demos buttons (the CV is `public/Sevak_Avetisyan_Senior_Frontend_Developer_CV.pdf`), a short career story (same text as the LinkedIn About), featured work grid, two short recommendation quotes, experience timeline, approach, and the "Technologies I work with" grid. The fixed rail of contact icons on the right opens a panel with email, LinkedIn and GitHub on hover (hidden on phones, where the footer has the same links) |
| `/work` | Work | Case-study cards, expertise cards (Full-stack, Game Dev, AI), testimonials |
| `/work/micro-canvas` | Case study | Micro Canvas: Miro-like whiteboard shipped as a Module Federation remote |
| `/work/chat-app` | Case study | Real-time Group Chat: React client + NestJS / Socket.io / PostgreSQL backend |
| `/work/ai-agents` | Case study | AI Agents & Prompt Engineering Hub (Next.js 16 on Cloudflare Workers) |
| `/work/the-trip` | Case study | The Trip: solo-built top-down neon action game (TypeScript + Canvas 2D, Blender art), demo of an upcoming Unity / C# indie game |
| `/work/google-picker` | Case study | Google Picker micro-frontend (internal Picsart work, no demo or repo): summary, result tiles, an architecture diagram (hosts → Module Federation remote → Google OAuth / Drive APIs), design decisions and a colleague's quote. Content in `src/pages/work/google-picker/constants.ts` |
| `/work/rusty-companion` | Case study | Rusty Companion: free, open-source desktop robot for Claude Code. Custom page with a live 3D Rusty you can make act out every mood, an event → reaction table, mood sheets and copyable install steps |
| `/demos` | Demos | Compact grid of three demo cards (The Trip, Group Chat, Canvas miniapp). Game and chat link to their pages; the canvas card opens the live **Canvas miniapp** (loaded at runtime) in place |
| `/chat` | Chat lobby | Sign in, list your groups, create a group or join one with an invite code |
| `/chat/:groupId` | Chat room | Sidebar with all your groups, live messages, history, copyable invite code |
| `/game` | Game | **The Trip**: a top-down neon action game in Canvas 2D (house party → corridors and a boss → a dark maze → home). Keyboard and mouse only; small screens get a notice instead |
| `/resume` | Résumé | Résumé generated from the same data as the home timeline |
| `/playground` | Playground | Product search UI (TanStack Query, debounced filtering). Not linked in the nav |

Old `/projects` and `/projects/:slug` URLs redirect to `/work`.

### Chat features
- **Accounts.** Sign up or sign in from a popup. At sign-up you can upload a profile picture from your device (PNG, JPG, WebP, GIF, AVIF, max 10 MB).
- **Account menu.** **Settings** opens a popup to change or remove your profile picture and change your username. **Sign out** ends the session.
- **Groups.** Create a group to get an 8-character invite code, or join with one.
- **Chat room.** Left sidebar with every group you're in. Live messages over Socket.io, "load older" cursor pagination, own messages on the right.
- **Session handling.** The token is persisted in `localStorage`. An expired token (401) signs you out automatically.

### Game features
- **Five acts, one story.** Chores against a draining "friends satisfaction" bar (the world starts grey and gets colourful as you get high), a corridor walk with a choice between a fight corridor and a dark, quiet one, a three-phase boss (kick shockwave, steam cone, then faster everything), a loneliness scene where the crew drifts away and leaves you on the couch, a dark, buzzing office maze generated per run (footprints show where you've walked, a light leaks from the exit, six shadows wait on the route), a finale, and a last quiet act back home. The ending is implied, not shown, and the end screen links to findahelpline.com.
- **Conversations.** Branching dialogue with the crew (many lines touch on loneliness), plus small talk with whoever sits nearest when you press E on the couch.
- **Combat.** A quick knife stab; shadows die in one hit, brutes take two. Dash with i-frames, hit-stop and screen shake, combo scoring and a graded result screen after the fight acts.
- **Checkpoints.** Dying restarts the current act (or the boss); the reached act is saved in `localStorage` so the start screen offers "Continue".
- **Art.** Low-poly models in Blender, rendered top-down into a pixel sprite atlas (`public/smoke-sim/`). Source `.blend` and the render script live in `assets-src/smoke-sim/`. If the atlas is missing the game falls back to coloured shapes.
- **Audio.** Everything is synthesized with the Web Audio API (synthwave loop, drones, SFX); no audio files.

### Rusty (the animated character)
- **Who.** Rusty, the robot from the [rusty-companion](https://github.com/Sew-a/rusty-companion) project, stands in the bottom-left corner. It is the real model from the desktop app (`public/rusty/robot.glb`), rendered live with React Three Fiber, with its Blender clips, coded poses and a canvas face that blinks and follows the mouse. The model, poses and face are ported in `src/lib/rusty/`; the shared component is `src/components/Rusty/`.
- **Controls.** Scroll or hold A / D (or the arrow keys) and he walks; left click and he waves, hops or cheers; right click and he dances; Esc makes him sad until the next click. Left alone, he now and then sips coffee, yawns, thinks or points.
- **Where.** Hidden on `/demos`, `/chat` and `/game` so he doesn't cover the apps, and on `/work/rusty-companion`, which has its own big interactive Rusty.

---

## Tech stack

| Area | Tools |
| --- | --- |
| App | React 18, TypeScript (strict), Vite 8, React Router 7 |
| State & data | Zustand, TanStack Query, Zod, Socket.io client |
| Micro-frontends | `@module-federation/vite` (build), `@module-federation/runtime` (runtime loading) |
| Styling | SCSS with design tokens and mixins, BEM class names, light and dark themes |
| Motion & 3D | Framer Motion, Three.js / React Three Fiber |
| Icons | lucide-react, react-icons |
| Images | Cloudinary (URL-based resizing via `src/lib/cloudinaryLoader.ts`) |
| Quality | ESLint 9 (flat config), `tsc --noEmit`, GitHub Actions CI |

Related repositories:
- **Chat backend:** [Sew-a/Chat-app](https://github.com/Sew-a/Chat-app). NestJS 12, Prisma + PostgreSQL, Socket.io, Passport JWT, a private Railway Bucket for images, deployed on Railway.
- **Canvas remote:** [Sew-a/micro-canvas-app](https://github.com/Sew-a/micro-canvas-app). React, Konva, Zustand, exposes `./DemosApp` from `remoteEntry.js`.

---

## Getting started

Requirements: Node.js 22 (same as CI) and npm. `.npmrc` sets `legacy-peer-deps=true`.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on port 3000 |
| `npm run build` | Type-check, then production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm test` | Vitest behavior tests |
| `npm run coverage` | Tests with a coverage report in `coverage/` |

Tests sit next to the code they cover (`Name.test.tsx`), with shared helpers in `src/test/`. The chat backend is mocked with MSW and the socket is faked, so tests never reach the real server. On Windows, run them from a path with an uppercase drive letter (`C:\...`).

### Environment variables

Copy `.env.example` to `.env.local`. The app reads two variables:

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_CHAT_API_URL` | `https://chat-app-production-79fb.up.railway.app` | Chat backend origin. REST is at `<url>/api`, Socket.io at `<url>/chat` |
| `VITE_REMOTE_DEMOS_URL` | `http://localhost:3001/remoteEntry.js` | Where the canvas remote's `remoteEntry.js` is served |

To see the canvas on `/demos` locally, run the micro-canvas-app repo too (`npm run dev` there serves port 3001). Without it, `/demos` shows a "Failed to load miniapp" message, which is expected.

In development, chat REST calls go through the Vite proxy (`/chat-api` → `<VITE_CHAT_API_URL>/api`) to avoid the backend's CORS allow-list. Production calls the backend directly.

---

## Architecture

```
src/
  main.tsx, App.tsx       Router + QueryClient; every page is lazy-loaded
  routes/mainRoutes.ts    All route paths (paths) and nav entries (routeNames)
  pages/<route>/page.tsx  One folder per route; "_components" = page-private parts
  components/             Shared UI (Header, Footer, LayoutWrapper, Auth, ProjectCard, ...)
  data/                   Site content: portfolioData.ts, footerData.ts, testimonialsData.ts
  lib/api/                Chat API layer: config, zod schemas, REST calls, socket
  lib/game/               Game engine (no React): fixed-step loop, entities, levels, story steps, renderer, synth audio
  hooks/                  useAuth, useAuthSession, useGroups, useChatRoom, useProfileSettings, ...
  store/                  Zustand stores: app (theme), auth (session + popups), chat (groups, messages), game (HUD state)
  styles/                 Tokens (_variables), mixins (_mixins), main.scss (global), sections.scss (shared page sections)
```

Imports always use the `@/src/...` alias; ESLint rejects parent-relative (`../`) imports.

**Content is data-driven.** Hero, experience, résumé, skills, projects and featured work all live in `src/data/portfolioData.ts`. The `EXPERIENCE` array feeds both the home timeline and the résumé, and `PROJECTS` feeds the work cards and the case-study pages. Some copy lives in `components/<Section>/constants.ts`. When updating personal details, keep them consistent with LinkedIn (titles, dates, metrics).

**Layout.** `LayoutWrapper` renders the header, page transitions, the "Follow me" bar, the footer, the animated character, and the auth and settings popups. It also mounts `useThemeSync` and `useAuthSession`.

**Module Federation.** `vite.config.mts` registers the app as host `main_app` with the remote `demos`, sharing React, ReactDOM and React Router as singletons. On `/demos`, `useRemoteComponent` loads `demos/DemosApp` through `@module-federation/runtime` and mounts it in its own React root.

**Chat client.**
- `lib/api/api.ts` wraps every REST call. It validates responses with Zod, attaches the Bearer token, and signs the user out on 401.
- `lib/api/socket.ts` keeps one shared socket per token.
- `useChatRoom` loads history, rejoins the room after reconnects, and merges live `new_message` events into `useChatStore`.
- Avatars upload as `multipart/form-data` to `POST /api/users/me/avatar`. At sign-up the account is created first, then the picture is uploaded with the new token.

**Game.** `src/lib/game/engine.ts` owns the canvas, a 60 Hz fixed-step simulation and the Web Audio synth. React (`src/pages/game/_components/`) mounts it, renders the HUD, dialogue and menus from `useGameStore`, and forwards button clicks back to the engine. The story is a data table (`story/steps.ts`), so adding a chore is one entry; dialogue lives in `story/dialogues.ts` (with a `chain()` helper for multi-line scenes) and scripted scenes in `story/scenes.ts`. The Act 4 maze is generated per run in `levels/maze.ts` (depth-first search plus a few knocked-through dead ends) and built into walls in `levels/labyrinth.ts`. In dev, `window.__smokeSim` exposes the engine and F2 skips the current step.

**SEO.** `index.html` holds default title, description, Open Graph and Twitter tags, including the 1200x630 link-preview card `public/og-image.png`. The header shows Main, Work, Demos and Résumé; the chat and the game are reached from Demos and the footer. Each page renders `<Seo title description />`, which updates the title, description, `og:*` and `twitter:*` tags on navigation.

---

## Design system

- **Tokens** live in `src/styles/_variables.scss`: colors (accent `#00f0ff`), radii, breakpoints (`$tablet` 768px, `$desktop` 1024px) and typography.
- **Theming.** Components use `--theme-*` CSS variables defined on `.main-theme-wrapper`. `.light-theme` overrides them. The theme is also set as `data-theme` on `<html>` so the page scrollbar can follow it.
- **Mixins** live in `src/styles/_mixins.scss`: `content-wrapper`, `section-padding`, `section-label-style`, `section-title-style`, `btn-base` / `btn-primary` / `btn-ghost`, `hover-lift`, `card-hover-glow`, `dot-pattern`, and `themed-scrollbar` (the thin scrollbar used on the page and in the chat panels).

### Typography

| Token | Size | Use |
| --- | --- | --- |
| `$fs-display` | 56px | Home hero headline |
| `$fs-h1` | 44px | Page titles |
| `$fs-h2` | 32px | Section titles |
| `$fs-h3` | 24px | Card titles |
| `$fs-h4` | 20px | Lead text, modal titles |
| `$fs-lead` | 18px | Highlighted descriptions |
| `$fs-body` | 16px | Body text |
| `$fs-sm` | 14px | Secondary text, nav, buttons |
| `$fs-micro` | 12px | Labels, tags, captions |

- **Fonts.** `$font-family-sans` (Inter) for UI and body text, `$font-family-mono` (JetBrains Mono) for code and labels.
- **Weights.** `$fw-regular` 400, `$fw-medium` 500, `$fw-semibold` 600, `$fw-bold` 700. Don't go above 700.
- **No hard-coded values.** Use the tokens rather than raw font sizes or weights in component SCSS.

---

## CI / deployment

`.github/workflows/main.yml` runs on pushes and pull requests to `main`:

1. `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
2. `scripts/check-server.mjs` starts `npm run dev` and then `npm run preview`, and checks that the page and its JavaScript load.
3. `dist/` is uploaded as an artifact.

Railway deploys `main` through its own GitHub connection. Turn on **Wait for CI** in the Railway service settings so a failed check stops the deploy.

Every Monday a scheduled Claude agent (`.claude/agents/weekly-check.md`) runs the same checks, refreshes a few tests and opens a pull request with suggestions.


The chat backend and the canvas remote are deployed separately from their own repositories.

---

## More docs

- [CHAT_INTEGRATION.md](CHAT_INTEGRATION.md): chat integration notes and history.
- [API.md](API.md): chat backend REST and WebSocket reference.
- [CLAUDE.md](CLAUDE.md): guidance for AI coding assistants working in this repo.

---

*Created by [Sevak Avetisyan](https://www.linkedin.com/in/sevak-avetisyan-arm/)*
