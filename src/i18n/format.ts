import { intlLocale, type Locale } from "./config";

/** Plural forms as the dictionaries give them; `{n}` is replaced by the number. */
export type PluralForms = { one: string; other: string };

/** Fills `{name}` placeholders: fill("and {n} more", { n: 3 }). */
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));

const rules = new Map<Locale, Intl.PluralRules>();

/** "1 libër", "2 libra": the right plural form for the language, with the number filled in. */
export function plural(lang: Locale, n: number, forms: PluralForms) {
  let r = rules.get(lang);
  if (!r) rules.set(lang, (r = new Intl.PluralRules(intlLocale[lang])));
  return fill(r.select(n) === "one" ? forms.one : forms.other, { n });
}
