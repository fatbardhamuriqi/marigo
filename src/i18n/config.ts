/**
 * Languages (Spec 006, ADR 004). Every page lives under one of these prefixes.
 * Adding a language: add its code here, add its dictionary (the type check lists
 * every missing key) and fill its catalogue fields.
 */
export const locales = ["sq", "en"] as const;
export type Locale = (typeof locales)[number];

/** The language of a first visit without a saved choice (owner, D47). */
export const defaultLocale: Locale = "sq";

export const hasLocale = (value: string | undefined): value is Locale => (locales as readonly string[]).includes(value ?? "");

/** Each language's name in its own language, for the switch (D49). */
export const languageName: Record<Locale, string> = { sq: "Shqip", en: "English" };

/** BCP 47 tags for `Intl` formatting (plurals now; numbers, prices and dates later). */
export const intlLocale: Record<Locale, string> = { sq: "sq", en: "en-US" };

/** The cookie that remembers a choice made with the switch (D50). Holds only a language code. */
export const LANG_COOKIE = "lang";

/** A catalogue value with one entry per language. */
export type Localized<T = string> = Record<Locale, T>;
