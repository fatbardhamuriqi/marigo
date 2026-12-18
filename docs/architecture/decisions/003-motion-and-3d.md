# ADR 003: Motion and 3D with native platform features

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Project owner (D15 in Spec 002, 2026-12-18)
- **Scope:** How Marigo implements animation, scroll effects, 3D book presentation and page transitions during the prototype phase. It does not cover the visual design itself; that is the design system and [Spec 002](../../specs/002-homepage-v2.md).
- **Relates to:**
  - [ADR 001](001-tech-stack.md): dependencies are deferred until justified. This ADR records that none is needed for motion.
  - [Immersive direction](../../design/explorations/immersive-direction.md), the evidence base for this decision.
  - [References](../../design/explorations/references.md), the sources for sizes and browser support.

## Context

- **Confirmed:** the owner approved an immersive direction (X1) built on physical 3D books, a horizontal shelf, scroll-linked editorial reveals and, later, a shelf → book page transition. Its motion system is approved too (X2).
- **Confirmed:** the brief asks for the smallest coherent toolset, native features where they suffice, narrow client boundaries, no scroll hijacking, reduced-motion support and good Core Web Vitals.
- **Confirmed:** the installed stack already provides:
  - React 19.3's `<ViewTransition>` and `addTransitionType`;
  - Next.js 16 `<Link transitionTypes>`, which works with the App Router without configuration (see `node_modules/next/dist/docs/app/guides/view-transitions.md`).
- **Confirmed (MDN browser-compat-data, December 2026):**

  | Feature | Chrome | Safari | Firefox | Status |
  |---------|--------|--------|---------|--------|
  | CSS scroll-driven animations (`animation-timeline: view()` / `scroll()`) | 115 | 26 | 159 | Baseline since October 2026 |
  | Same-document view transitions, with `view-transition-class` and transition types | 125 | 18.2 | 144 (types from 147) | |

- **Confirmed (prototype lab, production build):** CSS 3D, scroll-driven CSS and React View Transitions delivered every prototype interaction:
  - client JS +6 KB over the approved homepage;
  - at 390px with a 4× CPU throttle: LCP 1.60s, CLS 0, INP 32ms.

## Decision

1. **3D books use CSS 3D transforms** (`transform-style: preserve-3d`), generated from catalogue data: cover, optional spine, proportions. No WebGL, no 3D model files.
2. **Scroll-linked effects use CSS scroll-driven animations**, behind `@supports (animation-timeline: view())`. Without support, content renders in its final, static state.
3. **Page and shared-element transitions use React `<ViewTransition>`** with Next.js `transitionTypes`, with no animation library. This applies from Spec 003.
4. **Interactive motion is written as small client islands** that set CSS custom properties: pointer tilt, the shelf, the index fan and the navigation. They never set React state per animation frame.
5. **No animation, smooth-scroll or 3D library is added.** This covers Motion, GSAP, Lenis, three.js, React Three Fiber and drei.
6. **Animate transform and opacity only.** Layout properties are never animated.

## Rationale

- **Quality:** the prototypes met the creative bar for the approved direction with native features alone.
- **Cost:** zero bytes for the techniques; the islands total about 6 KB.
- **Fit with the architecture:** server-first rendering is preserved, and motion lives in CSS with only small client islands.
- **Accessibility:** reduced motion is handled in one place (CSS media queries), and native scrolling stays intact.
- **Durability:** platform features don't need upgrades or licences, and they degrade to static content.

## Alternatives considered

Sizes are min + gzip ([references](../../design/explorations/references.md), Part 3).

| Option | Size | Why not now |
|--------|------|-------------|
| Motion (`motion/react`) | ~5 KB (`m` + LazyMotion) to ~33 KB | Springs and gestures are not needed for the specified interactions; CSS easing with a slight overshoot (`--ease-book`) covers the physical feel |
| GSAP + ScrollTrigger | ~46 KB | Native scroll timelines cover our reveals. Free licence since 2025, so licensing was not the reason |
| Lenis | ~6 KB | Smooth-scroll emulation conflicts with "no scroll hijacking" and native scroll behaviour |
| three.js + React Three Fiber (+ drei) | ~186 KB + ~58 KB + assets | A heavy client bundle for an effect CSS 3D already achieves; adds asset pipelines and WebGL fallbacks |

## Consequences

- **Positive:**
  - no dependency, licensing or upgrade burden;
  - static rendering preserved;
  - performance budgets met with headroom.
- **Negative:**
  - **Browsers without support (older Safari and Firefox):** visitors get static scroll effects and instant page changes. This is accepted as progressive enhancement.
  - **CSS 3D has limits:** no true page bending and no physically based lighting. A book you open and read (page turning) is the most likely trigger to revisit WebGL.
  - **Hand-written 3D CSS needs care:** the lab found an inherited letter-spacing defect and a writing-mode container-unit defect, both now covered by Spec 002 acceptance criteria.
- **Revisit this ADR if:**
  - a specified interaction needs spring physics or gesture inertia;
  - a reading or page-turn experience is specified;
  - measured performance of the native approach fails the Spec 002 budget.

  Any of these needs a new ADR that supersedes or extends this one.

## Changelog

- 2026-12-18: Proposed alongside Spec 002.
- 2026-12-18: Accepted by the owner (Spec 002, D15).
