import { curationsIn } from "@/content/curations";
import { sectionIds } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Eyebrow } from "../Eyebrow";
import { Shelf } from "../shelf/Shelf";

/**
 * The Marigo Shelf section (Spec 002, section 4). The heading is rendered on the
 * server and handed to the Shelf island, which owns the tinted band around it.
 */
export function ShelfSection({ lang, t }: { lang: Locale; t: Dictionary }) {
  const shelf = t.home.shelf;
  return (
    <section id={sectionIds.shelf} aria-labelledby="shelf-heading">
      <Shelf
        curations={curationsIn(lang)}
        labels={{
          viewAsList: shelf.viewAsList,
          sampleNotice: shelf.sampleNotice,
          curations: shelf.curations,
          previousBook: shelf.previousBook,
          nextBook: shelf.nextBook,
          count: shelf.count,
          open: t.book.open,
          lookInside: t.lookInside,
        }}
        header={
          <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
            <Eyebrow>{shelf.eyebrow}</Eyebrow>
            <h2 id="shelf-heading" className="mt-4 font-serif text-heading font-medium text-balance">
              {shelf.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-lead text-muted">{shelf.intro}</p>
          </div>
        }
      />
    </section>
  );
}
