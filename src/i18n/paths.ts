import type { Locale } from "./config";

/**
 * Site addresses (Spec 006, D48): every page under its language prefix, the same
 * path after it in both languages. Components build links only through these.
 */
export const paths = {
  home: (lang: Locale, hash?: string) => `/${lang}${hash ? `#${hash}` : ""}`,
  /** The homepage shelf open on one curation (Spec 002, D12; Spec 003). */
  shelf: (lang: Locale, curation: string) => `/${lang}?shelf=${curation}#shelf`,
  book: (lang: Locale, slug: string) => `/${lang}/books/${slug}`,
};

/** The same address in another language: `/sq/books/free` → `/en/books/free`. */
export const switchLocale = (pathname: string, to: Locale) => {
  const rest = pathname.replace(/^\/(sq|en)(?=\/|$)/, "");
  return `/${to}${rest === "/" ? "" : rest}`;
};
