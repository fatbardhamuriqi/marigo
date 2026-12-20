# ADR 001: Technology stack for the prototype phase

- **Status:** Accepted
- **Date:** 2026-12-16 (proposed and accepted)
- **Deciders:** Project owner
- **Scope:** The discovery and experimentation phase only. This ADR does **not** set the final production architecture. The commercial MVP needs its own decisions.

## Context

Margo needs a functional website prototype to validate the concept: a branded, responsive site with a curated catalog of sample data, discovery and search, book pages, and exploration of Albanian and English support (see `docs/product/vision.md`). The vision defers commerce infrastructure until the concept has been validated.

A `create-next-app` scaffold already existed, and on 2026-12-16 its lint, typecheck and production build passed (Confirmed, see `docs/architecture/current-state.md`).

## Decision

Keep the existing scaffold as the prototype stack and add nothing to it. The exact versions and settings live in `package.json`, `.nvmrc` and `next.config.ts`.

| Area | Decision | Status |
| ---- | -------- | ------ |
| Framework | Next.js App Router | Accepted |
| UI | React | Accepted |
| Language | TypeScript, strict mode | Accepted |
| Styling | Tailwind CSS (via the Turbopack loader) | Accepted |
| Rendering | Cache Components and Partial Prefetching stay enabled | Accepted |
| Package manager | npm | Accepted |
| Runtime | Node.js 24.x | Accepted |
| Quality gates | `lint`, `typecheck` (`next typegen && tsc --noEmit`), `build` | Accepted |

### Deferred

These are deliberately out of scope for now. Each needs an accepted ADR before any work starts.

| Area | Revisit when |
| ---- | ------------ |
| Test framework | The app gains testable behaviour |
| Hosting and deployment | The prototype is ready to share outside local development |
| Commerce platform, payments | Planning for the commercial MVP starts |
| Databases | A spec needs persistent data beyond the sample catalog |
| Authentication | A spec needs user or operator accounts |
| Internationalization libraries | The language-support decision shows built-in primitives are not enough |
| CI | A Git host is chosen and the project is shared with others |
| Additional dependencies | Each one is justified on its own |

## Rationale

- **It already exists and works.** Keeping it costs nothing and keeps the application working.
- **It fits the prototype.** A catalog, search and book pages are mostly static content, and Server Components with prerendering serve them well without a backend.
- **It keeps later options open (Assumption).** Next.js is a common front end for headless commerce and CMS APIs, so a later platform choice is unlikely to force a rewrite of the presentation layer. Check this when the platform is chosen.
- **The docs match the installed version.** `node_modules/next/dist/docs/` and the managed `AGENTS.md` block lower the risk of agents using outdated APIs.
- **Cache Components and Partial Prefetching:** The installed Next.js docs say both become default in the next major release, so keeping them avoids a migration later.
- **Node.js 24.x** is the current Active LTS line and is supported well beyond the prototype phase. Node 22 reaches end of life in April 2027.

## Consequences

- **Positive:** No new dependencies, and spec work can start immediately. One language covers the whole stack.
- **Negative / risks:**
  - Next.js 16.x changes faster than most frameworks. Contributors must use the bundled docs, not prior knowledge.
  - Cache Components requires the Node.js runtime, which limits hosting options and rules out `runtime` segment exports.
  - Tailwind processing is tied to Turbopack (there is no PostCSS config).
  - `next/font/google` downloads fonts at build time, so builds need network access.
  - A full framework may be more than a mostly static prototype needs. This is accepted because the scaffold already exists.

## Alternatives considered

| Alternative | Why not now |
| ----------- | ----------- |
| Hosted commerce (Shopify, Squarespace, Wix, Big Cartel) with a theme | Commits early to a platform and its fees, which the vision defers. It remains an option for the commercial MVP, either headless or as a replacement. |
| Astro (content-first static site) | A good fit for static content, but it would replace a working scaffold and is weaker for the interactive commerce features likely later. Worth revisiting if the site stays content-heavy. |
| React Router v7 / Remix, SvelteKit, Nuxt | Comparable, with no advantage that justifies replacing the scaffold. |
| Plain static HTML / CSS | Doesn't scale to search, i18n and a growing catalog without rebuilding. |
| Next.js without Cache Components | The older model, which the next major release removes. |

## Open questions

These are not yet decided. Each needs an ADR or spec before the work that depends on it.

1. ~~**Language support:** Albanian, English or both? Route-based or not? Which is the default?~~ Answered by [ADR 004](004-language-support.md) (2026-12-20): both, by address (`/sq`, `/en`), Albanian by default, with built-in primitives and no library.
2. **Prototype catalog data source:** static typed data in the repo, Markdown/MDX, or a CMS?
3. **Search:** client-side filtering over sample data, or a service?
4. **Typography:** a brand typeface with full Albanian character coverage (ë, ç), self-hosted or loaded from Google Fonts?
5. **Formatting:** adopt Prettier? It would be a new dependency.
6. **`@types/node`:** align it with Node 24 (currently `^20`)? This needs a dependency update.
