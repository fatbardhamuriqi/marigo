/**
 * EXPLORATION E3 — Albanian letters. Lab only; shared by server and client parts.
 *
 * Albanian writes nine of its 36 letters with two characters (dh, gj, ll, nj, rr,
 * sh, th, xh, zh). Splitting text into letters is greedy: a matching pair is read
 * as one letter. That is right for almost all words; a pair that only meets across
 * a word boundary inside a compound would be miscounted (to check with real data).
 */

/** The 36 letters in alphabetical order (capital forms). */
export const ALPHABET = ["A", "B", "C", "Ç", "D", "Dh", "E", "Ë", "F", "G", "Gj", "H", "I", "J", "K", "L", "Ll", "M", "N", "Nj", "O", "P", "Q", "R", "Rr", "S", "Sh", "T", "Th", "U", "V", "X", "Xh", "Y", "Z", "Zh"];

export const DIGRAPHS = ALPHABET.filter((l) => l.length === 2);

const LETTER = /dh|gj|ll|nj|rr|sh|th|xh|zh|./giu;

export type Token = { text: string; kind: "digraph" | "mark" | "plain" };

/** Splits text into Albanian letters (and everything else, one character at a time). */
export function segment(text: string): Token[] {
  return (text.match(LETTER) ?? []).map((t) => ({
    text: t,
    kind: t.length === 2 ? "digraph" : /[ëËçÇ]/.test(t) ? "mark" : "plain",
  }));
}

/** Counts letters the Albanian way: a digraph is one letter. */
export function countLetters(text: string) {
  const letters = segment(text).filter((t) => /\p{L}/u.test(t.text));
  return { characters: letters.reduce((n, t) => n + t.text.length, 0), letters: letters.length, digraphs: letters.filter((t) => t.kind === "digraph") };
}

/** The alphabet letter a word files under: "Gjenerali" under Gj, "Shkëlqimi" under Sh. */
export function initial(text: string) {
  const first = segment(text.trim())[0]?.text ?? "";
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

/** Renders Albanian text with ë/ç highlighted and digraphs tied. */
export function Marked({ text, ties = true }: { text: string; ties?: boolean }) {
  return segment(text).map((t, i) =>
    t.kind === "mark" ? (
      <span key={i} className="e3-hl">
        {t.text}
      </span>
    ) : t.kind === "digraph" && ties ? (
      <span key={i} className="e3-dg">
        {t.text}
      </span>
    ) : (
      t.text
    ),
  );
}
