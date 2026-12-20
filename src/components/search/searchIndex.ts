import { catalog, curations, originLabel, type CatalogBook, type Curation } from "@/content/catalog";
import { fold, matchesAll, queryWords } from "./core";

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
