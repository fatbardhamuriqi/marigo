import Link from "next/link";
import { BigFooter, Journal, Letter, Story } from "@/lab/components/Editorial";
import { Discover } from "@/lab/components/Discover";
import { Featured } from "@/lab/components/Featured";
import { HeroTypeset } from "@/lab/components/Heroes";
import { LabNav } from "@/lab/components/LabNav";
import { Shelf } from "@/lab/components/Shelf";
import { authorIndex, categories, curations } from "@/lab/catalog";

export const metadata = { title: "Journey — recommended direction" };

/**
 * THE JOURNEY — the recommended direction composed as a full homepage.
 * Rhythm: loud (hero) → warm (featured) → signature (shelf) → expressive (index)
 * → quiet (authors, story) → editorial (journal) → intimate (letter) → closing (footer).
 */
export default function Journey() {
  return (
    <div className="immersive">
      <LabNav />
      <div className="pt-18">
        <HeroTypeset />
      </div>

      <Featured id="featured" slugs={["vdekja-me-vjen-prej-syve-te-tille", "free", "lum-lumi"]} />

      <section id="shelf" aria-labelledby="shelf-h" className="bg-surface-light">
        <div className="journey-head">
          <p className="story__eyebrow">The Marigo Shelf</p>
          <h2 id="shelf-h" className="reveal-up">
            Browse by spine.
          </h2>
          <p>Swipe, drag or use the arrow keys. Choose a spine to take the book down.</p>
        </div>
        <Shelf curations={curations} />
      </section>

      <section aria-labelledby="explore-h">
        <div className="journey-head journey-head--ink">
          <p className="story__eyebrow !text-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-background))]">Explore literature</p>
          <h2 id="explore-h">Find your next story.</h2>
          <p>Every category is a door. Point, tab or scroll.</p>
        </div>
        <Discover categories={categories} />
      </section>

      <section id="authors" aria-labelledby="authors-h" className="bg-surface-light">
        <div className="journey-head">
          <p className="story__eyebrow">The voices behind the stories</p>
          <h2 id="authors-h" className="reveal-up">
            Meet the voices on our shelves.
          </h2>
          <p>An index that grows with the catalogue. Profiles arrive when verified biographies exist.</p>
        </div>
        <Discover categories={authorIndex} tone="paper" unit="books" />
      </section>

      <div id="story">
        <Story />
      </div>
      <div id="journal">
        <Journal />
      </div>
      <Letter />
      <BigFooter />

      <Link href="/lab" className="lab-pill">
        ← Lab
      </Link>
    </div>
  );
}
