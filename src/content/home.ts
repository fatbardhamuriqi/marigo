/**
 * Homepage copy and prototype sample data (Spec 001).
 *
 * Copy is the owner-supplied PROVISIONAL copy (M002 reconciliation), except the
 * functional notices marked "retained" below. Books are illustrative samples,
 * NOT confirmed inventory. Eyebrows are stored in normal case; CSS uppercases them.
 * This module is homepage-local and is not the catalog data model (ADR 001).
 */

/** Header and footer links: written `/#…` so they work from every page (Spec 003, RB-2). */
export type NavItem = { label: string; href: `/#${string}` };

export type SampleBook = {
  id: string;
  title: string;
  titleLang: "sq" | "en";
  author: string;
  /** Literary form, kept factual and generic. */
  form: string;
};

export type Collection = {
  id: string;
  title: string;
  description: string;
};

/** Homepage section anchors. Header and footer link to them as `/#…` from any page (Spec 003, RB-2). */
export const sectionIds = {
  featuredBooks: "featured-books",
  shelf: "shelf",
  about: "about",
  collections: "collections",
  authors: "authors",
  journal: "journal",
  newsletter: "newsletter",
} as const;

export const navigation: NavItem[] = [
  // Shop opens the shelf, where browsing happens (Spec 002, D12).
  { label: "Shop", href: `/#${sectionIds.shelf}` },
  { label: "Authors", href: `/#${sectionIds.authors}` },
  { label: "Journal", href: `/#${sectionIds.journal}` },
  { label: "About", href: `/#${sectionIds.about}` },
];

export const hero = {
  eyebrow: "Independent Albanian Bookstore · New York",
  heading: "Stories worth bringing home.",
  body: "A carefully curated collection of Albanian literature, stories and voices that bring us closer to our language, our roots and each other.",
  primaryAction: { label: "Explore the collection", href: `#${sectionIds.shelf}` },
  secondaryAction: { label: "Our story", href: `#${sectionIds.about}` },
};

export const books: SampleBook[] = [
  {
    id: "pallati-i-endrrave",
    title: "Pallati i ëndrrave",
    titleLang: "sq",
    author: "Ismail Kadare",
    form: "Novel",
  },
  {
    id: "vargjet-e-lira",
    title: "Vargjet e lira",
    titleLang: "sq",
    author: "Migjeni",
    form: "Poetry",
  },
  {
    id: "kronike-ne-gur",
    title: "Kronikë në gur",
    titleLang: "sq",
    author: "Ismail Kadare",
    form: "Novel",
  },
];

export const featuredBooks = {
  eyebrow: "From our bookshelves",
  heading: "Stories to discover.",
  intro:
    "From timeless classics to unforgettable voices, discover stories that deserve a place on your bookshelf.",
  /** Retained functional notice: books are samples, not inventory. */
  sampleNotice: "Sample titles for our prototype — not yet available to order.",
  /** Proposed copy (Spec 002, D11). */
  browseShelf: { label: "Browse the shelf", href: `#${sectionIds.shelf}` },
};

/**
 * The Marigo Shelf (Spec 002, section 4). Eyebrow, heading, intro, the list toggle
 * and the notice are proposed copy, approved provisionally (D11, O-2). Curation
 * labels and notes live with the curations in src/content/catalog.ts.
 */
export const shelf = {
  eyebrow: "The Marigo Shelf",
  heading: "Browse by spine.",
  intro: "Swipe, drag or use the arrow keys. Choose a spine to take the book down.",
  viewAsList: "View as list",
  /** Sample notice; also labels the generated covers (D14). */
  sampleNotice: "Sample titles with covers generated for our prototype — not yet available to order.",
};

export const about = {
  eyebrow: "The story behind Marigo",
  heading: "Home is sometimes found between the pages.",
  paragraphs: [
    "Marigo began with a simple idea: Albanian stories should never feel far away.",
    "Named after Marigona, Marigo is an independent online bookstore rooted in Albanian culture and imagined in New York City.",
    "We believe that books carry more than words. They carry memories, identities, languages and pieces of the places we call home.",
    "Our ambition is to make those stories easier to discover, share and pass on.",
  ],
};

export const collections = {
  eyebrow: "Find your next story",
  heading: "A shelf for every reader.",
  /** Proposed copy (Spec 002, D11): the index rows open the matching shelf curation. */
  notice: "Categories open the matching shelf.",
  /** Count unit for the index, e.g. "10 titles". */
  unit: { one: "title", other: "titles" },
  /**
   * The owner-supplied categories and descriptions (Spec 001). Retained, but NOT
   * shown in v2: the index lists the shelf curations instead, because every row
   * must open a curation with books (owner decision D17, 2026-12-19). Three of
   * these have no sample books yet (Little readers, History & culture, Translated
   * literature). Revisit when the catalogue grows.
   */
  supplied: [
    { id: "fiction", title: "Fiction", description: "Stories that stay with us long after the final page." },
    { id: "poetry", title: "Poetry", description: "Words for the things we cannot always say." },
    { id: "little-readers", title: "Little readers", description: "A world of stories for the next generation." },
    {
      id: "albanian-voices",
      title: "Albanian voices",
      description: "Discover the writers who have shaped our literary identity.",
    },
    { id: "history-culture", title: "History & culture", description: "Explore the stories behind who we are." },
    {
      id: "translated-literature",
      title: "Translated literature",
      description: "The world's stories, in the language we call home.",
    },
  ] satisfies Collection[],
};

export const authors = {
  eyebrow: "The voices behind the stories",
  heading: "Meet the voices on our shelves.",
  intro: "Discover the writers behind our featured books, beginning with Ismail Kadare and Migjeni.",
  /** Retained functional label: no biographies are shown until verified content exists. */
  profileNotice: "Author profiles are coming soon.",
  /** Count unit; the index itself is generated from the sample catalogue (RA-5). */
  unit: { one: "book", other: "books" },
};

/** A journal entry. Layout is chosen by data, so editors can add entries without frontend work. */
export type JournalEntry = {
  id: string;
  /** Retained functional label, e.g. "Reading note". */
  label: string;
  title: string;
  paragraphs: string[];
  layout: "feature" | "standard" | "note";
  /**
   * Decorative art: the motif and palette of this sample book's generated cover,
   * without its title or author, so it reads as an illustration (D14).
   */
  art?: string;
};

export const journal = {
  eyebrow: "The Marigo journal",
  heading: "On books, belonging and everything in between.",
  intro: "Notes on reading, language, culture and the quiet ways literature connects us.",
  /** v2 ships one real entry; no placeholder entries in production (AC2-07). */
  entries: [
    {
      id: "reading-as-a-way-of-coming-home",
      label: "Reading note",
      title: "Reading as a way of coming home.",
      paragraphs: [
        "Sometimes a familiar word, a sentence or a story can bring us closer to a place we haven't visited in years. Reading in our own language is one way to keep that connection alive.",
      ],
      layout: "feature",
      art: "vallja-e-yjeve",
    },
  ] satisfies JournalEntry[] as JournalEntry[],
};

export const newsletter = {
  heading: "Good stories travel far.",
  body: "A little literature from home, wherever life takes you.",
  supporting: "Be part of Marigo's next chapter.",
  status: "Newsletter coming soon.",
};

export const footer = {
  tagline: "Rooted in Albanian stories. Open to the world.",
  positioning: "Independent Albanian Bookstore · New York",
  /** Retained functional notice: the site is a prototype. */
  prototypeNotice: "Prototype — not yet open for orders.",
  copyright: "© 2026 Marigo",
  /**
   * Grouped footer navigation (Spec 002, RA-6). Group labels are proposed copy,
   * approved provisionally with the other new copy (D11, O-2). Links reuse the
   * header items, so both always point at the same anchors.
   */
  groups: [
    { label: "Explore", hrefs: [`/#${sectionIds.shelf}`, `/#${sectionIds.authors}`, `/#${sectionIds.journal}`] },
    { label: "Marigo", hrefs: [`/#${sectionIds.about}`] },
  ] as { label: string; hrefs: NavItem["href"][] }[],
};
