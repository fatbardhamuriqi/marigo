import type { Metadata } from "next";
import { locales, type Locale } from "./config";
import { fill } from "./format";

/**
 * Language links for search engines (Spec 006, D53): the page's own address as
 * canonical, its counterpart in every language, and `x-default` pointing to the
 * address without a prefix (which redirects by the reader's choice, D47).
 * `path` is the part after the prefix: "" for the homepage, "/books/free".
 */
export function alternatesFor(lang: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: `/${lang}${path}`,
    languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": path || "/" },
  };
}

/** "Pallati i ëndrrave · Marigo". */
export const pageTitle = (template: string, page: string) => fill(template, { page });
