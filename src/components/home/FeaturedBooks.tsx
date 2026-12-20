import type { CSSProperties } from "react";
import { formLabel, getBook, type CatalogBook } from "@/content/catalog";
import { featuredSlugs, sectionIds } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { BookLink } from "../book/BookLink";
import { Book3D } from "../books/Book3D";
import { Tilt } from "../books/Tilt";
import { Container } from "../Container";
import { Eyebrow } from "../Eyebrow";
import styles from "./FeaturedBooks.module.css";

/** Each book stands at its own angle. */
const poses = ["-22deg", "-12deg", "-26deg"];

/**
 * Featured books (Spec 002, section 3; AC2-02). Exactly the three owner-supplied
 * sample books, as 3D objects with form, title and author as real text. Each book
 * and its label are one link to the book's page, and the book flies into that
 * page (Spec 003). "Browse the shelf →" leads to the shelf (#shelf).
 */
export function FeaturedBooks({ lang, t: featuredBooks }: { lang: Locale; t: Dictionary["home"]["featured"] }) {
  const featured = featuredSlugs.map((s) => getBook(s)).filter((b): b is CatalogBook => !!b);

  return (
    <section id={sectionIds.featuredBooks} aria-labelledby="featured-books-heading" className={`py-section ${styles.section}`}>
      <Container width="wide">
        <div className="max-w-3xl">
          <Eyebrow>{featuredBooks.eyebrow}</Eyebrow>
          <h2 id="featured-books-heading" className={`mt-4 font-serif font-medium text-balance ${styles.title} ${styles.reveal}`}>
            {featuredBooks.heading}
          </h2>
          <p className={`mt-6 max-w-2xl text-lead text-muted ${styles.reveal}`}>{featuredBooks.intro}</p>
        </div>

        <ul className={styles.list}>
          {featured.map((book, i) => (
            <li key={book.slug} className={styles.item}>
              <span aria-hidden="true" className={styles.wash} style={{ "--cover": book.cover.paper } as CSSProperties} />
              <BookLink
                slug={book.slug}
                className={`${styles.body} ${styles.link} ${styles.reveal}`}
                book={
                  <Tilt max={12} className={styles.stage} style={{ "--ry": poses[i % poses.length], "--lift-z": "34px" } as CSSProperties}>
                    <Book3D book={book} width="clamp(112px, 1.5rem + 13vw, 210px)" />
                  </Tilt>
                }
              >
                <span className={styles.meta}>
                  <span className="text-eyebrow font-semibold text-accent uppercase">{formLabel[book.form][lang]}</span>
                  <span lang={book.titleLang} className={styles.bookTitle}>
                    {book.title}
                  </span>
                  <span className="text-muted">{book.author}</span>
                </span>
              </BookLink>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p className="text-sm text-muted">{featuredBooks.sampleNotice}</p>
          <a
            href={`#${sectionIds.shelf}`}
            className="group inline-flex min-h-11 items-center gap-2 font-medium underline decoration-1 underline-offset-[6px] hover:text-accent"
          >
            {featuredBooks.browseShelf}
            <span aria-hidden="true" className="transition-transform duration-(--dur-1) group-hover:translate-x-1 motion-reduce:transition-none">
              →
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
