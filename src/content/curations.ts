import type { Locale, Localized } from "@/i18n/config";
import { catalog, where, type CatalogBook } from "./catalog";

/**
 * Curations are data: the shelf renders any list of slugs, of any length.
 * Every category in the index is a curation of the same id (Spec 002, Data).
 *
 * Kept apart from catalog.ts so their words in every language stay on the server:
 * components receive one language's curations as props (Spec 006). Only the
 * lazily loaded search reads every language (`curationWords`).
 */

/** A curation's words, in one language. */
type CurationText = {
  /** Shelf tab label. */
  label: string;
  /** Short label for the category index. */
  short: string;
  /** Framing line shown on the shelf. Proposed copy, approved provisionally (D11, O-2). */
  note: string;
};

/** A curation in one language: what components receive (`curationsIn`). */
export type Curation = CurationText & { id: string; slugs: string[] };

type CurationData = { id: string; text: Localized<CurationText>; slugs: string[] };

/**
 * Curations are data: the shelf renders any list of slugs, of any length.
 * Every category in the index is a curation of the same id (Spec 002, Data).
 */
/*
 * Curation words: English is provisional copy (D11, O-2); Albanian is a placeholder
 * translation by Claude, to be replaced by the content writer (Spec 006, D51, O-7).
 */
const curationData: CurationData[] = [
  {
    id: "classics",
    text: {
      en: { label: "Albanian classics", short: "Classics", note: "The books that shaped a literary language." },
      sq: { label: "Klasikët shqiptarë", short: "Klasikët", note: "Librat që i dhanë formë një gjuhe letrare." },
    },
    slugs: where((b) => b.era === "classic"),
  },
  {
    id: "fiction",
    text: {
      en: { label: "Fiction", short: "Fiction", note: "Novels, from the classics to now." },
      sq: { label: "Prozë", short: "Prozë", note: "Romane, nga klasikët deri sot." },
    },
    slugs: where((b) => b.form === "novel"),
  },
  {
    id: "poetry",
    text: {
      en: { label: "Poetry", short: "Poetry", note: "Words for the things we cannot always say." },
      sq: { label: "Poezi", short: "Poezi", note: "Fjalë për gjërat që nuk mund t'i themi gjithmonë." },
    },
    slugs: where((b) => b.form === "poetry" || b.form === "poem" || b.form === "epic-poem"),
  },
  {
    id: "kosovo",
    text: {
      en: { label: "From Kosovo", short: "Kosovo", note: "Voices from Prishtina and beyond." },
      sq: { label: "Nga Kosova", short: "Kosova", note: "Zëra nga Prishtina e më tej." },
    },
    slugs: where((b) => b.origin === "kosovo"),
  },
  {
    id: "contemporary",
    text: {
      en: { label: "Contemporary", short: "Contemporary", note: "Writing from the last decades." },
      sq: { label: "Bashkëkohore", short: "Bashkëkohore", note: "Shkrime nga dekadat e fundit." },
    },
    slugs: where((b) => b.era === "contemporary"),
  },
  {
    id: "diaspora",
    text: {
      en: { label: "Diaspora voices", short: "Diaspora", note: "Albanian lives, written from elsewhere." },
      sq: { label: "Zëra nga diaspora", short: "Diaspora", note: "Jetë shqiptare, të shkruara diku tjetër." },
    },
    slugs: where((b) => b.origin === "diaspora"),
  },
];

/** The curations in one language, in shelf order. */
export const curationsIn = (lang: Locale): Curation[] => curationData.map(({ id, text, slugs }) => ({ id, slugs, ...text[lang] }));

/** A curation's names in every language, for search (Spec 006: both languages match). */
export const curationWords = (id: string) => {
  const c = curationData.find((d) => d.id === id);
  return c ? Object.values(c.text).flatMap((t) => [t.label, t.short]) : [];
};

/** Curation ids in shelf order. */
export const curationIds = curationData.map((c) => c.id);

/** The curations a book sits in, in shelf order (Spec 003, book page "On the shelf in"). */
export const curationsFor = (slug: string, lang: Locale = "en") => curationsIn(lang).filter((c) => c.slugs.includes(slug));

/**
 * Books to show beside a book on its page (Spec 003): the same author first, then
 * books sharing the most curations with it. Stable order; never the book itself.
 */
export function besideOnShelf(book: CatalogBook, limit = 4) {
  const mine = new Set(curationsFor(book.slug).map((c) => c.id));
  const shared = (b: CatalogBook) => curationsFor(b.slug).filter((c) => mine.has(c.id)).length;
  const others = catalog.filter((b) => b.slug !== book.slug);
  const sameAuthor = others.filter((b) => b.author === book.author);
  const rest = others
    .filter((b) => b.author !== book.author && shared(b) > 0)
    .map((b, i) => ({ b, n: shared(b), i }))
    .sort((x, y) => y.n - x.n || x.i - y.i)
    .map((x) => x.b);
  return [...sameAuthor, ...rest].slice(0, limit);
}
