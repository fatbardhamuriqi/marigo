/**
 * PROTOTYPE LAB DATA — not the catalog data model.
 *
 * Shape is deliberately close to what an admin-managed catalogue would provide,
 * so every interaction in the lab is driven by data rather than per-book frontend
 * work. Titles and author names are real works used as ILLUSTRATIVE samples
 * (owner decision D4): no prices, availability, editions, page counts or
 * biographies are claimed. Physical dimensions are generated for the prototype
 * (see `geometry`) and are not edition data.
 *
 * Cover art is GENERATED for the prototype (R-HP-20): each book has a palette
 * and a geometric motif rendered by `GeneratedCover`. Cover colours are content
 * (like photography), not UI tokens, so they live here rather than in globals.css.
 */

export type Origin = "albania" | "kosovo" | "diaspora";

export type CoverMotif = "arches" | "sun" | "bands" | "stones" | "weave" | "horizon" | "moon" | "lattice";

export type CoverDesign = {
  /** Cover ground colour. */
  paper: string;
  /** Type and motif colour; must contrast with `paper`. */
  ink: string;
  /** Secondary motif colour. */
  accent: string;
  motif: CoverMotif;
};

export type LabBook = {
  slug: string;
  title: string;
  /** BCP 47 language of the title. */
  titleLang: "sq" | "en" | "it";
  author: string;
  form: "Novel" | "Poetry" | "Epic poem" | "Memoir" | "Non-fiction";
  origin: Origin;
  era: "classic" | "contemporary";
  cover: CoverDesign;
  /**
   * Optional licensed artwork. When present the 3D book derives its spine and
   * back from the image, so a front cover alone still reads as a physical book.
   */
  coverImage?: { src: string; alt: string };
  /** Optional spine artwork; otherwise a spine is generated. */
  spineImage?: { src: string };
};

const c = (paper: string, ink: string, accent: string, motif: CoverMotif): CoverDesign => ({ paper, ink, accent, motif });

export const labBooks: LabBook[] = [
  { slug: "pallati-i-endrrave", title: "Pallati i ëndrrave", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#2b3a67", "#f4f0ea", "#c8963e", "arches") },
  { slug: "kronike-ne-gur", title: "Kronikë në gur", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#d9c7a7", "#1d1917", "#8c2f39", "stones") },
  { slug: "vargjet-e-lira", title: "Vargjet e lira", titleLang: "sq", author: "Migjeni", form: "Poetry", origin: "albania", era: "classic", cover: c("#8c2f39", "#faf8f4", "#e7b9a0", "sun") },
  { slug: "gjenerali-i-ushtrise-se-vdekur", title: "Gjenerali i ushtrisë së vdekur", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#3e4a52", "#eee8df", "#9fb0a8", "horizon") },
  { slug: "prilli-i-thyer", title: "Prilli i thyer", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#eee8df", "#5b2a4a", "#b5523b", "bands") },
  { slug: "lahuta-e-malcis", title: "Lahuta e Malcís", titleLang: "sq", author: "Gjergj Fishta", form: "Epic poem", origin: "albania", era: "classic", cover: c("#5e6b3a", "#f4f0ea", "#d8b860", "weave") },
  { slug: "bageti-e-bujqesi", title: "Bagëti e bujqësi", titleLang: "sq", author: "Naim Frashëri", form: "Poetry", origin: "albania", era: "classic", cover: c("#c8963e", "#1d1917", "#6f222c", "horizon") },
  { slug: "vallja-e-yjeve", title: "Vallja e yjeve", titleLang: "sq", author: "Lasgush Poradeci", form: "Poetry", origin: "albania", era: "classic", cover: c("#1f2a44", "#f4e7c8", "#c8963e", "moon"), coverImage: { src: "/lab/covers/vallja-e-yjeve.svg", alt: "" } },
  { slug: "juvenilia", title: "Juvenilia", titleLang: "sq", author: "Ndre Mjeda", form: "Poetry", origin: "albania", era: "classic", cover: c("#f4f0ea", "#2b3a67", "#8c2f39", "lattice") },
  { slug: "shkelqimi-dhe-renia-e-shokut-zylo", title: "Shkëlqimi dhe rënia e shokut Zylo", titleLang: "sq", author: "Dritëro Agolli", form: "Novel", origin: "albania", era: "classic", cover: c("#e3b44f", "#1d1917", "#2b3a67", "bands") },
  { slug: "i-humburi", title: "I humburi", titleLang: "sq", author: "Fatos Kongoli", form: "Novel", origin: "albania", era: "contemporary", cover: c("#1d1917", "#eee8df", "#b5523b", "horizon") },
  { slug: "lum-lumi", title: "Lum Lumi", titleLang: "sq", author: "Ali Podrimja", form: "Poetry", origin: "kosovo", era: "contemporary", cover: c("#1f4e5a", "#f4f0ea", "#e7b9a0", "moon"), coverImage: { src: "/lab/covers/lum-lumi.svg", alt: "" } },
  { slug: "oh", title: "Oh", titleLang: "sq", author: "Anton Pashku", form: "Novel", origin: "kosovo", era: "contemporary", cover: c("#f2e4d0", "#1d1917", "#1f4e5a", "sun") },
  { slug: "vdekja-me-vjen-prej-syve-te-tille", title: "Vdekja më vjen prej syve të tillë", titleLang: "sq", author: "Rexhep Qosja", form: "Novel", origin: "kosovo", era: "contemporary", cover: c("#5b2a4a", "#f4f0ea", "#d9a3a0", "lattice") },
  { slug: "free", title: "Free", titleLang: "en", author: "Lea Ypi", form: "Memoir", origin: "diaspora", era: "contemporary", cover: c("#b5523b", "#faf8f4", "#f2d3b8", "stones") },
  { slug: "a-short-border-handbook", title: "A Short Border Handbook", titleLang: "en", author: "Gazmend Kapllani", form: "Novel", origin: "diaspora", era: "contemporary", cover: c("#dfe3dc", "#1f4e5a", "#b5523b", "weave") },
  { slug: "il-paese-dove-non-si-muore-mai", title: "Il paese dove non si muore mai", titleLang: "it", author: "Ornela Vorpsi", form: "Novel", origin: "diaspora", era: "contemporary", cover: c("#6f222c", "#f4e7c8", "#c8963e", "arches") },
];

export type Curation = {
  id: string;
  label: string;
  /** Short framing line — owner copy needed before production. */
  note: string;
  slugs: string[];
};

const bySlug = new Map(labBooks.map((b) => [b.slug, b]));
export const getBook = (slug: string) => bySlug.get(slug);
export const booksFor = (slugs: string[]) => slugs.map((s) => bySlug.get(s)).filter((b): b is LabBook => !!b);

const where = (fn: (b: LabBook) => boolean) => labBooks.filter(fn).map((b) => b.slug);

/** Curations are data: a shelf renders any list of slugs, of any length. */
export const curations: Curation[] = [
  { id: "classics", label: "Albanian classics", note: "The books that shaped a literary language.", slugs: where((b) => b.era === "classic") },
  { id: "poetry", label: "Poetry", note: "Words for the things we cannot always say.", slugs: where((b) => b.form === "Poetry" || b.form === "Epic poem") },
  { id: "kosovo", label: "From Kosovo", note: "Voices from Prishtina and beyond.", slugs: where((b) => b.origin === "kosovo") },
  { id: "contemporary", label: "Contemporary", note: "Writing from the last decades.", slugs: where((b) => b.era === "contemporary") },
  { id: "diaspora", label: "Diaspora voices", note: "Albanian lives, written from elsewhere.", slugs: where((b) => b.origin === "diaspora") },
];

/** Categories for the typographic index (illustrative; not routes yet). */
export const categories = [
  { id: "fiction", label: "Fiction", slugs: where((b) => b.form === "Novel") },
  { id: "poetry", label: "Poetry", slugs: where((b) => b.form === "Poetry" || b.form === "Epic poem") },
  { id: "classics", label: "Classics", slugs: where((b) => b.era === "classic") },
  { id: "contemporary", label: "Contemporary", slugs: where((b) => b.era === "contemporary") },
  { id: "kosovo", label: "Kosovo", slugs: where((b) => b.origin === "kosovo") },
  { id: "diaspora", label: "Diaspora", slugs: where((b) => b.origin === "diaspora") },
];

export const originLabel: Record<Origin, string> = { albania: "Albania", kosovo: "Kosovo", diaspora: "Diaspora" };
export const langLabel = { sq: "Albanian", en: "English", it: "Italian" } as const;

/**
 * Deterministic, illustrative physical geometry. A real catalogue would supply
 * trim size and page count; until then each book gets a stable, plausible shape
 * from its slug so a shelf looks naturally irregular.
 */
export function geometry(book: LabBook) {
  let h = 0;
  for (const ch of book.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const ratio = 1.42 + ((h % 17) / 17) * 0.16; // height / width, ~1.42–1.58
  const depth = 0.13 + (((h >>> 5) % 13) / 13) * 0.13; // thickness / width, ~0.13–0.26
  const scale = 0.92 + (((h >>> 9) % 11) / 11) * 0.12; // relative height, ~0.92–1.04
  return { ratio, depth, scale };
}

/**
 * Vertical offsets for a pile of books lying flat, in units of book width.
 * Pure: each book sits on the summed thickness of the books beneath it.
 */
export function stackOffsets(books: LabBook[]): number[] {
  const thick = books.map((b) => {
    const g = geometry(b);
    return g.scale * g.depth;
  });
  return thick.map((_, i) => -thick.slice(0, i).reduce((a, t) => a + t, 0));
}

/** Author index, derived from the catalogue — grows with it, no manual list. */
export const authorIndex = [...new Set(labBooks.map((b) => b.author))]
  .map((name) => ({ id: name.toLowerCase().replace(/[^a-zë]+/g, "-"), label: name, slugs: labBooks.filter((b) => b.author === name).map((b) => b.slug) }))
  .sort((a, b) => b.slugs.length - a.slugs.length || a.label.localeCompare(b.label));
