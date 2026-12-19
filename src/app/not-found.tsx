import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CatalogSearch } from "@/components/notfound/CatalogSearch";
import { LostLetters } from "@/components/notfound/LostLetters";
import styles from "@/components/notfound/NotFound.module.css";
import { catalog } from "@/content/catalog";
import { notFoundPage } from "@/content/pages";

export const metadata: Metadata = { title: "Page not found · Marigo" };

/**
 * The 404 page (Spec 003, D27, D28), inside the site header and footer. Next.js
 * adds `noindex`. The letters and the search are the only client code (E-05, E-06).
 */
export default function NotFound() {
  return (
    <>
      <section aria-labelledby="not-found-title" className={styles.hero}>
        <div>
          <p className="text-eyebrow font-semibold text-accent uppercase">{notFoundPage.eyebrow}</p>
          <h1 id="not-found-title" className="mt-3 font-serif text-heading font-medium text-balance">
            {notFoundPage.heading}
          </h1>
          <p className="mt-4 max-w-xl text-lead text-muted">{notFoundPage.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#shelf">{notFoundPage.browse}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {notFoundPage.home}
            </ButtonLink>
          </div>
        </div>
        <LostLetters />
      </section>

      <section aria-label={notFoundPage.search.label} className={styles.searchBand}>
        <div className={styles.searchInner}>
          <CatalogSearch books={catalog.map(({ slug, title, titleLang, author, form }) => ({ slug, title, titleLang, author, form }))} copy={notFoundPage.search} />
        </div>
      </section>
    </>
  );
}
