# Baseline technical assessment: 2026-12-16

- **Type:** Dated baseline assessment. It is descriptive, not normative, and is not kept in sync with the code (see [`docs/README.md`](../README.md)).
- **Basis:** commit `6af1f1d` (the `create-next-app` scaffold) plus the uncommitted engineering-foundation changes of 2026-12-16.
- **Current facts:** for versions, scripts and settings, read `package.json`, `.nvmrc`, `next.config.ts`, `tsconfig.json` and `eslint.config.mjs` directly. This document does not copy them.

## Summary

The application is still the unmodified scaffold page, with no business features, data layer, tests or CI. The engineering foundation is now in place:

- an accepted stack ADR
- agent guidance (`AGENTS.md` and `CLAUDE.md`)
- a documentation entry point (`docs/README.md`)
- a Node 24.x declaration
- a `typecheck` script
- a corrected README

## Verification

Run on 2026-12-16 with **Node.js v22.6.0** (Homebrew) and npm 10.8.2:

| Check | Result |
| ----- | ------ |
| `npm run lint` | Pass |
| `npm run typecheck` | Pass |
| `npm run build` | Pass (2 static routes: `/`, `/_not-found`) |

**Node.js 24 compatibility has not been verified.** The project declares Node 24.x, but this machine has only Node 22.6.0 and no version manager, so npm shows an `EBADENGINE` warning. Rerun the checks under Node 24 once it is available.

## Findings

These are observations, not decisions. Act on them through specs or ADRs as needed.

1. **Template UI.** `src/app/page.tsx`, the metadata ("Create Next App"), `lang="en"` and `public/` assets are still scaffold defaults. Replacing them is visual work and out of scope for the foundation.
2. **Font override.** `globals.css` sets `body { font-family: Arial }`, which overrides Geist wherever the `font-sans` class is not applied.
3. **Build-time network access.** `next/font/google` downloads fonts during the build.
4. **Tailwind is tied to Turbopack.** CSS goes through the `@tailwindcss/turbopack` loader and there is no PostCSS config.
5. **`@types/node` is `^20`** while the runtime target is Node 24. Aligning them is a dependency change and needs approval.
6. **Lockfile root metadata.** `package-lock.json` does not yet record the new `engines` field. npm adds it on the next `npm install`. It has no effect on `npm ci`.
7. **Placeholder docs.** `product/requirements.md`, `design/design-system.md` and `specs/001-homepage.md` are empty, pending the next phase.
8. **No test framework, formatter or CI.** All three are deferred (see ADR 001).
