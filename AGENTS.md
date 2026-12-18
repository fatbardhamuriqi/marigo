<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Marigo — engineering guide

Marigo is an independent online Albanian bookstore based in New York City. The project is in its **discovery and experimentation phase**. The current goal is a working prototype, not a production commerce platform.

This file holds shared guidance for every contributor, human or AI. It points to the details and does not repeat them. Tool-specific files (for example `CLAUDE.md`) reference this file instead of copying it.

## Where to look

| Need                                            | Source |
| ----------------------------------------------- | ------ |
| Document types, authority and lifecycle         | [`docs/README.md`](docs/README.md) |
| Product context and scope                       | [`docs/product/vision.md`](docs/product/vision.md) |
| What to build                                   | Approved specs in [`docs/specs/`](docs/specs/) |
| Architectural decisions                         | [`docs/architecture/decisions/`](docs/architecture/decisions/) |
| Versions, scripts and settings                  | `package.json`, `.nvmrc`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` |
| Next.js APIs for the installed version          | `node_modules/next/dist/docs/` (see the managed block above) |

## Engineering principles

1. **Prefer simplicity over premature abstraction.** Build what the current spec needs.
2. **Follow spec-driven development.** Meaningful features and behaviour changes start from an approved spec.
3. **Do not silently change approved requirements.** If an approved spec or accepted ADR is wrong or incomplete, stop and propose an amendment. Do not code around it.
4. **Distinguish confirmed facts, assumptions and proposals.** Label them in docs and reports.
5. **Do not introduce dependencies without justification.** Every new package needs approval first.
6. **Maintain a working application at every milestone.** Lint, typecheck and build stay green.
7. **Keep documentation aligned with implementation.** Update affected docs in the same change.

When a change needs a spec or an ADR, and when it doesn't, is defined in [`docs/README.md`](docs/README.md).

## Commands

The runtime is Node.js 24.x (`.nvmrc`). The package manager is npm only.

| Task             | Command             |
| ---------------- | ------------------- |
| Install          | `npm ci`            |
| Dev server       | `npm run dev`       |
| Lint             | `npm run lint`      |
| Typecheck        | `npm run typecheck` |
| Production build | `npm run build`     |

No test framework is configured yet. It is deferred until the app has testable behaviour.

## Definition of done

- [ ] `npm run lint`, `npm run typecheck` and `npm run build` pass
- [ ] UI changes are checked in `npm run dev` at mobile and desktop widths
- [ ] The change meets its spec's acceptance criteria, if a spec applies
- [ ] Affected docs are updated

When you report, give the commands you ran, their results and the Node.js version you used. If a check failed or you skipped one, say so.

## Guardrails

- **Deferred until an accepted ADR covers them:** new dependencies, databases, authentication, payments and commerce integrations, internationalization libraries, hosting and CI.
- **Secrets.** Never commit secrets. Only `.env.example` may be tracked.
- **Git and environment.** Do not commit, push or change global Git, SSH, shell or system runtime configuration unless the project owner asks you to.
- **Managed blocks.** `next dev` maintains the content between the `<!-- BEGIN:nextjs-… -->` / `<!-- END:nextjs-… -->` markers. Do not edit it.

## Responsibilities

- **Project owner:** approves specs, ADRs, dependencies and scope changes. Owns commits, merges and deployments.
- **Agents and contributors:** read the relevant spec, ADRs and Next.js docs first. Propose a plan before multi-file or architectural changes. Keep changes scoped, and raise unrelated issues instead of fixing them silently. Verify, and report honestly.
