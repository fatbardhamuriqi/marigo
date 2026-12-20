/**
 * The Albanian alphabet for browse by letter (Spec 005). Pure functions, no data.
 *
 * Albanian writes nine of its 36 letters with two characters (dh, gj, ll, nj, rr,
 * sh, th, xh, zh). Text is read greedily: a matching pair is one letter. That is
 * right for almost every word; a pair that only meets inside a compound would be
 * misread. Also used by the lab (E3).
 */

/** The 36 letters in alphabetical order (capital forms). */
export const ALPHABET = ["A", "B", "C", "Ç", "D", "Dh", "E", "Ë", "F", "G", "Gj", "H", "I", "J", "K", "L", "Ll", "M", "N", "Nj", "O", "P", "Q", "R", "Rr", "S", "Sh", "T", "Th", "U", "V", "X", "Xh", "Y", "Z", "Zh"];

/** One Albanian letter (digraphs first), or any other single character. */
export const LETTER = /dh|gj|ll|nj|rr|sh|th|xh|zh|./giu;

const rank = new Map(ALPHABET.map((l, i) => [l.toLowerCase(), i]));
const bare = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "");

/**
 * The alphabet letter a piece of text files under, or "" when it starts with no
 * letter of the alphabet. Albanian text is read with its digraphs ("Gjenerali"
 * under Gj, "Shkëlqimi" under Sh); other languages by their first character
 * ("A Short Border Handbook" under A). A letter outside the alphabet files
 * under its bare form ("Í" under I).
 */
export function fileUnder(text: string, lang: string) {
  const t = text.trim().toLowerCase();
  const first = lang === "sq" ? (t.match(LETTER)?.[0] ?? "") : [...t][0] ?? "";
  const letter = rank.has(first) ? first : rank.has(bare(first)) ? bare(first) : "";
  return letter && ALPHABET[rank.get(letter)!];
}

/** Sort keys in Albanian order: each letter's place in the alphabet; spaces sort first. */
function key(text: string) {
  return (text.toLowerCase().match(LETTER) ?? []).map((ch) => rank.get(ch) ?? rank.get(bare(ch)) ?? (/\s/.test(ch) ? -1 : 100 + ch.codePointAt(0)!));
}

/**
 * Compares two strings in Albanian alphabetical order (Gj after G, Ë after E).
 * Our own order rather than `Intl.Collator("sq")`, so the result does not depend
 * on the browser's collation data.
 */
export function compareSq(a: string, b: string) {
  const x = key(a);
  const y = key(b);
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i];
  return x.length - y.length;
}
