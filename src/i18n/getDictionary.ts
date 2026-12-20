import { lang as rootLang } from "next/root-params";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

/*
 * Interface text (Spec 006, D52). Loaded on the server only: Client Components get
 * just the strings they show, as props, so no dictionary reaches the browser.
 */
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  sq: () => import("./dictionaries/sq").then((m) => m.sq),
};

/** The page's language, from its address (the root parameter). */
export async function getLang(): Promise<Locale> {
  const value = await rootLang();
  return hasLocale(value) ? value : "en";
}

/** The dictionary for a language; by default the page's. */
export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLang())]();
}
