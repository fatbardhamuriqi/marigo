"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { booksFor, catalog, geometry, originLabel, type Curation } from "@/content/catalog";
import { Book3D } from "../books/Book3D";
import { SHELF_CURATION_EVENT } from "./events";
import styles from "./Shelf.module.css";

/**
 * The Marigo Shelf (Spec 002, section 4; exception E-03). The page's one Level 3
 * experience.
 *
 * - Curations are a tablist (←/→ move and select). Spines are toggle buttons with
 *   roving tabindex (←/→/Home/End move, Enter/Space takes the book down).
 * - The chosen book comes forward and turns to its cover; neighbours part with
 *   translateX only, so selection never changes layout. The band tints toward the
 *   cover colour by cross-fading opacity layers.
 * - Native horizontal scrolling (touch, trackpad, Shift+wheel); vertical scrolling
 *   is never captured. Mouse drag scrolls, and a drag never selects.
 * - "View as list" shows the curation as a plain list (title, author, form).
 * - Without JavaScript, the server HTML shows the spines and the first book.
 * - No book links in v2 (D13).
 */
export function Shelf({
  curations,
  header,
  labels,
  bookWidth = "clamp(132px, 13vw, 184px)",
}: {
  curations: Curation[];
  header: ReactNode;
  labels: { viewAsList: string; sampleNotice: string };
  bookWidth?: string;
}) {
  const [curationId, setCurationId] = useState(curations[0].id);
  const [selected, setSelected] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const [asList, setAsList] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef({ x: 0, left: 0, moved: false, active: false });
  const interacted = useRef(false);

  const curation = curations.find((c) => c.id === curationId) ?? curations[0];
  const books = booksFor(curation.slugs);
  const current = books[selected];

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const switchTo = (id: string) => {
    setCurationId(id);
    setSelected(0);
    setFocusIndex(0);
    scroller.current?.scrollTo({ left: 0 });
  };

  // Another island (the category index) can open a curation.
  useEffect(() => {
    const onRequest = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (curations.some((c) => c.id === id)) switchTo(id);
    };
    window.addEventListener(SHELF_CURATION_EVENT, onRequest);
    return () => window.removeEventListener(SHELF_CURATION_EVENT, onRequest);
  }, [curations]);

  // Keep the chosen book centred. Layout never changes on selection, so the target is exact.
  useEffect(() => {
    if (!interacted.current) return;
    const el = items.current[selected]?.parentElement;
    const sc = scroller.current;
    if (!el || !sc) return;
    sc.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - sc.clientWidth / 2, behavior: reduced() ? "auto" : "smooth" });
  }, [selected, curationId]);

  const choose = (i: number) => {
    interacted.current = true;
    setSelected(i);
    setFocusIndex(i);
  };

  const onSpineKey = (e: KeyboardEvent, i: number) => {
    const last = books.length - 1;
    const keys: Record<string, number> = { ArrowRight: Math.min(i + 1, last), ArrowLeft: Math.max(i - 1, 0), Home: 0, End: last };
    if (!(e.key in keys)) return;
    e.preventDefault();
    setFocusIndex(keys[e.key]);
    items.current[keys[e.key]]?.focus();
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = curations[(i + dir + curations.length) % curations.length];
    switchTo(next.id);
    document.getElementById(`shelf-tab-${next.id}`)?.focus();
  };

  const endDrag = () => {
    drag.current.active = false;
    delete scroller.current?.dataset.dragging;
  };

  const g = current ? geometry(current) : null;

  return (
    <div className={styles.shelf}>
      {/* One tint layer per book; the chosen one fades in (opacity only). */}
      <div aria-hidden="true" className={styles.tints}>
        {catalog.map((b) => (
          <span
            key={b.slug}
            className={styles.tint}
            data-on={current?.slug === b.slug ? "" : undefined}
            style={{ "--tint": b.cover.paper } as CSSProperties}
          />
        ))}
      </div>

      {header}

      <div className={styles.bar}>
        <div role="tablist" aria-label="Curations" className={styles.tabs}>
          {curations.map((c, i) => (
            <button
              key={c.id}
              id={`shelf-tab-${c.id}`}
              role="tab"
              type="button"
              aria-selected={c.id === curationId}
              aria-controls="shelf-panel"
              tabIndex={c.id === curationId ? 0 : -1}
              onClick={() => switchTo(c.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={styles.tab}
            >
              {c.label}
              <span className={styles.count}>
                <span className="sr-only">, </span>
                {c.slugs.length}
                <span className="sr-only"> books</span>
              </span>
            </button>
          ))}
        </div>
        <button type="button" aria-pressed={asList} onClick={() => setAsList((v) => !v)} className={styles.listToggle}>
          {labels.viewAsList}
        </button>
      </div>

      <div id="shelf-panel" role="tabpanel" aria-labelledby={`shelf-tab-${curation.id}`}>
        {asList ? (
          <ul className={styles.list}>
            {books.map((b) => (
              <li key={b.slug} className={styles.listItem}>
                <span lang={b.titleLang} className={styles.listTitle}>
                  {b.title}
                </span>
                <span className="text-muted">{b.author}</span>
                <span className={styles.listForm}>{b.form}</span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <div
              ref={scroller}
              className={styles.viewport}
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse" || e.button !== 0) return;
                drag.current = { x: e.clientX, left: scroller.current!.scrollLeft, moved: false, active: true };
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!d.active) return;
                const dx = e.clientX - d.x;
                if (Math.abs(dx) > 4) {
                  d.moved = true;
                  scroller.current!.dataset.dragging = "";
                }
                if (d.moved) scroller.current!.scrollLeft = d.left - dx;
              }}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
              onClickCapture={(e) => {
                // A drag never selects a book.
                if (drag.current.moved) {
                  e.preventDefault();
                  e.stopPropagation();
                  drag.current.moved = false;
                }
              }}
            >
              <ul
                key={curation.id}
                className={styles.row}
                style={{ "--open": `calc(${bookWidth} * ${g ? (g.scale * (1 - g.depth)).toFixed(3) : 0} + 2.5rem)` } as CSSProperties}
              >
                {books.map((b, i) => {
                  const bg = geometry(b);
                  return (
                    <li
                      key={b.slug}
                      className={styles.slot}
                      data-side={i < selected ? "before" : i > selected ? "after" : "current"}
                      style={{ "--i": i, "--slot-w": `calc(${bookWidth} * ${(bg.scale * bg.depth).toFixed(3)})` } as CSSProperties}
                    >
                      <button
                        ref={(el) => {
                          items.current[i] = el;
                        }}
                        type="button"
                        className={styles.spine}
                        aria-pressed={i === selected}
                        tabIndex={i === focusIndex ? 0 : -1}
                        onClick={() => choose(i)}
                        onKeyDown={(e) => onSpineKey(e, i)}
                        onFocus={() => setFocusIndex(i)}
                      >
                        <span className="sr-only">
                          <span lang={b.titleLang}>{b.title}</span>, {b.author}
                        </span>
                        <Book3D book={b} width={bookWidth} className={styles.book} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={styles.meta}>
              <div aria-live="polite" className={styles.info} key={current?.slug}>
                {current && (
                  <>
                    <p className="text-eyebrow font-semibold text-accent uppercase">
                      {current.form} · {originLabel[current.origin]} · {curation.label}
                    </p>
                    <p lang={current.titleLang} className={styles.title}>
                      {current.title}
                    </p>
                    <p className="mt-1.5 text-muted">{current.author}</p>
                  </>
                )}
              </div>
              <div className={styles.controls}>
                <span className={styles.counter} aria-hidden="true">
                  {String(selected + 1).padStart(2, "0")} / {String(books.length).padStart(2, "0")}
                </span>
                <button type="button" className={styles.arrow} onClick={() => choose(Math.max(selected - 1, 0))} disabled={selected === 0} aria-label="Previous book">
                  ←
                </button>
                <button
                  type="button"
                  className={styles.arrow}
                  onClick={() => choose(Math.min(selected + 1, books.length - 1))}
                  disabled={selected === books.length - 1}
                  aria-label="Next book"
                >
                  →
                </button>
              </div>
            </div>
          </>
        )}

        <div className={styles.notes}>
          <p>{curation.note}</p>
          <p className="text-sm text-muted">{labels.sampleNotice}</p>
        </div>
      </div>
    </div>
  );
}
