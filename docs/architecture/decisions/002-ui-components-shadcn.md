# ADR 002: UI component foundation (shadcn/ui)

- **Status:** Proposed
- **Date:** 2026-12-16
- **Deciders:** Project owner (decision pending)
- **Scope:** The prototype phase. This ADR covers the source of accessible interactive UI primitives. It does not cover the visual design system, typography or brand.
- **Relates to:** [ADR 001](001-tech-stack.md), which defers additional dependencies until each one is justified. If accepted, this ADR is that justification for the packages listed below.

## Context

- **Confirmed:** The stack is Next.js App Router, React 19, strict TypeScript and Tailwind CSS 4 (ADR 001). Tailwind runs through the `@tailwindcss/turbopack` loader, and there is no PostCSS config. No component library or utilities are installed.
- **Confirmed:** The vision asks for an experience that feels like "an independent literary bookstore, rather than a generic e-commerce platform". The prototype scope covers a branded responsive site, a curated catalog, discovery and search, book pages, and exploration of Albanian and English support.
- **Assumption:** Most prototype pages (home, catalog, book detail, editorial) are typography and layout, which plain Tailwind handles. A smaller set of interactions needs accessible behaviour that is hard to build well by hand. That set includes:
  - the mobile navigation menu
  - a search or command dialog
  - filter and sort controls
  - a language switcher
  - later, the cart drawer and form controls
- **Constraint:** Each new dependency needs justification, and the application must keep working at every milestone.

### What shadcn/ui is

shadcn/ui is not a packaged component library. A CLI (`npx shadcn`) copies component source into the repository, and the project then owns that code. The components are built on headless accessibility primitives (Radix UI by default) and styled with Tailwind and CSS variables.

Because the code is copied, components are not upgraded through `npm update`. The CLI can re-pull them, and the result has to be merged by hand.

## Proposed decision

Adopt shadcn/ui as the source of accessible interactive primitives, under these rules:

1. **Add components only as needed.** Add a component only when an approved spec needs it. Do not bulk-add the catalog.
2. **Brand first.** Theme tokens (colour, radius, typography) come from `docs/design/design-system.md`. Replace the default shadcn theme. Do not ship it as-is.
3. **Keep the scope narrow.** Use it for interactive primitives (dialog, sheet, dropdown menu, popover, select, tabs, form inputs, and so on). Build editorial and layout components (book cards, hero sections, collection grids) with plain Tailwind, in Marigo's own style.
4. **Treat the code as owned.** Generated files under `src/components/ui/` are project code. They follow the lint, typecheck and accessibility expectations of every other file in the repo.
5. **Wait for the design system.** Run `shadcn init` only after the design system defines the core tokens and a spec needs an interactive component.

### What adoption adds (Assumption: confirm with the CLI at adoption time)

| Addition | Purpose |
| -------- | ------- |
| `components.json` | CLI configuration: aliases, style and paths |
| `src/lib/utils.ts` | The `cn()` helper for merging class names |
| `src/components/ui/*` | Copied component source, added per component |
| `globals.css` changes | Theme CSS variables and Tailwind theme mapping |
| `clsx`, `tailwind-merge` | Used by `cn()` |
| `class-variance-authority` | Component variant definitions |
| `radix-ui` (or per-component `@radix-ui/*`) | Accessible headless primitives |
| `tw-animate-css` | Animation utilities used by overlay components |
| `lucide-react` (optional) | Default icon set. It could be left out or replaced if the design system picks another |

Pin exact versions at adoption time, as ADR 001 does for the other dependencies.

## Rationale

- **Accessibility without building it ourselves.** Focus trapping, keyboard navigation, ARIA roles and screen-reader behaviour for overlays and menus are expensive to get right and easy to get wrong. Radix covers them.
- **Fits the accepted stack.** It is built for React and Tailwind, and current releases target Tailwind 4 and React 19 (Assumption: confirm at adoption).
- **The look is ours.** The components are copied source styled with tokens, not a fixed visual language. That suits a brand that must not look generic, and avoids vendor lock-in.
- **Small runtime cost.** Only the components we add are shipped, and the dependencies are small utilities plus per-component primitives.
- **Well-known conventions.** It is widely used, which helps contributors and AI agents.

## Consequences

- **Positive:**
  - Accessible interactive primitives are ready when specs need them
  - A consistent component API (variants, `cn()`, `asChild`)
  - No lock-in to a packaged library
- **Negative / risks:**
  - **Maintenance burden.** We own the copied code. Upstream fixes have to be pulled and merged by hand.
  - **Risk of a generic look.** The default shadcn aesthetic is very recognisable. Without brand tokens and editorial components, the site could drift toward the "generic e-commerce" feel the vision rejects. Rules 2 and 3 address this.
  - **Five to six new dependencies.** This changes the "no additions" stance of ADR 001.
  - **`globals.css` changes significantly**, and the CLI may overwrite parts of it. Review its output by hand.
  - **Turbopack-only Tailwind setup (Assumption).** The CLI expects a standard Tailwind 4 setup. Its behaviour without a PostCSS config is unverified. It must not add PostCSS or change `next.config.ts` without review.
  - **Client components.** Interactive primitives are client components. Keep them at the leaves so pages stay server-rendered and prerenderable under Cache Components.

## Alternatives considered

| Alternative | Assessment |
| ----------- | ---------- |
| **Plain Tailwind, no component layer** | No dependencies and full control. Accessible menus, dialogs and selects would have to be hand-built and maintained. Fine for the static parts of the prototype, but risky once interactive features arrive. It is also the outcome if this ADR is deferred or rejected. |
| **Radix UI primitives directly (no shadcn)** | The same accessibility base with fewer extras, but we would write all the styling and variant scaffolding that shadcn provides. A reasonable option if we want the smallest possible footprint. |
| **React Aria Components (Adobe)** | Excellent accessibility and internationalization support. Heavier conceptually, has a smaller Tailwind-specific ecosystem, and its conventions are less familiar to the team. |
| **Headless UI (Tailwind Labs)** | Lightweight and Tailwind-native, but it has a narrower set of components than Radix. |
| **Base UI** | A newer headless library. shadcn can reportedly use it as an alternative to Radix (Assumption). Less established. |
| **Packaged component libraries (MUI, Chakra, Mantine)** | A fast start, but each has a strong default visual identity, larger bundles and harder deep theming. A poor fit for a distinctive literary brand. |

## Adoption plan (if accepted)

1. Write `docs/design/design-system.md` with the core tokens: palette, type scale, radius and spacing.
2. Confirm on a throwaway branch:
   - which CLI version and dependencies it uses
   - how it behaves with the Turbopack-only Tailwind setup
   - what it changes in `globals.css`
   - that lint, typecheck and build stay green
3. Run `shadcn init` with the brand tokens, and add only the first component an approved spec needs.
4. Record the confirmed dependency list and versions in this ADR's changelog, and set the status to Accepted.

## Open questions

1. **Timing:** accept now and adopt when the first interactive spec arrives, or defer the whole decision until the design system exists?
2. **Primitive library:** Radix (the default) or Base UI?
3. **Icons:** use `lucide-react`, or choose a set in the design system?
4. **Dark mode:** is it in scope for the prototype? This affects how the theme tokens are structured.
5. **Forms:** pull in shadcn's form pattern (which brings `react-hook-form` and `zod`) only when a spec has non-trivial forms. Treat that as a separate decision.

## Changelog

- 2026-12-16: Drafted (Proposed).
