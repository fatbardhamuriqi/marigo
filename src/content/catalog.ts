/**
 * Sample catalogue for homepage v2 (Spec 002, RA-7).
 *
 * A typed static module. It is NOT the catalog data model: that remains an open
 * question in ADR 001. The shape is close to what an admin-managed catalogue
 * would supply, so every interaction is driven by data rather than per-book work.
 *
 * Content status:
 * - Titles and authors are real works used as ILLUSTRATIVE samples (D4, D10).
 *   No prices, availability, editions or biographies are claimed.
 * - Bibliographic facts and the `origin` / `era` tags are approved for
 *   development only. They must be verified before the homepage is shown
 *   beyond the review group (Spec 002, open item O-1).
 * - Cover art is GENERATED for the prototype (R-HP-20, D14). Cover colours are
 *   content, like photography, not UI tokens, so they live here.
 * - Physical proportions are generated from the slug when `trim` and `pages`
 *   are absent. Generated values are never displayed as fact.
 */

export type Origin = "albania" | "kosovo" | "diaspora";
export type Era = "classic" | "contemporary";
export type TitleLang = "sq" | "en" | "it";
export type Form = "Novel" | "Poetry" | "Epic poem" | "Memoir" | "Non-fiction";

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

export type CatalogBook = {
  slug: string;
  title: string;
  /** BCP 47 language of the title. */
  titleLang: TitleLang;
  author: string;
  form: Form;
  /** Editorial tags (pending verification, O-1). */
  origin: Origin;
  era: Era;
  cover: CoverDesign;
  /** Generated or licensed artwork. With it, the 3D book derives its spine and back from the image. */
  coverImage?: { src: string; alt: string };
  /** Optional spine artwork; otherwise a spine is generated. */
  spineImage?: { src: string };
  /** Optional trim size in millimetres; sets the height-to-width ratio. */
  trim?: { width: number; height: number };
  /** Optional page count; sets the thickness. */
  pages?: number;
  /**
   * Optional description for the book page (Spec 003, D24). Only owner- or
   * publisher-supplied text, always with its source. Never invented or placeholder.
   */
  description?: { text: string; source: string };
};

const c = (paper: string, ink: string, accent: string, motif: CoverMotif): CoverDesign => ({ paper, ink, accent, motif });

/** The 17 sample titles (D10). */
export const catalog: CatalogBook[] = [
  { slug: "pallati-i-endrrave", title: "Pallati i ëndrrave", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#2b3a67", "#f4f0ea", "#c8963e", "arches") },
  { slug: "kronike-ne-gur", title: "Kronikë në gur", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#d9c7a7", "#1d1917", "#8c2f39", "stones") },
  { slug: "vargjet-e-lira", title: "Vargjet e lira", titleLang: "sq", author: "Migjeni", form: "Poetry", origin: "albania", era: "classic", cover: c("#8c2f39", "#faf8f4", "#e7b9a0", "sun") },
  { slug: "gjenerali-i-ushtrise-se-vdekur", title: "Gjenerali i ushtrisë së vdekur", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#3e4a52", "#eee8df", "#9fb0a8", "horizon") },
  { slug: "prilli-i-thyer", title: "Prilli i thyer", titleLang: "sq", author: "Ismail Kadare", form: "Novel", origin: "albania", era: "classic", cover: c("#eee8df", "#5b2a4a", "#b5523b", "bands") },
  { slug: "lahuta-e-malcis", title: "Lahuta e Malcís", titleLang: "sq", author: "Gjergj Fishta", form: "Epic poem", origin: "albania", era: "classic", cover: c("#5e6b3a", "#f4f0ea", "#d8b860", "weave") },
  { slug: "bageti-e-bujqesi", title: "Bagëti e bujqësi", titleLang: "sq", author: "Naim Frashëri", form: "Poetry", origin: "albania", era: "classic", cover: c("#c8963e", "#1d1917", "#6f222c", "horizon") },
  { slug: "vallja-e-yjeve", title: "Vallja e yjeve", titleLang: "sq", author: "Lasgush Poradeci", form: "Poetry", origin: "albania", era: "classic", cover: c("#1f2a44", "#f4e7c8", "#c8963e", "moon"), coverImage: { src: "/covers/vallja-e-yjeve.svg", alt: "" } },
  { slug: "juvenilia", title: "Juvenilia", titleLang: "sq", author: "Ndre Mjeda", form: "Poetry", origin: "albania", era: "classic", cover: c("#f4f0ea", "#2b3a67", "#8c2f39", "lattice") },
  { slug: "shkelqimi-dhe-renia-e-shokut-zylo", title: "Shkëlqimi dhe rënia e shokut Zylo", titleLang: "sq", author: "Dritëro Agolli", form: "Novel", origin: "albania", era: "classic", cover: c("#e3b44f", "#1d1917", "#2b3a67", "bands") },
  { slug: "i-humburi", title: "I humburi", titleLang: "sq", author: "Fatos Kongoli", form: "Novel", origin: "albania", era: "contemporary", cover: c("#1d1917", "#eee8df", "#b5523b", "horizon") },
  { slug: "lum-lumi", title: "Lum Lumi", titleLang: "sq", author: "Ali Podrimja", form: "Poetry", origin: "kosovo", era: "contemporary", cover: c("#1f4e5a", "#f4f0ea", "#e7b9a0", "moon"), coverImage: { src: "/covers/lum-lumi.svg", alt: "" } },
  { slug: "oh", title: "Oh", titleLang: "sq", author: "Anton Pashku", form: "Novel", origin: "kosovo", era: "contemporary", cover: c("#f2e4d0", "#1d1917", "#1f4e5a", "sun") },
  { slug: "vdekja-me-vjen-prej-syve-te-tille", title: "Vdekja më vjen prej syve të tillë", titleLang: "sq", author: "Rexhep Qosja", form: "Novel", origin: "kosovo", era: "contemporary", cover: c("#5b2a4a", "#f4f0ea", "#d9a3a0", "lattice") },
  { slug: "free", title: "Free", titleLang: "en", author: "Lea Ypi", form: "Memoir", origin: "diaspora", era: "contemporary", cover: c("#b5523b", "#faf8f4", "#f2d3b8", "stones") },
  { slug: "a-short-border-handbook", title: "A Short Border Handbook", titleLang: "en", author: "Gazmend Kapllani", form: "Novel", origin: "diaspora", era: "contemporary", cover: c("#dfe3dc", "#1f4e5a", "#b5523b", "weave") },
  { slug: "il-paese-dove-non-si-muore-mai", title: "Il paese dove non si muore mai", titleLang: "it", author: "Ornela Vorpsi", form: "Novel", origin: "diaspora", era: "contemporary", cover: c("#6f222c", "#f4e7c8", "#c8963e", "arches") },
];

const bySlug = new Map(catalog.map((b) => [b.slug, b]));

export const getBook = (slug: string) => bySlug.get(slug);

/** Books for a list of slugs, in order; unknown slugs are skipped. */
export const booksFor = (slugs: readonly string[]) => slugs.map((s) => bySlug.get(s)).filter((b): b is CatalogBook => !!b);

const where = (fn: (b: CatalogBook) => boolean) => catalog.filter(fn).map((b) => b.slug);

export type Curation = {
  id: string;
  /** Shelf tab label. */
  label: string;
  /** Short label for the category index. */
  short: string;
  /** Framing line shown on the shelf. Proposed copy, approved provisionally (D11, O-2). */
  note: string;
  slugs: string[];
};

/**
 * Curations are data: the shelf renders any list of slugs, of any length.
 * Every category in the index is a curation of the same id (Spec 002, Data).
 */
export const curations: Curation[] = [
  { id: "classics", label: "Albanian classics", short: "Classics", note: "The books that shaped a literary language.", slugs: where((b) => b.era === "classic") },
  { id: "fiction", label: "Fiction", short: "Fiction", note: "Novels, from the classics to now.", slugs: where((b) => b.form === "Novel") },
  { id: "poetry", label: "Poetry", short: "Poetry", note: "Words for the things we cannot always say.", slugs: where((b) => b.form === "Poetry" || b.form === "Epic poem") },
  { id: "kosovo", label: "From Kosovo", short: "Kosovo", note: "Voices from Prishtina and beyond.", slugs: where((b) => b.origin === "kosovo") },
  { id: "contemporary", label: "Contemporary", short: "Contemporary", note: "Writing from the last decades.", slugs: where((b) => b.era === "contemporary") },
  { id: "diaspora", label: "Diaspora voices", short: "Diaspora", note: "Albanian lives, written from elsewhere.", slugs: where((b) => b.origin === "diaspora") },
];

export const getCuration = (id: string) => curations.find((c) => c.id === id);

/** Author index, derived from the catalogue so it grows with it. Most titles first, then by name. */
export const authorIndex = [...new Set(catalog.map((b) => b.author))]
  .map((name) => ({
    id: name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z]+/g, "-"),
    label: name,
    slugs: catalog.filter((b) => b.author === name).map((b) => b.slug),
  }))
  .sort((a, b) => b.slugs.length - a.slugs.length || a.label.localeCompare(b.label));

export const originLabel: Record<Origin, string> = { albania: "Albania", kosovo: "Kosovo", diaspora: "Diaspora" };
export const langLabel: Record<TitleLang, string> = { sq: "Albanian", en: "English", it: "Italian" };

/**
 * Physical geometry as ratios of the book's width.
 * Uses `trim` and `pages` when supplied; otherwise a stable, plausible shape is
 * generated from the slug so a shelf looks naturally irregular.
 */
export function geometry(book: CatalogBook) {
  let h = 0;
  for (const ch of book.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const ratio = book.trim ? book.trim.height / book.trim.width : 1.42 + ((h % 17) / 17) * 0.16; // height / width, ~1.42–1.58
  // About 0.08mm per page plus two 2mm boards, relative to the trim width.
  const depth = book.pages && book.trim ? (book.pages * 0.08 + 4) / book.trim.width : 0.13 + (((h >>> 5) % 13) / 13) * 0.13; // ~0.13–0.26
  const scale = 0.92 + (((h >>> 9) % 11) / 11) * 0.12; // relative size on a shelf, ~0.92–1.04
  return { ratio, depth, scale };
}

/**
 * Vertical offsets for a pile of books lying flat, in units of book width.
 * Pure: each book sits on the summed thickness of the books beneath it.
 */
export function stackOffsets(books: CatalogBook[]): number[] {
  const thick = books.map((b) => {
    const g = geometry(b);
    return g.scale * g.depth;
  });
  return thick.map((_, i) => -thick.slice(0, i).reduce((a, t) => a + t, 0));
}

/** The curations a book sits in, in shelf order (Spec 003, book page "On the shelf in"). */
export const curationsFor = (slug: string) => curations.filter((c) => c.slugs.includes(slug));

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
