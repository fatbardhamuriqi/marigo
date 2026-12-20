import { ButtonLink } from "../ButtonLink";
import { CatalogSearch } from "./CatalogSearch";
import { LostLetters } from "./LostLetters";
import styles from "./NotFound.module.css";
import { catalog, formLabel } from "@/content/catalog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { paths } from "@/i18n/paths";

/**
 * The 404 page's content (Spec 003, D27, D28), in the page's language (Spec 006,
 * D55), shown by `[lang]/not-found.tsx`. The letters and the search are the only
 * client code (E-05, E-06).
 */
export function NotFoundView({ lang, t }: { lang: Locale; t: Dictionary }) {
  const notFoundPage = t.notFound;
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
            <ButtonLink href={paths.home(lang, "shelf")}>{notFoundPage.browse}</ButtonLink>
            <ButtonLink href={paths.home(lang)} variant="secondary">
              {notFoundPage.home}
            </ButtonLink>
          </div>
        </div>
        <LostLetters labels={notFoundPage.letters} />
      </section>

      <section aria-label={notFoundPage.search.label} className={styles.searchBand}>
        <div className={styles.searchInner}>
          <CatalogSearch
            books={catalog.map(({ slug, title, titleLang, author, form }) => ({ slug, title, titleLang, author, form: formLabel[form][lang] }))}
            copy={{ ...t.search, ...notFoundPage.search }}
          />
        </div>
      </section>
    </>
  );
}
