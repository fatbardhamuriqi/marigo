import Link from "next/link";
import type { CSSProperties } from "react";
import { getBook, type LabBook } from "../catalog";
import { Book3D, GeneratedCover } from "./Book3D";

/** Owner-supplied copy (src/content/home.ts), reused verbatim. */
const about = {
  eyebrow: "The story behind Marigo",
  heading: "Home is sometimes found between the pages.",
  paragraphs: [
    "Marigo began with a simple idea: Albanian stories should never feel far away.",
    "Named after Marigona, Marigo is an independent online bookstore rooted in Albanian culture and imagined in New York City.",
    "We believe that books carry more than words. They carry memories, identities, languages and pieces of the places we call home.",
    "Our ambition is to make those stories easier to discover, share and pass on.",
  ],
};

/** Words ink in as they reach the reading line. Text is real and complete without CSS support. */
function Inked({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="ink">
          {w}{" "}
        </span>
      ))}
    </>
  );
}

/** BRAND STORY — quiet. One idea per screen; motion only in the ink of the words. */
export function Story() {
  return (
    <section aria-labelledby="story-h" className="story paper">
      <div className="story__inner">
        <p className="story__eyebrow">{about.eyebrow}</p>
        <h2 id="story-h" className="story__heading reveal-up">
          {about.heading}
        </h2>
        <div className="story__name" aria-hidden="true">
          <span>Marigo</span>
          <span className="story__name-tail">na</span>
        </div>
        <div className="story__body">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "story__lede" : undefined}>
              <Inked text={p} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

type JournalEntry = {
  kind: string;
  title: string;
  dek?: string;
  layout: "feature" | "standard" | "note";
  /** A book whose generated art stands in for editorial photography. */
  art?: string;
  placeholder?: boolean;
};

/** Layouts are chosen by data (`layout`), so editors can add entries without frontend work. */
const entries: JournalEntry[] = [
  {
    kind: "Reading note",
    title: "Reading as a way of coming home.",
    dek: "Sometimes a familiar word, a sentence or a story can bring us closer to a place we haven't visited in years.",
    layout: "feature",
    art: "vallja-e-yjeve",
  },
  { kind: "Interview", title: "Sample headline — an author interview", layout: "standard", art: "lum-lumi", placeholder: true },
  { kind: "Essay", title: "Sample headline — an essay on language and distance", layout: "standard", art: "kronike-ne-gur", placeholder: true },
  { kind: "Bookstore news", title: "Sample headline — a short bookstore note, of any length", layout: "note", placeholder: true },
];

function Art({ book }: { book: LabBook }) {
  return (
    <div className="jr__art" style={{ "--cover-paper": book.cover.paper, "--cover-ink": book.cover.ink, "--cover-accent": book.cover.accent } as CSSProperties}>
      <div className="jr__art-inner">
        {book.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element -- prototype art
          <img src={book.coverImage.src} alt="" className="size-full object-cover" />
        ) : (
          <div className="relative size-full [container-type:inline-size]">
            <GeneratedCover book={book} />
          </div>
        )}
      </div>
    </div>
  );
}

/** MARIGO JOURNAL — a magazine inside the bookshop. Image masks open as entries arrive. */
export function Journal() {
  return (
    <section aria-labelledby="jr-h" className="jr">
      <div className="jr__head">
        <p className="story__eyebrow">The Marigo journal</p>
        <h2 id="jr-h" className="jr__title reveal-up">
          On books, belonging and everything in between.
        </h2>
        <p className="jr__fixture">Layout fixtures: only the first entry uses real copy; the others are placeholders.</p>
      </div>
      <div className="jr__grid">
        {entries.map((e) => {
          const book = e.art ? getBook(e.art) : undefined;
          return (
            <article key={e.title} className={`jr__entry jr__entry--${e.layout}`}>
              <Link href="/lab/editorial" className="jr__link">
                {book && <Art book={book} />}
                <div className="jr__text reveal-up">
                  <p className="jr__kind">
                    {e.kind}
                    {e.placeholder && <span className="jr__badge">Placeholder</span>}
                  </p>
                  <h3 className="jr__entry-title">{e.title}</h3>
                  {e.dek && <p className="jr__dek">{e.dek}</p>}
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** NEWSLETTER — a letter rising from an envelope. Collects nothing (R-HP-06). */
export function Letter() {
  const stamp = getBook("vargjet-e-lira")!;
  return (
    <section aria-labelledby="letter-h" className="letter">
      <div className="letter__stage">
        <div className="letter__paper paper">
          <div className="letter__stamp" aria-hidden="true" style={{ "--cover-paper": stamp.cover.paper, "--cover-ink": stamp.cover.ink, "--cover-accent": stamp.cover.accent } as CSSProperties}>
            <div className="relative size-full [container-type:inline-size]">
              <GeneratedCover book={stamp} />
            </div>
          </div>
          <div className="letter__postmark" aria-hidden="true">
            <span>New York</span>
          </div>
          <h2 id="letter-h" className="letter__heading">
            Good stories travel far.
          </h2>
          <p className="letter__body">A little literature from home, wherever life takes you.</p>
          <p className="letter__body">Be part of Marigo&apos;s next chapter.</p>
          <p className="letter__status" role="status">
            Newsletter coming soon.
          </p>
        </div>
        <div className="letter__pocket" aria-hidden="true" />
      </div>
    </section>
  );
}

/** FOOTER — the last page of the publication. */
export function BigFooter() {
  return (
    <footer className="bf">
      <div className="bf__inner">
        <p className="bf__tagline">Rooted in Albanian stories. Open to the world.</p>
        <nav aria-label="Footer" className="bf__cols">
          <div>
            <p className="bf__h">Explore</p>
            <ul>
              <li>
                <Link href="/lab/shelf">Shop the shelf</Link>
              </li>
              <li>
                <Link href="/lab/discover">Categories</Link>
              </li>
              <li>
                <Link href="/lab/editorial">Journal</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="bf__h">Marigo</p>
            <ul>
              <li>
                <Link href="/lab/editorial">Our story</Link>
              </li>
              <li>
                <Link href="/lab">The lab</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="bf__h">Customer care</p>
            <p className="bf__soon">Shipping, returns and contact details arrive with the shop.</p>
          </div>
        </nav>
        <p aria-hidden="true" className="bf__mark">
          {"MARIGO".split("").map((l, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {l}
            </span>
          ))}
        </p>
        <div className="bf__base">
          <span>Independent Albanian Bookstore · New York</span>
          <span>Prototype — not yet open for orders.</span>
          <span>© 2026 Marigo</span>
        </div>
      </div>
    </footer>
  );
}

export { Book3D };
