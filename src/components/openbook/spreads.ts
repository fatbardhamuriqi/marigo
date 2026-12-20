/**
 * The open book's spreads (Spec 003, D35). Index = leaves turned. What each spread
 * shows is announced from the dictionary (`lookInside.spreads`, Spec 006), one
 * line per spread. Kept apart from OpenBook so the shelf can show the page
 * controls without loading the book's code.
 */

/** Number of spreads, the closed cover included. */
export const SPREAD_COUNT = 6;

/** Number of leaves (the cover included). */
export const LEAVES = SPREAD_COUNT - 1;
