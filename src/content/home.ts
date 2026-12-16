/**
 * Homepage copy and prototype sample data (Spec 001).
 *
 * PLACEHOLDER CONTENT: all copy below is provisional prototype copy derived
 * from docs/product/vision.md, pending owner-approved wording and a native
 * Albanian review. Books are illustrative samples, NOT confirmed inventory.
 * This module is homepage-local and is not the catalog data model (ADR 001).
 */

/** Text with an optional language override, e.g. Albanian phrases inside English copy. */
export type LocalizedText = { text: string; lang?: "sq" };

export type NavItem = { label: string; href: `#${string}` };

/** A licensed photograph for the hero. `null` renders the labelled placeholder. */
export type HeroImage = { src: string; alt: string };

export type SampleBook = {
  id: string;
  title: string;
  titleLang: "sq" | "en";
  author: string;
  /** Literary form, kept factual and generic. */
  form: string;
};

export type FeaturedAuthor = {
  id: string;
  name: string;
  /** IDs of sample books by this author. */
  bookIds: string[];
};

export type Collection = {
  id: string;
  title: string;
  albanianTitle: string;
  description: string;
};

/** Section anchors — the only navigation destinations in this milestone. */
export const sectionIds = {
  featuredBooks: "featured-books",
  about: "about",
  collections: "collections",
  authors: "authors",
  journal: "journal",
  newsletter: "newsletter",
} as const;

export const navigation: NavItem[] = [
  { label: "Shop", href: `#${sectionIds.featuredBooks}` },
  { label: "Authors", href: `#${sectionIds.authors}` },
  { label: "Journal", href: `#${sectionIds.journal}` },
  { label: "About", href: `#${sectionIds.about}` },
];

export const brand = {
  name: "Margo",
  positioning: "An independent online Albanian bookstore, imagined in New York.",
};

export const hero = {
  eyebrow: "Independent Albanian Bookstore · New York",
  heading: "Stories worth bringing home.",
  body: "A curated home for Albanian literature — classic and contemporary, in Albanian and in translation — for readers who carry the language with them, wherever they are.",
  primaryAction: { label: "Explore the collection", href: `#${sectionIds.featuredBooks}` },
  secondaryAction: { label: "Our story", href: `#${sectionIds.about}` },
  /** Replace with e.g. { src: "/images/hero-bookshop.jpg", alt: "…" } once photography exists. */
  image: null as HeroImage | null,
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
  eyebrow: "Featured books",
  heading: "Where to begin",
  intro: "Three works from the Albanian canon that we would hand to any reader, old friend or newcomer.",
  sampleNotice: "Sample titles for our prototype — not yet available to order.",
};

export const about = {
  eyebrow: "About Margo",
  heading: "A small bookstore with a long memory.",
  paragraphs: [
    "Margo takes its name from Marigona, an Albanian name — a small reminder of where our stories begin, offered to readers wherever they are.",
    "We are an independent online bookstore imagined in New York, for the Albanian diaspora, for families raising children between languages, and for anyone curious about Albanian literature and culture.",
    "Every title is chosen by hand. We would rather keep a shelf of books worth returning to than a warehouse of everything.",
  ],
};

export const collections = {
  eyebrow: "Collections",
  heading: "Shelves we are building",
  notice: "Illustrative categories — collections are not yet browsable.",
  items: [
    {
      id: "classics",
      title: "Albanian Classics",
      albanianTitle: "Klasikët",
      description: "The foundational voices of Albanian letters.",
    },
    {
      id: "contemporary",
      title: "Contemporary Fiction",
      albanianTitle: "Letërsi bashkëkohore",
      description: "New novels and stories from Albania, Kosovo and the diaspora.",
    },
    {
      id: "poetry",
      title: "Poetry",
      albanianTitle: "Poezi",
      description: "Verse to read slowly and aloud.",
    },
    {
      id: "young-readers",
      title: "Children & Young Readers",
      albanianTitle: "Për fëmijë",
      description: "Books for raising readers in Albanian.",
    },
    {
      id: "history-culture",
      title: "History & Culture",
      albanianTitle: "Histori dhe kulturë",
      description: "Nonfiction on the places, people and traditions of the Albanian world.",
    },
    {
      id: "translation",
      title: "In Translation",
      albanianTitle: "Në përkthim",
      description: "Albanian authors in English, for every reader at the table.",
    },
  ] satisfies Collection[],
};

export const authors = {
  eyebrow: "Featured authors",
  heading: "Voices on our shelf",
  profileNotice: "Author profiles are coming soon.",
  items: [
    { id: "ismail-kadare", name: "Ismail Kadare", bookIds: ["pallati-i-endrrave", "kronike-ne-gur"] },
    { id: "migjeni", name: "Migjeni", bookIds: ["vargjet-e-lira"] },
  ] satisfies FeaturedAuthor[],
};

export const journal = {
  eyebrow: "Journal",
  heading: "Notes from the reading table",
  intro: "Short reading notes and recommendations from the Margo shelf.",
  note: {
    label: "Reading note",
    titleSegments: [
      { text: "On reading " },
      { text: "Kronikë në gur", lang: "sq" },
      { text: " slowly" },
    ] satisfies LocalizedText[],
    paragraphs: [
      "Some books ask to be read quickly. This one rewards the opposite: a quiet afternoon, a city of stone seen through a child's eyes, and the feeling that memory itself is the main character.",
      "If you are returning to Albanian after years away, it is a generous place to start.",
    ],
  },
};

export const newsletter = {
  eyebrow: "Newsletter",
  heading: "Letters from Margo",
  body: "An occasional letter with new arrivals, reading notes and stories from the Albanian literary world.",
  status: "Newsletter sign-up is coming soon.",
};

export const footer = {
  prototypeNotice: "Prototype — not yet open for orders.",
  copyright: "© 2026 Margo",
};
