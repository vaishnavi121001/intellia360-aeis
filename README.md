# Intellia360 AEIS — Website + Multi-Level Learning Catalogue

A single **Next.js 15** application that combines the Intellia360 AEIS marketing
homepage with an **interactive multi-level learning catalogue**. Primary 2 is
the first fully published level, with interactive Maths simulations and five
standalone English apps. Primary 3/4 appear as **Coming soon** and Primary 5
plus Secondary 1-3 as **Planned**, so the breadth of the service is visible
without implying unfinished content is playable.

> **Scope & honesty note.** The catalogue describes the hierarchy of learning
> content the service offers (or plans to offer). It is deliberately
> **independent of the AEIS admission level** a student applies for: a
> Primary 2 learning module is not automatically a Primary 2 AEIS admission
> preparation module. Confirm the right level with official
> [MOE](https://www.moe.gov.sg) and [SEAB](https://www.seab.gov.sg) guidance
> before relying on any content for admission preparation.

## Route structure

The learn section follows a four-level hierarchy per the Intellia360 Platform
PRD & TRD:

| Route | Page |
| --- | --- |
| `/` | Intellia360 AEIS homepage |
| `/learn` | **Level catalogue** — browse all learning levels |
| `/learn/[levelId]` | **Subject catalogue** — subjects for the chosen level |
| `/learn/[levelId]/[subjectId]` | **Module catalogue** — modules for the chosen subject |
| `/learn/[levelId]/[subjectId]/[moduleId]` | **Module overview** with launch button |
| `/learn/[levelId]/[subjectId]/[moduleId]/simulate` | In-app simulation (P2 Maths) |
| `/learn/[levelId]/[subjectId]/[moduleId]/quiz` | In-app quiz (P2 Maths) |

Legacy flat URLs such as `/learn/place-value` or `/learn/grammar` redirect
permanently (HTTP 308) to the new nested paths via `next.config.ts`.

Every catalogue page carries breadcrumbs and an honest status chip
(**Available / In development / Coming soon / Planned**) — one source of truth
in `src/data/catalogue/types.ts`.

## Current content inventory

### Primary 2 — Available
- **Mathematics** (5 modules, in-app simulations + quizzes)
  - Numbers & Place Value, Addition & Subtraction, Multiplication & Division,
    Shapes & Geometry, Patterns & Logic
- **English** (5 modules, standalone Vite apps served under `/modules/{slug}/`)
  1. Reading Comprehension
  2. Grammar
  3. Writing Skills
  4. Listening Skills
  5. Speaking Skills

### Primary 3, Primary 4 — Coming soon
Shell entries visible in the catalogue; no launchable content.

### Primary 5, Secondary 1-3 — Planned
Roadmap-only entries; no content and no launch target.

## Technology

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** for animation (respects `prefers-reduced-motion`)
- **Lucide React** icons
- **@fontsource/plus-jakarta-sans** — brand font, self-hosted

**Frontend-only.** No backend, API, database, login or payments. Learning
content lives in `src/data/`. The five English modules are self-contained
React + Vite apps rebuilt from their source on demand.

## Run locally

Requirements: Node.js 18.18+ (Node 20+ recommended) and npm.

```bash
npm install
npm run dev              # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Building the standalone English modules

Each module in `modules/{slug}/` is a Vite + React workspace. A single command
installs their dependencies, builds them and copies the output into
`public/modules/{slug}/` where Next.js serves them as static files:

```bash
npm run build:modules                 # build all 5
npm run build:modules grammar         # build one
```

The script passes `--base=/modules/{slug}/` to vite so built asset URLs resolve
under the Next.js public subpath — no changes to module source are needed.
Their `node_modules/` and `dist/` folders are gitignored.

## Project structure

```
intellia360-aeis/
├── modules/                            Standalone Vite app sources (untouched)
│   ├── grammar/
│   ├── listening-skills/
│   ├── reading-comprehension/
│   ├── speaking-skills/
│   └── writing-skills/
├── public/
│   ├── modules/                        Pre-built standalone app output
│   ├── videos/                         Homepage introduction video
│   └── images/                         Homepage hero and section images
├── scripts/
│   ├── build-modules.mjs               npm run build:modules
│   └── gen-image-prompts.mjs           npm run gen:image-prompts
├── src/
│   ├── app/
│   │   ├── page.tsx                    Marketing homepage
│   │   └── learn/
│   │       ├── page.tsx                Level catalogue
│   │       └── [levelId]/
│   │           ├── page.tsx            Subject catalogue
│   │           └── [subjectId]/
│   │               ├── page.tsx        Module catalogue
│   │               └── [moduleId]/
│   │                   ├── page.tsx    Module overview
│   │                   ├── simulate/   In-app simulation (P2 maths only)
│   │                   └── quiz/       In-app quiz (P2 maths only)
│   ├── components/
│   │   ├── catalogue/                  AvailabilityBadge, LevelCard, SubjectCard, ModuleCard
│   │   ├── navigation/                 Breadcrumbs
│   │   ├── learn/                      Existing P2 maths simulations, ReadAloud, etc.
│   │   ├── sections/                   Hero, VideoShowcase, Curriculum, FAQ, …
│   │   └── layout/                     Navbar, Footer
│   ├── data/
│   │   ├── catalogue/                  Catalogue registry (types, levels, subjects, modules)
│   │   │   ├── types.ts
│   │   │   ├── levels.ts
│   │   │   ├── subjects.ts
│   │   │   ├── modules/
│   │   │   │   ├── primary-2.maths.ts
│   │   │   │   └── primary-2.english.ts
│   │   │   └── index.ts                aggregator + lookup helpers
│   │   └── learn.ts                    P2 maths quiz questions (still used by quiz page)
│   ├── config/
│   └── hooks/
└── next.config.ts                      Legacy URL redirects
```

## Adding a new module

1. If it's a standalone Vite app, drop the source in `modules/{slug}/` and run
   `npm run build:modules {slug}`.
2. Add a `ModuleRecord` to the appropriate file under
   `src/data/catalogue/modules/` — set `availability: "available"` and point
   `launch.staticPath` at `/modules/{slug}/index.html`.
3. That's it — the catalogue picks it up automatically and routes
   `/learn/{levelId}/{subjectId}/{slug}` + the overview page render from the
   registry.

## Adding a new level

1. Add the level to `src/data/catalogue/levels.ts`.
2. Add module files for its subjects as they become available, or let the
   auto-generated "coming-soon" / "planned" shell modules stand in until then.
