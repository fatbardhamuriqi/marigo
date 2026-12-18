# Marigo

Marigo is an independent online Albanian bookstore based in New York City.

**Status:** discovery and experimentation. This repository holds an early website prototype. It has no commerce, accounts or real catalog yet.

## Prerequisites

- **Node.js 24.x.** The version is declared in [`.nvmrc`](.nvmrc) and in `engines` in `package.json`.
- **npm**, which ships with Node.js. Use only npm: the lockfile is `package-lock.json`.

## Getting started

```bash
npm ci        # install exact dependencies from the lockfile
npm run dev   # start the dev server at http://localhost:3000
```

## Scripts

| Command             | Purpose                                   |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the development server              |
| `npm run lint`      | Lint with ESLint                          |
| `npm run typecheck` | Generate route types and run `tsc`        |
| `npm run build`     | Create a production build                 |
| `npm run start`     | Serve the production build                |

Before you consider a change done, `lint`, `typecheck` and `build` must all pass.

## Project structure

```text
src/app/                      Next.js App Router: routes, layout, design tokens (globals.css), icon
src/components/               Shared UI (header, footer, layout primitives); books/ and home/ sections
src/content/                  Typed prototype copy and sample data
public/                       Static assets (created when real images are added)
docs/                         Product, specs, architecture and design docs (start at docs/README.md)
AGENTS.md                     Engineering guidance for contributors and AI agents
CLAUDE.md                     Claude Code entry point (references AGENTS.md)
```

## Documentation

- [`docs/README.md`](docs/README.md): document types and how they are maintained
- [`docs/product/vision.md`](docs/product/vision.md): product vision
- [`docs/architecture/decisions/`](docs/architecture/decisions/): architecture decision records
- [`AGENTS.md`](AGENTS.md): engineering principles, workflow and definition of done

## Tech stack

Next.js (App Router), React, TypeScript and Tailwind CSS. This stack is accepted for the prototype phase only. See [ADR 001](docs/architecture/decisions/001-tech-stack.md).
