"use client";

import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { GeneratedCover, Motif } from "./Book3D";
import { geometry, langLabel, originLabel, type LabBook } from "../catalog";

/**
 * EXPLORATION E1 — "Open the book". Lab only.
 *
 * A book lying on a table that opens and turns its pages, in CSS 3D only.
 * Each paper leaf is a chain of nested vertical strips; bending the chain by a
 * few degrees per joint fakes the curl of a page (CSS can't bend a plane).
 * Boards (the cover) are one rigid strip. All motion is driven by two
 * registered custom properties, --ob-p (per leaf, 0 = right, 1 = turned) and
 * --ob-open (the book), written straight to the DOM: no React state per frame.
 *
 * Page content is honest placeholder: half title, title page and catalogue
 * details come from sample data; body text is greeked (grey lines), never an
 * invented or copied excerpt.
 */

type Leaf = { front: ReactNode; back: ReactNode; rigid?: boolean };
type Spread = string;

const STRIPS = 7;

export function OpenBook({ book }: { book: LabBook }) {
  const leaves = makeLeaves(book);
  const L = leaves.length;
  const spreads: Spread[] = [
    "Closed. Front cover",
    "Inside cover and half title",
    "Note and title page",
    "Catalogue details and chapter opening",
    "Text pages (placeholder)",
    "End of the sample",
  ];

  const [k, setK] = useState(0); // leaves turned
  const [debug, setDebug] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const kRef = useRef(0);
  const drag = useRef<{ leaf: number; dir: 1 | -1; x0: number; t0: number; px: number; moved: boolean; p: number } | null>(null);

  const setP = useCallback((i: number, p: number) => {
    leafRefs.current[i]?.style.setProperty("--ob-p", p.toFixed(4));
    if (i === 0) {
      // --ob-open is not inherited (performance), so the shadow gets its own copy.
      bookRef.current?.style.setProperty("--ob-open", p.toFixed(4));
      shadowRef.current?.style.setProperty("--ob-open", p.toFixed(4));
    }
  }, []);

  /** Settle every leaf to the state for `next`. */
  const go = useCallback(
    (next: number) => {
      const n = Math.max(0, Math.min(L, next));
      for (let i = 0; i < L; i++) {
        leafRefs.current[i]?.removeAttribute("data-drag");
        setP(i, i < n ? 1 : 0);
      }
      bookRef.current?.removeAttribute("data-drag");
      shadowRef.current?.removeAttribute("data-drag");
      kRef.current = n;
      setK(n);
    },
    [L, setP],
  );

  const pageWidthPx = () => (bookRef.current?.getBoundingClientRect().width ?? 600) / 2;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const r = bookRef.current!.getBoundingClientRect();
    const spine = r.left + r.width / 2;
    const cur = kRef.current;
    // Closed: the whole (shifted) book is the cover; anywhere on it opens it.
    const forward = cur === 0 ? true : e.clientX >= spine;
    if (forward && cur >= L) return;
    if (!forward && cur <= 0) return;
    const leaf = forward ? cur : cur - 1;
    drag.current = { leaf, dir: forward ? 1 : -1, x0: e.clientX, t0: performance.now(), px: pageWidthPx(), moved: false, p: forward ? 0 : 1 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      leafRefs.current[d.leaf]?.setAttribute("data-drag", "");
      if (d.leaf === 0) {
        bookRef.current?.setAttribute("data-drag", "");
        shadowRef.current?.setAttribute("data-drag", "");
      }
    }
    const t = Math.max(0, Math.min(1, (d.dir === 1 ? -dx : dx) / (d.px * 1.3)));
    d.p = d.dir === 1 ? t : 1 - t;
    setP(d.leaf, d.p);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const cur = kRef.current;
    if (!d.moved) return go(cur + d.dir); // a click turns one leaf
    const dt = Math.max(1, performance.now() - d.t0);
    const v = (e.clientX - d.x0) / dt; // px per ms; a flick completes the turn
    const progress = d.dir === 1 ? d.p : 1 - d.p;
    const flick = d.dir === 1 ? v < -0.5 : v > 0.5;
    go(progress > 0.35 || flick ? cur + d.dir : cur);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: L };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    }
  };

  const g = geometry(book);
  const vars = {
    "--ratio": g.ratio.toFixed(3),
    "--cover-paper": book.cover.paper,
    "--cover-ink": book.cover.ink,
    "--cover-accent": book.cover.accent,
    "--ob-L": L,
  } as CSSProperties;

  return (
    <div className="ob-wrap" style={vars}>
      <div
        className="ob"
        role="group"
        aria-roledescription="book"
        aria-label={`${book.title} by ${book.author}. Use the arrow keys or the buttons to turn pages.`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null;
          go(kRef.current);
        }}
        data-debug={debug ? "" : undefined}
        data-at={k === 0 ? "start" : k === L ? "end" : undefined}
      >
        <div ref={bookRef} className="ob__book" aria-hidden="true" style={{ "--ob-k": k } as CSSProperties}>
          <div ref={shadowRef} className="ob__shadow" />
          <div className="ob__stack ob__stack--left">
            <span className="ob__edge ob__edge--bottom" />
            <span className="ob__edge ob__edge--fore" />
          </div>
          <div className="ob__stack ob__stack--right">
            <span className="ob__edge ob__edge--bottom" />
            <span className="ob__edge ob__edge--fore" />
          </div>
          <div className="ob__base">
            <Endpaper book={book} side="recto" />
          </div>
          {leaves.map((leaf, i) => (
            <div
              key={`${book.slug}-${i}`}
              ref={(el) => {
                leafRefs.current[i] = el;
              }}
              className="ob__leaf"
              data-rigid={leaf.rigid ? "" : undefined}
              style={{ "--ob-i": i, "--ob-step": leaf.rigid ? 0 : 1 / (STRIPS - 1) } as CSSProperties}
            >
              <div className="ob__cast" />
              <div className="ob__hinge">
                {/* At rest a paper leaf is one flat plane (no strip seams); the strips take over while it turns. */}
                {!leaf.rigid && (
                  <>
                    <div className="ob__flat ob__face ob__face--front">
                      <div className="ob__content">{leaf.front}</div>
                    </div>
                    <div className="ob__flat ob__face ob__face--back">
                      <div className="ob__content">{leaf.back}</div>
                    </div>
                  </>
                )}
                <Strips n={leaf.rigid ? 1 : STRIPS} front={leaf.front} back={leaf.back} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ob-controls">
        <button type="button" className="ob-btn" onClick={() => go(k - 1)} disabled={k === 0} aria-label="Previous pages">
          ←
        </button>
        <p className="ob-status" aria-live="polite">
          <span className="ob-status__n">
            {k + 1}/{L + 1}
          </span>{" "}
          {spreads[k]}
        </p>
        <button type="button" className="ob-btn" onClick={() => go(k + 1)} disabled={k === L} aria-label="Next pages">
          →
        </button>
      </div>
      <div className="ob-tools">
        <button type="button" className="ob-link" onClick={() => go(0)} disabled={k === 0}>
          Close the book
        </button>
        <label className="ob-check">
          <input type="checkbox" checked={debug} onChange={(e) => setDebug(e.target.checked)} /> Show how it works
        </label>
      </div>
    </div>
  );
}

/**
 * A leaf as a chain of nested strips. Each strip shows its slice of the recto
 * (front) and verso (back); nesting means each joint's small rotation adds up
 * along the chain, which reads as a curve.
 */
function Strips({ n, front, back }: { n: number; front: ReactNode; back: ReactNode }) {
  let inner: ReactNode = null;
  for (let s = n - 1; s >= 0; s--) {
    inner = (
      <div className="ob__strip" style={{ "--ob-s": s, "--ob-n": n } as CSSProperties}>
        <div className="ob__face ob__face--front">
          <div className="ob__content" style={{ left: `calc(var(--pw) / ${n} * ${-s})` }}>
            {front}
          </div>
        </div>
        <div className="ob__face ob__face--back">
          <div className="ob__content" style={{ left: `calc(var(--pw) / ${n} * ${s + 1} - var(--pw))` }}>
            {back}
          </div>
        </div>
        {inner}
      </div>
    );
  }
  return inner;
}

/* ───────────── Pages ───────────── */

function makeLeaves(book: LabBook): Leaf[] {
  return [
    {
      rigid: true,
      front: <CoverFace book={book} />,
      back: <Endpaper book={book} side="verso" />,
    },
    {
      front: (
        <Page side="recto">
          <p lang={book.titleLang} className="ob-pg__halftitle">
            {book.title}
          </p>
        </Page>
      ),
      back: (
        <Page side="verso" className="ob-pg--end">
          <p className="ob-pg__small">
            <span className="ob-pg__caps">Marigo · Look inside</span>
            <br />
            These pages are placeholders. In the shop, excerpts would come from the publisher, with permission.
          </p>
        </Page>
      ),
    },
    {
      front: (
        <Page side="recto" className="ob-pg--title">
          <p className="ob-pg__caps">{book.author}</p>
          <p lang={book.titleLang} className="ob-pg__title">
            {book.title}
          </p>
          <span className="ob-pg__rule" />
          <p className="ob-pg__form">{book.form}</p>
          <p className="ob-pg__imprint">MARIGO</p>
        </Page>
      ),
      back: (
        <Page side="verso" className="ob-pg--end">
          <p className="ob-pg__caps">From the Marigo catalogue</p>
          <dl className="ob-pg__dl">
            <dt>Title</dt>
            <dd lang={book.titleLang}>{book.title}</dd>
            <dt>Language</dt>
            <dd>{langLabel[book.titleLang]}</dd>
            <dt>Author</dt>
            <dd>{book.author}</dd>
            <dt>Form</dt>
            <dd>{book.form}</dd>
            <dt>Shelf</dt>
            <dd>
              {originLabel[book.origin]} · {book.era === "classic" ? "Classic" : "Contemporary"}
            </dd>
          </dl>
          <p className="ob-pg__small">Sample data, pending verification.</p>
        </Page>
      ),
    },
    {
      front: (
        <Page side="recto" folio={1}>
          <p className="ob-pg__chapter">I</p>
          <Greek seed={3} paras={[5, 7, 4]} />
        </Page>
      ),
      back: (
        <Page side="verso" folio={2}>
          <Greek seed={7} paras={[6, 9, 3, 6]} />
        </Page>
      ),
    },
    {
      front: (
        <Page side="recto" folio={3}>
          <Greek seed={11} paras={[8, 4, 7, 5]} />
        </Page>
      ),
      back: (
        <Page side="verso" className="ob-pg--end">
          <p className="ob-pg__fin">The sample ends here.</p>
          <p className="ob-pg__small">Close the book, or turn back.</p>
        </Page>
      ),
    },
  ];
}

function Page({ side, folio, className = "", children }: { side: "recto" | "verso"; folio?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`ob-pg ob-pg--${side} ${className}`}>
      <div className="ob-pg__body">{children}</div>
      {folio !== undefined && <span className="ob-pg__folio">{folio}</span>}
    </div>
  );
}

/** Greeked text: grey lines standing in for real excerpts. Deterministic. */
function Greek({ seed, paras }: { seed: number; paras: number[] }) {
  return (
    <div className="ob-greek">
      {paras.map((lines, i) => (
        <span key={i} className="ob-greek__p" style={{ "--lines": lines, "--last": `${38 + ((seed * 17 + i * 29) % 52)}%` } as CSSProperties} />
      ))}
    </div>
  );
}

function CoverFace({ book }: { book: LabBook }) {
  return (
    <div className="ob-cover">
      {book.coverImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- prototype: generated art at an arbitrary ratio
        <img src={book.coverImage.src} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <GeneratedCover book={book} />
      )}
    </div>
  );
}

/** Patterned endpaper from the cover's own motif and colours. */
function Endpaper({ book, side }: { book: LabBook; side: "recto" | "verso" }) {
  return (
    <div className="ob-endpaper" data-side={side}>
      {Array.from({ length: 24 }, (_, i) => (
        <Motif key={i} motif={book.cover.motif} />
      ))}
    </div>
  );
}

/** Lab wrapper: choose which sample book to open. */
export function OpenBookPicker({ books }: { books: LabBook[] }) {
  const [slug, setSlug] = useState(books[0].slug);
  const book = books.find((b) => b.slug === slug) ?? books[0];
  return (
    <div>
      <fieldset className="ob-pick">
        <legend className="sr-only">Book to open</legend>
        {books.map((b) => (
          <label key={b.slug} className="ob-pick__opt">
            <input type="radio" name="ob-book" value={b.slug} checked={b.slug === slug} onChange={() => setSlug(b.slug)} />
            <span lang={b.titleLang}>{b.title}</span>
          </label>
        ))}
      </fieldset>
      {/* Keyed: a newly chosen book starts closed. */}
      <OpenBook key={book.slug} book={book} />
    </div>
  );
}
