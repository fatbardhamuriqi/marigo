import { catalog, curations, originLabel, type CatalogBook, type Curation } from "@/content/catalog";
import { fold, matchesAll, queryWords } from "./core";
import { compareSq, fileUnder } from "./letters";

/*
 * The header search's index (Spec 004, D37): titles, authors, forms, literary
 * context and curation names. Built once, in the lazily loaded search chunk, so
 * the catalogue never travels with every page.
 */
const books = catalog.map((book) => ({
  book,
  title: fold(book.title),
  author: fold(book.author),
  all: fold([book.title, book.author, book.form, originLabel[book.origin], ...curations.filter((c) => c.slugs.includes(book.slug)).map((c) => `${c.label} ${c.short}`)].join(" ")),
}));
const shelves = curations.map((curation) => ({ curation, all: fold(`${curation.label} ${curation.short}`) }));

export type SearchResults = { words: string[]; books: CatalogBook[]; shelves: Curation[] };

/** Books whose title matches come first, then author matches, then the rest, each in catalogue order. */
export function search(query: string): SearchResults {
  const words = queryWords(query);
  const rank = (e: (typeof books)[number]) => (matchesAll(words, e.title) ? 0 : matchesAll(words, e.author) ? 1 : 2);
  return {
    words,
    books: books
      .filter((e) => matchesAll(words, e.all))
      .map((e, i) => ({ e, i, r: rank(e) }))
      .sort((a, b) => a.r - b.r || a.i - b.i)
      .map(({ e }) => e.book),
    shelves: shelves.filter((s) => matchesAll(words, s.all)).map((s) => s.curation),
  };
}

/*
 * Browse by letter (Spec 005): every title under its first letter, and every
 * author under the first letter of their surname, filed and sorted the Albanian
 * way. Authors list their books; there are no author pages (D44).
 */
export type AuthorEntry = { name: string; /** "Kadare, Ismail"; a single name as written. */ filed: string; books: CatalogBook[] };
export type Browse = { titles: Map<string, CatalogBook[]>; authors: Map<string, AuthorEntry[]> };

function group<T>(items: T[], letterOf: (t: T) => string) {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const l = letterOf(item);
    if (l) map.set(l, [...(map.get(l) ?? []), item]);
  }
  return map;
}

const byTitle = (a: CatalogBook, b: CatalogBook) => compareSq(a.title, b.title);
const authorEntries = [...group(catalog, (b) => b.author)].map(([name, books]): AuthorEntry => {
  // The surname is the last word of the name as the catalogue gives it (pending O-1).
  const parts = name.trim().split(/\s+/);
  const surname = parts.at(-1)!;
  return { name, filed: parts.length > 1 ? `${surname}, ${parts.slice(0, -1).join(" ")}` : name, books: books.sort(byTitle) };
});

export const browse: Browse = {
  titles: group([...catalog].sort(byTitle), (b) => fileUnder(b.title, b.titleLang)),
  // Author names are Albanian, so they are read with Albanian digraphs.
  authors: group(authorEntries.sort((a, b) => compareSq(a.filed, b.filed)), (a) => fileUnder(a.filed, "sq")),
};
