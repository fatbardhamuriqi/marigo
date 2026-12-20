import { authorIndex, booksFor } from "@/content/catalog";
import { sectionIds } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { plural } from "@/i18n/format";
import { BookIndex } from "../index/BookIndex";
import { SectionHeading } from "../SectionHeading";

/**
 * Authors (Spec 002, section 6; RA-5): an index generated from the sample
 * catalogue. Each name shows its book count and sample titles as visible text.
 * No biographies or portraits (R-HP-05). Rows are not interactive.
 */
export function FeaturedAuthors({ lang, t: authors }: { lang: Locale; t: Dictionary["home"]["authors"] }) {
  const items = authorIndex.map((a) => ({
    id: a.id,
    label: a.label,
    count: plural(lang, a.slugs.length, authors.count),
    slugs: a.slugs,
    titles: booksFor(a.slugs).map((b) => ({ text: b.title, lang: b.titleLang })),
  }));
  return (
    <section id={sectionIds.authors} aria-labelledby="authors-heading" className="bg-surface-light py-section">
      <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-8">
        <SectionHeading id="authors-heading" eyebrow={authors.eyebrow} title={authors.heading} intro={authors.intro} />
      </div>
      <div className="mt-[clamp(2rem,4vw,3.5rem)]">
        <BookIndex items={items} tone="paper" />
      </div>
      <p className="mx-auto mt-8 max-w-wide px-4 text-sm text-muted sm:px-6 lg:px-8">{authors.profileNotice}</p>
    </section>
  );
}
