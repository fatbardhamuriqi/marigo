import { catalog, eraLabel, formLabel, langLabel, originalLanguage, originLabel, type CatalogBook } from "@/content/catalog";
import { curationIds, curationsIn, curationWords, type Curation } from "@/content/curations";
import type { Locale } from "@/i18n/config";
import { fold, matchesAll, queryWords } from "./core";
import { compareSq, fileUnder } from "./letters";

/*
 * The header search's index (Spec 004, D37): titles, authors, forms, literary
 * context and curation names. Built once, in the lazily loaded search chunk, so
 * the catalogue never travels with every page. Labels are indexed in every
 * language, whichever the page is in: "poetry" and "poezi" both match (Spec 006).
 */
const every = (l: Record<Locale, string>) => Object.values(l);
const books = catalog.map((book) => ({
  book,
  title: fold(book.title),
  author: fold(book.author),
  all: fold(
    [
      book.title,
      book.author,
      ...every(formLabel[book.form]),
      ...every(originLabel[book.origin]),
      ...every(eraLabel[book.era]),
      ...every(langLabel[book.titleLang]),
      ...(book.writtenIn ? every(langLabel[originalLanguage(book)]) : []),
      ...curationIds.filter((id) => curationsIn("en").find((c) => c.id === id)?.slugs.includes(book.slug)).flatMap(curationWords),
    ].join(" "),
  ),
}));
const shelves = curationIds.map((id) => ({ id, all: fold(curationWords(id).join(" ")) }));

export type SearchResults = { words: string[]; books: CatalogBook[]; shelves: Curation[] };

/** Books whose title matches come first, then author matches, then the rest, each in catalogue order. Shelves come in the page's language. */
export function search(query: string, lang: Locale): SearchResults {
  const words = queryWords(query);
  const rank = (e: (typeof books)[number]) => (matchesAll(words, e.title) ? 0 : matchesAll(words, e.author) ? 1 : 2);
  const matched = new Set(shelves.filter((s) => matchesAll(words, s.all)).map((s) => s.id));
  return {
    words,
    books: books
      .filter((e) => matchesAll(words, e.all))
      .map((e, i) => ({ e, i, r: rank(e) }))
      .sort((a, b) => a.r - b.r || a.i - b.i)
      .map(({ e }) => e.book),
    shelves: curationsIn(lang).filter((c) => matched.has(c.id)),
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
