import { curations } from "@/content/catalog";
import { collections, sectionIds } from "@/content/home";
import { Eyebrow } from "../Eyebrow";
import { BookIndex } from "../index/BookIndex";

const plural = (n: number, unit: { one: string; other: string }) => `${n} ${n === 1 ? unit.one : unit.other}`;

/**
 * Explore literature (Spec 002, section 5; RA-4): the page's one ink band (X3).
 * The index lists the shelf curations (D17); each row opens its curation on the
 * shelf (AC2-11).
 */
export function Collections() {
  const items = curations.map((c) => ({ id: c.id, label: c.short, count: plural(c.slugs.length, collections.unit), slugs: c.slugs }));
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
