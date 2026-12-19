import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition, type CSSProperties } from "react";
import { BookLink, MorphTarget } from "@/components/book/BookLink";
import { BookTitle } from "@/components/book/BookTitle";
import { Book3D } from "@/components/books/Book3D";
import { Tilt } from "@/components/books/Tilt";
import { besideOnShelf, catalog, curationsFor, getBook, langLabel, originLabel } from "@/content/catalog";
import { bookPage } from "@/content/pages";
import { pageTransition } from "@/components/book/transitions";
import styles from "./page.module.css";

/** Every catalogue book is prerendered (Spec 003, AC3-01). */
export function generateStaticParams() {
  return catalog.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/books/[slug]">): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return { title: "Page not found · Marigo" };
  return { title: `${book.title} — ${book.author} · Marigo`, description: bookPage.metaDescription };
}

/**
 * A book page (Spec 003). Content comes from the catalogue only: no prices, no
 * purchase placeholder, no invented description (D24). Server-rendered; the only
 * client code is Tilt and the related-book links.
 *
 * The slug is read inside Suspense so every link to this route shares one
 * prefetched shell (Next.js instant navigation). All 17 pages are still
 * prerendered, so a first visit never sees the fallback.
 */
export default function BookPage({ params }: PageProps<"/books/[slug]">) {
  return (
    <ViewTransition {...pageTransition}>
      <Suspense fallback={<div className={styles.fallback} />}>
        <BookContent params={params} />
      </Suspense>
    </ViewTransition>
  );
}

async function BookContent({ params }: { params: PageProps<"/books/[slug]">["params"] }) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  const shelves = curationsFor(book.slug);
  const beside = besideOnShelf(book);
  const facts: [string, string, string?][] = [
    [bookPage.facts.author, book.author],
    [bookPage.facts.form, book.form],
    [bookPage.facts.language, langLabel[book.titleLang]],
    [bookPage.facts.context, originLabel[book.origin]],
  ];

  return (
    <article className={styles.page} style={{ "--tint": book.cover.paper } as CSSProperties}>
        <div className={styles.stage}>
          <div className={styles.grid}>
            <div className={styles.bookColumn}>
              <Link href="/#shelf" transitionTypes={["nav-back"]} className={styles.back}>
                <span aria-hidden="true">←</span> {bookPage.back}
              </Link>
              <Tilt max={12} className={styles.book} style={{ "--ry": "-24deg", "--rx": "3deg", "--lift-z": "36px" } as CSSProperties}>
                <MorphTarget slug={book.slug}>
                  <Book3D book={book} width="clamp(176px, 22vw, 280px)" />
                </MorphTarget>
              </Tilt>
            </div>

            <div className={styles.text}>
              <header className={styles.header}>
                <p className="text-eyebrow font-semibold text-accent uppercase">
                  {book.form} · {originLabel[book.origin]}
                </p>
                <BookTitle title={book.title} lang={book.titleLang} className={styles.title} />
                <p className={styles.author}>{book.author}</p>
              </header>

              <dl className={styles.facts}>
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              {shelves.length > 0 && (
                <div className={styles.shelves}>
                  <h2 id={`on-shelf-${book.slug}`} className={styles.small}>
                    {bookPage.onShelfIn}
                  </h2>
                  <ul>
                    {shelves.map((c) => (
                      <li key={c.id}>
                        <Link href={`/?shelf=${c.id}#shelf`} className={styles.chip}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="text-sm text-muted">{bookPage.sampleNotice}</p>

              {book.description && (
                <section aria-labelledby={`about-${book.slug}`} className={styles.about}>
                  <h2 id={`about-${book.slug}`} className="font-serif text-[2rem] leading-tight">
                    {bookPage.about}
                  </h2>
                  <p>{book.description.text}</p>
                  <p className="text-sm text-muted">
                    {bookPage.sourcePrefix} {book.description.source}
                  </p>
                </section>
              )}
            </div>
          </div>
        </div>

        {beside.length > 0 && (
          <section aria-labelledby={`beside-${book.slug}`} className={styles.beside}>
            <div className={styles.besideInner}>
              <h2 id={`beside-${book.slug}`} className="font-serif text-heading">
                {bookPage.beside}
              </h2>
              <ul className={styles.besideList}>
                {beside.map((b) => (
                  <li key={b.slug}>
                    <BookLink
                      slug={b.slug}
                      className={styles.besideLink}
                      book={
                        <Tilt max={10} className={styles.besideBook} style={{ "--ry": "-16deg" } as CSSProperties}>
                          <Book3D book={b} width="clamp(104px, 11vw, 132px)" />
                        </Tilt>
                      }
                    >
                      <span lang={b.titleLang} className={styles.besideTitle}>
                        {b.title}
                      </span>
                      <span className="block text-sm text-muted">{b.author}</span>
                    </BookLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>
  );
}
