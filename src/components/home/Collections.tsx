import { curationsIn } from "@/content/curations";
import { sectionIds } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { plural } from "@/i18n/format";
import { Eyebrow } from "../Eyebrow";
import { BookIndex } from "../index/BookIndex";

/**
 * Explore literature (Spec 002, section 5; RA-4): the page's one ink band (X3).
 * The index lists the shelf curations (D17); each row opens its curation on the
 * shelf (AC2-11).
 */
export function Collections({ lang, t: collections }: { lang: Locale; t: Dictionary["home"]["collections"] }) {
  const items = curationsIn(lang).map((c) => ({ id: c.id, label: c.short, count: plural(lang, c.slugs.length, collections.count), slugs: c.slugs }));
  return (
    <section id={sectionIds.collections} aria-labelledby="collections-heading" className="bg-foreground py-section text-background">
      <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-8">
        <Eyebrow ink>{collections.eyebrow}</Eyebrow>
        <h2 id="collections-heading" className="mt-4 max-w-3xl font-serif text-heading font-medium text-balance">
          {collections.heading}
        </h2>
      </div>
      <div className="mt-[clamp(2rem,4vw,3.5rem)]">
        <BookIndex items={items} tone="ink" shelf />
      </div>
      <p className="mx-auto mt-8 max-w-wide px-4 text-sm text-background/70 sm:px-6 lg:px-8">{collections.notice}</p>
    </section>
  );
}
