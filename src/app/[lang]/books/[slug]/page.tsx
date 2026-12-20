import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition, type CSSProperties } from "react";
import { BookLink, MorphTarget } from "@/components/book/BookLink";
import { BookTitle } from "@/components/book/BookTitle";
import { Book3D } from "@/components/books/Book3D";
import { Tilt } from "@/components/books/Tilt";
import { pageTransition } from "@/components/book/transitions";
import { catalog, formLabel, getBook, langLabel, originalLanguage, originLabel } from "@/content/catalog";
import { besideOnShelf, curationsFor } from "@/content/curations";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternatesFor, pageTitle } from "@/i18n/metadata";
import { paths } from "@/i18n/paths";
import styles from "./page.module.css";

/** Every catalogue book is prerendered (Spec 003, AC3-01). */
export function generateStaticParams() {
  return catalog.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/books/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const book = getBook(slug);
  if (!book) return { title: pageTitle(t.meta.titleTemplate, t.meta.notFoundTitle) };
  return {
    title: pageTitle(t.meta.titleTemplate, `${book.title} — ${book.author}`),
    description: t.book.metaDescription,
    alternates: alternatesFor(lang, `/books/${book.slug}`),
  };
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
export default function BookPage({ params }: PageProps<"/[lang]/books/[slug]">) {
  return (
    <ViewTransition {...pageTransition}>
      <Suspense fallback={<div className={styles.fallback} />}>
        <BookContent params={params} />
      </Suspense>
    </ViewTransition>
  );
}

async function BookContent({ params }: { params: PageProps<"/[lang]/books/[slug]">["params"] }) {
  const { lang, slug } = await params;
  const book = getBook(slug);
  if (!book || !hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const bookPage = t.book;

  const shelves = curationsFor(book.slug, lang);
  const beside = besideOnShelf(book);
  const facts: [string, string][] = [
    [bookPage.facts.author, book.author],
    [bookPage.facts.form, formLabel[book.form][lang]],
    [bookPage.facts.language, langLabel[originalLanguage(book)][lang]],
    ...(book.translator ? [[bookPage.facts.translator, book.translator] as [string, string]] : []),
    [bookPage.facts.context, originLabel[book.origin][lang]],
  ];
  // A description in the page's language, or else in the other one, marked with its language (Spec 006, D52).
  const descLang = book.description?.[lang] ? lang : locales.find((l) => book.description?.[l]);
  const description = descLang ? { ...book.description![descLang]!, lang: descLang as Locale } : null;

  return (
    <article className={styles.page} style={{ "--tint": book.cover.paper } as CSSProperties}>
        <div className={styles.stage}>
          <div className={styles.grid}>
            <div className={styles.bookColumn}>
              <Link href={paths.home(lang, "shelf")} transitionTypes={["nav-back"]} className={styles.back}>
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
                  {formLabel[book.form][lang]} · {originLabel[book.origin][lang]}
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
                        <Link href={paths.shelf(lang, c.id)} className={styles.chip}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="text-sm text-muted">{bookPage.sampleNotice}</p>

              {description && (
                <section aria-labelledby={`about-${book.slug}`} className={styles.about}>
                  <h2 id={`about-${book.slug}`} className="font-serif text-[2rem] leading-tight">
                    {bookPage.about}
                  </h2>
                  {description.lang !== lang && <p className="text-sm text-muted">{bookPage.onlyIn[description.lang]}</p>}
                  <p lang={description.lang}>{description.text}</p>
                  <p className="text-sm text-muted">
                    {bookPage.sourcePrefix} <span lang={description.lang}>{description.source}</span>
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
