import { ButtonLink } from "@/components/ButtonLink";
import { catalog, formLabel } from "@/content/catalog";
import { CatalogSearch, LostPair, type SearchBook } from "@/lab/components/Lost";

export const metadata = { title: "Page not found" };

const books: SearchBook[] = catalog.map(({ slug, title, titleLang, author, form }) => ({ slug, title, titleLang, author, form: formLabel[form].en }));

/**
 * EXPLORATION E3 — a 404 page, shown in the lab so it can be judged before the
 * real `not-found` page is built. The status code is not 404 here: this is a
 * normal page that looks like one.
 */
export default function LostLab() {
  return (
    <div className="bg-surface-light">
      <section className="e3-hero" aria-labelledby="lost-title">
        <div>
          <p className="text-eyebrow font-semibold text-accent uppercase">404 · Page not found</p>
          <h1 id="lost-title" className="mt-3 font-serif text-heading">
            This page isn&apos;t on our shelf.
          </h1>
          <p className="mt-4 max-w-xl text-lead text-muted">
            Some things have gone missing here, the dots of the ë and the tail of the ç among them. Tap them back into place, or search for the book you
            came for.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#shelf">Browse the shelf</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Back to the homepage
            </ButtonLink>
          </div>
        </div>
        <LostPair />
      </section>

      <section aria-label="Search" className="bg-background py-16">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <CatalogSearch books={books} suggestions={["endrrave", "Kadare", "poetry"]} />
          <p className="mt-10 text-sm text-muted">
            Prototype: searches the {books.length} sample titles in your browser. Nothing you type leaves this page.
          </p>
        </div>
      </section>
    </div>
  );
}
