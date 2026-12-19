import { curations } from "@/content/catalog";
import { sectionIds, shelf } from "@/content/home";
import { bookPage, lookInside } from "@/content/pages";
import { Eyebrow } from "../Eyebrow";
import { Shelf } from "../shelf/Shelf";

/**
 * The Marigo Shelf section (Spec 002, section 4). The heading is rendered on the
 * server and handed to the Shelf island, which owns the tinted band around it.
 */
export function ShelfSection() {
  return (
    <section id={sectionIds.shelf} aria-labelledby="shelf-heading">
      <Shelf
        curations={curations}
        labels={{ viewAsList: shelf.viewAsList, sampleNotice: shelf.sampleNotice, open: bookPage.open, lookInside }}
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
