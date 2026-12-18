import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { getBook } from "../catalog";
import { Book3D } from "./Book3D";
import { Tilt } from "./Tilt";

/** FEATURED — three books at different heights; the band takes the colour of the one you approach. */
export function Featured({ slugs, id }: { slugs: string[]; id?: string }) {
  const books = slugs.map((s) => getBook(s)!);
  return (
    <section id={id} aria-labelledby="feat-h" className="feat paper">
      <div className="feat__head">
        <div>
          <p className="story__eyebrow">From our bookshelves</p>
          <h2 id="feat-h" className="feat__title reveal-up">
            Stories to discover.
          </h2>
        </div>
        <Link href="/lab/shelf" className="feat__all">
          Browse everything as a list →
        </Link>
      </div>
      <ul className="feat__list">
        {books.map((b, i) => (
          <li key={b.slug} className="feat__item" style={{ "--c": b.cover.paper } as CSSProperties}>
            <span className="feat__wash" aria-hidden="true" />
            <Link href={`/lab/books/${b.slug}`} prefetch transitionTypes={["nav-forward"]} className="feat__link reveal-up">
              <Tilt max={12} className="feat__stage" style={{ "--ry": ["-22deg", "-12deg", "-26deg"][i % 3], "--lift-z": "34px" } as CSSProperties}>
                <ViewTransition name={`lab-book-${b.slug}`} share="lab-morph" default="none">
                  <div>
                    <Book3D book={b} width="clamp(150px, 15vw, 210px)" />
                  </div>
                </ViewTransition>
              </Tilt>
              <span className="feat__meta">
                <span className="feat__form">{b.form}</span>
                <span lang={b.titleLang} className="feat__book-title">
                  {b.title}
                </span>
                <span className="feat__author">{b.author}</span>
                <span className="feat__cta">Open the book →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-12 max-w-[90rem] text-sm text-muted">Sample titles for our prototype — not yet available to order.</p>
    </section>
  );
}
