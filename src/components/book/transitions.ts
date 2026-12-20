/**
 * Directional page transitions (Spec 003, ADR 003). Every page that takes part
 * wraps its content in <ViewTransition {...pageTransition}>: forward navigations
 * slide in from the right, "back" links from the left, and a language switch
 * cross-fades (Spec 006). Untyped transitions and
 * browser history navigations do nothing. The CSS is in globals.css.
 */
const byType = { "nav-forward": "nav-forward", "nav-back": "nav-back", "nav-lang": "nav-lang", default: "none" } as const;

export const pageTransition = { enter: byType, exit: byType, default: "none" } as const;

/** The shared view-transition name of a book, the same on every page (Spec 003). */
export const morphName = (slug: string) => `book-${slug}`;
