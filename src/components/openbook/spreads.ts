/**
 * What each spread of the open book shows, announced as pages turn (Spec 003,
 * D35). Index = leaves turned. Kept apart from OpenBook so the shelf can show
 * the page controls without loading the book's code.
 */
export const SPREADS = [
  "Closed. Front cover",
  "Inside cover and half title",
  "Note and title page",
  "Catalogue details and chapter opening",
  "Text pages (placeholder)",
  "End of the sample",
];

/** Number of leaves (the cover included). */
export const LEAVES = SPREADS.length - 1;
