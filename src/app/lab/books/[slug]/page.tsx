import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition, type CSSProperties } from "react";
import { Book3D } from "@/lab/components/Book3D";
import { Tilt } from "@/lab/components/Tilt";
import { getBook, labBooks, langLabel, originLabel } from "@/lab/catalog";

export function generateStaticParams() {
  return labBooks.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lab/books/[slug]">) {
  const book = getBook((await params).slug);
  return { title: book ? `${book.title} — ${book.author}` : "Book" };
}

const slide = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

/** Shell renders instantly; the slug-dependent content resolves inside Suspense (instant-navigation guide). */
export default function BookDetail({ params }: PageProps<"/lab/books/[slug]">) {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <BookDetailContent params={params} />
      </Suspense>
    </ViewTransition>
  );
}

async function BookDetailContent({ params }: { params: PageProps<"/lab/books/[slug]">["params"] }) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  const related = [
    ...labBooks.filter((b) => b.slug !== book.slug && b.author === book.author),
    ...labBooks.filter((b) => b.slug !== book.slug && b.author !== book.author && b.origin === book.origin),
  ].slice(0, 4);

  return (
      <article className="detail" style={{ "--tint": book.cover.paper } as CSSProperties}>
        <div className="detail__stage">
          <div className="mx-auto grid max-w-page gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:px-8 lg:pt-12 lg:pb-24">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Link href="/lab/shelf" transitionTypes={["nav-back"]} className="detail__back">
                <span aria-hidden="true">←</span> Back to the shelf
              </Link>
              <Tilt max={12} className="detail__book" style={{ "--ry": "-24deg", "--rx": "3deg", "--lift-z": "36px" } as CSSProperties}>
                <ViewTransition name={`lab-book-${book.slug}`} share="lab-morph" default="none">
                  <div>
                    <Book3D book={book} width="clamp(180px, 22vw, 290px)" />
                  </div>
                </ViewTransition>
              </Tilt>
            </div>

            <div className="flex flex-col gap-8 lg:pt-16">
              <header className="detail__header">
                <p className="text-eyebrow font-semibold text-accent uppercase">
                  {book.form} · {originLabel[book.origin]}
                </p>
                <h1 lang={book.titleLang} className="detail__title">
                  {book.title}
                </h1>
                <p className="font-serif text-[1.75rem] leading-tight">{book.author}</p>
              </header>

              {/* Commerce is out of scope. This box only reserves the place the purchase panel will take. */}
              <section aria-label="Purchase panel placeholder" className="detail__buy">
                <p className="font-semibold">Purchase panel — placeholder</p>
                <p className="text-sm text-muted">
                  Price, availability, quantity and Add to bag sit here: beside the cover and above the story, so buying never requires scrolling past the
                  presentation. Not functional in the prototype.
                </p>
              </section>

              <dl className="detail__facts">
                {[
                  ["Author", book.author],
                  ["Form", book.form],
                  ["Original language", langLabel[book.titleLang]],
                  ["Literary context", originLabel[book.origin]],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              <section aria-labelledby="about-book" className="detail__story">
                <h2 id="about-book" className="font-serif text-[2rem] leading-tight">
                  About the book
                </h2>
                <p className="text-muted">
                  Editorial introduction to be written by Marigo&apos;s editors. The layout reserves a wide, quiet column for it — set in the serif at reading
                  size, with room for a pull-quote once permissions are cleared.
                </p>
                <div aria-hidden="true" className="detail__lines">
                  {[100, 96, 99, 72, 0, 100, 94, 60].map((w, i) => (
                    <span key={i} style={{ width: `${w}%` }} />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-h" className="bg-surface-light py-20">
            <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
              <h2 id="related-h" className="font-serif text-heading">
                Beside it on the shelf
              </h2>
              <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
                {related.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/lab/books/${b.slug}`} prefetch transitionTypes={["nav-forward"]} className="group block">
                      <Tilt max={10} className="grid h-64 place-items-end justify-center [perspective:1000px]" style={{ "--ry": "-16deg" } as CSSProperties}>
                        <ViewTransition name={`lab-book-${b.slug}`} share="lab-morph" default="none">
                          <div>
                            <Book3D book={b} width="130px" />
                          </div>
                        </ViewTransition>
                      </Tilt>
                      <p lang={b.titleLang} className="mt-5 font-serif text-xl leading-tight group-hover:text-accent">
                        {b.title}
                      </p>
                      <p className="text-sm text-muted">{b.author}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>
  );
}
