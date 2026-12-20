/**
 * The search core shared by the header search and the 404 (Spec 004, D40).
 * Pure functions, no data: matching ignores case and accents, so "e" finds "ë"
 * and "c" finds "ç", and every word typed must appear somewhere in the entry.
 */

/** Lowercase, without accents: "Kronikë" → "kronike", "Malcís" → "malcis". */
export const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** The words of a query, folded; empty for a blank query. */
export const queryWords = (q: string) => fold(q).split(/\s+/).filter(Boolean);

/** True when every word appears in the (already folded) haystack. */
export const matchesAll = (words: string[], folded: string) => words.length > 0 && words.every((w) => folded.includes(w));
