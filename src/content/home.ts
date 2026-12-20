import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * The homepage's structure: section anchors, which books are featured, the
 * navigation and the journal's layout. The words are in the dictionaries
 * (src/i18n/dictionaries, Spec 006); nothing here is shown as text.
 */

/** Homepage section anchors. Header and footer link to them from any page (Spec 003, RB-2). */
export const sectionIds = {
  featuredBooks: "featured-books",
  shelf: "shelf",
  about: "about",
  collections: "collections",
  authors: "authors",
  journal: "journal",
  newsletter: "newsletter",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];
type NavKey = keyof Dictionary["common"]["nav"];

/** Header navigation, in order. Shop opens the shelf, where browsing happens (Spec 002, D12). */
export const navigation: { key: NavKey; section: SectionId }[] = [
  { key: "shop", section: sectionIds.shelf },
  { key: "authors", section: sectionIds.authors },
  { key: "journal", section: sectionIds.journal },
  { key: "about", section: sectionIds.about },
];

/** Footer navigation groups (Spec 002, RA-6); links reuse the header items. */
export const footerGroups: { key: keyof Dictionary["common"]["footerGroups"]; items: NavKey[] }[] = [
  { key: "explore", items: ["shop", "authors", "journal"] },
  { key: "marigo", items: ["about"] },
];

/** The three owner-supplied featured books (Spec 001, Spec 002 AC2-02), by catalogue slug. */
export const featuredSlugs = ["pallati-i-endrrave", "vargjet-e-lira", "kronike-ne-gur"];

/** The books set into the hero headline (Spec 002, section 2). */
export const heroBooks = { standing: "pallati-i-endrrave", stacked: ["vargjet-e-lira", "kronike-ne-gur"] };

/** The newsletter's stamp art. */
export const stampBook = "vargjet-e-lira";

/**
 * Journal entries: layout and art here, words in the dictionaries under
 * `home.journal.entries[id]`. Editors add an entry in both places.
 */
export type JournalEntry = {
  id: keyof Dictionary["home"]["journal"]["entries"];
  layout: "feature" | "standard" | "note";
  /** Decorative art: the motif and palette of this sample book's generated cover, without its title or author (D14). */
  art?: string;
};

/** v2 ships one real entry; no placeholder entries in production (AC2-07). */
export const journalEntries: JournalEntry[] = [{ id: "reading-as-a-way-of-coming-home", layout: "feature", art: "vallja-e-yjeve" }];

/**
 * The owner-supplied categories and descriptions (Spec 001), kept for the record.
 * NOT shown: the index lists the shelf curations instead, because every row must
 * open a curation with books (owner decision D17, 2026-12-19). Three have no
 * sample books yet. Revisit when the catalogue grows; they would then move into
 * the dictionaries like all other text.
 */
export const suppliedCategories = [
  { id: "fiction", title: "Fiction", description: "Stories that stay with us long after the final page." },
  { id: "poetry", title: "Poetry", description: "Words for the things we cannot always say." },
  { id: "little-readers", title: "Little readers", description: "A world of stories for the next generation." },
  { id: "albanian-voices", title: "Albanian voices", description: "Discover the writers who have shaped our literary identity." },
  { id: "history-culture", title: "History & culture", description: "Explore the stories behind who we are." },
  { id: "translated-literature", title: "Translated literature", description: "The world's stories, in the language we call home." },
];
