"use client";

import Link from "next/link";
import { lazy, Suspense, useEffect, useEffectEvent, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { booksFor, catalog, formLabel, geometry, originLabel, type CatalogBook } from "@/content/catalog";
import type { Curation } from "@/content/curations";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { paths } from "@/i18n/paths";
import { plural, type PluralForms } from "@/i18n/format";
import { useLang } from "@/i18n/useLang";
import { MorphBook, useMorph } from "../book/BookLink";
import { LEAVES } from "../openbook/spreads";
import { Book3D } from "../books/Book3D";
import { SHELF_CURATION_EVENT } from "./events";
import styles from "./Shelf.module.css";

/** The open book loads the first time a book is opened (or when the pointer nears the shelf). */
const OpenBook = lazy(() => import("../openbook/OpenBook"));
const preloadOpenBook = () => void import("../openbook/OpenBook");

/**
 * The open book's page (leaves turned), kept outside React state so turning a
 * page re-renders only the book and its controls, never the whole shelf.
 */
type PageStore = { get: () => number; set: (n: number) => void; subscribe: (fn: () => void) => () => void };
const createPageStore = (): PageStore => {
  let value = 0;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set: (n) => {
      if (n === value) return;
      value = n;
      listeners.forEach((fn) => fn());
    },
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
};
const usePage = (store: PageStore) => useSyncExternalStore(store.subscribe, store.get, () => 0);

/** Look inside's page-turn duration, from the motion tokens (--dur-3 + --dur-1). */
const turnMs = () => {
  const css = getComputedStyle(document.documentElement);
  return parseFloat(css.getPropertyValue("--dur-3")) + parseFloat(css.getPropertyValue("--dur-1"));
};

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
 * - Look inside (Spec 003, D35): choosing a book on the shelf takes it down and
 *   opens it right there; its neighbours move further aside (translateX). Pages
 *   turn on the book (drag, click, arrow keys) or with the page controls below;
 *   "Close the book" or Escape closes it. The previous/next book arrows keep a
 *   book open if one is. The open book's code loads lazily.
 * - "Open the book →" and the list's titles link to book pages (Spec 003, RB-3).
 *   The book that link opens carries the morph name (useMorph).
 * - `/?shelf=<id>#shelf` opens that curation (book pages link here). Read on the
 *   client, so `/` stays static; re-read when a kept-alive homepage is shown again.
 */
export function Shelf({
  curations,
  header,
  labels,
  bookWidth = "clamp(132px, 13vw, 184px)",
}: {
  curations: Curation[];
  header: ReactNode;
  /** Every word the shelf shows, in the page's language (Spec 006). */
  labels: {
    viewAsList: string;
    sampleNotice: string;
    curations: string;
    previousBook: string;
    nextBook: string;
    /** The tab's book count, read aloud. */
    count: PluralForms;
    open: string;
    lookInside: Dictionary["lookInside"];
  };
  bookWidth?: string;
}) {
  const lang = useLang();
  const [curationId, setCurationId] = useState(curations[0].id);
  const [selected, setSelected] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const [asList, setAsList] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef({ x: 0, left: 0, moved: false, active: false });
  const interacted = useRef(false);
  const morph = useMorph();
  const [opened, setOpened] = useState<string | null>(null);
  // Look inside: which book lies open on the shelf, and how many leaves are turned.
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [pages] = useState(createPageStore);
  const closing = useRef(0);

  const curation = curations.find((c) => c.id === curationId) ?? curations[0];
  const books = booksFor(curation.slugs);
  const current = books[selected];

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shutNow = () => {
    window.clearTimeout(closing.current);
    setOpenSlug(null);
    pages.set(0);
  };

  const switchTo = (id: string) => {
    shutNow();
    setCurationId(id);
    setSelected(0);
    setFocusIndex(0);
    scroller.current?.scrollTo({ left: 0 });
  };

  // Another island (the category index) can open a curation.
  const onCurationRequest = useEffectEvent((id: string) => {
    if (curations.some((c) => c.id === id)) switchTo(id);
  });
  useEffect(() => {
    const onRequest = (e: Event) => onCurationRequest((e as CustomEvent<string>).detail);
    window.addEventListener(SHELF_CURATION_EVENT, onRequest);
    return () => window.removeEventListener(SHELF_CURATION_EVENT, onRequest);
  }, []);

  // A curation asked for in the address (from a book page). Only switch when it
  // differs, so returning to an already-open curation keeps the chosen book.
  const applyAddress = useEffectEvent(() => {
    const id = new URLSearchParams(window.location.search).get("shelf");
    if (id && id !== curationId && curations.some((c) => c.id === id)) switchTo(id);
  });
  useEffect(() => {
    const frame = requestAnimationFrame(() => applyAddress());
    return () => cancelAnimationFrame(frame);
  }, []);

  // Keep the chosen book centred. Layout never changes on selection, so the target is exact.
  useEffect(() => {
    if (!interacted.current) return;
    const el = items.current[selected]?.parentElement;
    const sc = scroller.current;
    if (!el || !sc) return;
    sc.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - sc.clientWidth / 2, behavior: reduced() ? "auto" : "smooth" });
  }, [selected, curationId]);

  /** Select a book; `open` lays it open on the shelf at its first spread. */
  const choose = (i: number, open = true) => {
    interacted.current = true;
    setSelected(i);
    setFocusIndex(i);
    if (!open) return shutNow();
    window.clearTimeout(closing.current);
    setOpenSlug(books[i].slug);
    pages.set(1);
  };

  /** Close the cover, then take the open book away once it has shut. */
  const closeBook = (focusSpine: boolean) => {
    pages.set(0);
    window.clearTimeout(closing.current);
    closing.current = window.setTimeout(() => setOpenSlug(null), reduced() ? 0 : turnMs());
    if (focusSpine) items.current[selected]?.focus();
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
  const isOpen = !!current && openSlug === current.slug;
  // Neighbours part to clear the chosen book: its cover when taken down, the whole
  // open spread (two pages) plus 2.5rem either side when it lies open.
  const part = g ? (isOpen ? 2 * g.scale - g.scale * g.depth : g.scale * (1 - g.depth)) : 0;
  const partGap = isOpen ? "5rem" : "2.5rem";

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
        <div role="tablist" aria-label={labels.curations} className={styles.tabs}>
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
                <span className="sr-only">, {plural(lang, c.slugs.length, labels.count)}</span>
                <span aria-hidden="true">{c.slugs.length}</span>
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
                <Link href={paths.book(lang, b.slug)} prefetch transitionTypes={["nav-forward"]} lang={b.titleLang} className={styles.listTitle}>
                  {b.title}
                </Link>
                <span className="text-muted">{b.author}</span>
                <span className={styles.listForm}>{formLabel[b.form][lang]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <div
              ref={scroller}
              className={styles.viewport}
              onPointerEnter={preloadOpenBook}
              onFocusCapture={preloadOpenBook}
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
                style={{ "--open": `calc(${bookWidth} * ${part.toFixed(3)} + ${partGap})` } as CSSProperties}
              >
                {books.map((b, i) => {
                  const bg = geometry(b);
                  return (
                    <li
                      key={b.slug}
                      className={styles.slot}
                      data-side={i < selected ? "before" : i > selected ? "after" : "current"}
                      data-open={openSlug === b.slug ? "" : undefined}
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
                        aria-expanded={openSlug === b.slug}
                        onKeyDown={(e) => onSpineKey(e, i)}
                        onFocus={() => setFocusIndex(i)}
                      >
                        <span className="sr-only">
                          <span lang={b.titleLang}>{b.title}</span>, {b.author}
                        </span>
                        <MorphBook slug={b.slug} armed={morph.armed && opened === b.slug}>
                          <Book3D book={b} width={bookWidth} className={styles.book} />
                        </MorphBook>
                      </button>
                      {openSlug === b.slug && (
                        <div className={styles.openBook} style={{ "--pw": `calc(${bookWidth} * ${bg.scale.toFixed(3)})` } as CSSProperties}>
                          <Suspense fallback={null}>
                            <OpenOnShelf store={pages} book={b} labels={labels.lookInside} onEscape={() => closeBook(true)} pageWidth={`calc(${bookWidth} * ${bg.scale.toFixed(3)})`} />
                          </Suspense>
                        </div>
                      )}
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
                      {formLabel[current.form][lang]} · {originLabel[current.origin][lang]} · {curation.label}
                    </p>
                    <p lang={current.titleLang} className={styles.title}>
                      {current.title}
                    </p>
                    <p className="mt-1.5 text-muted">{current.author}</p>
                  </>
                )}
              </div>
              {current && (
                <div className={styles.actions}>
                  {isOpen && (
                    <PageControls store={pages} labels={labels.lookInside} onClose={() => closeBook(true)} />
                  )}
                  <Link
                    href={paths.book(lang, current.slug)}
                    prefetch
                    transitionTypes={["nav-forward"]}
                    onClick={() => {
                      // The book flies from where it stands, so put it back on the shelf first.
                      shutNow();
                      setOpened(current.slug);
                      morph.arm();
                    }}
                    className={styles.open}
                  >
                    {labels.open}
                    <span className="sr-only">
                      : <span lang={current.titleLang}>{current.title}</span>
                    </span>
                    <span aria-hidden="true" className={styles.openArrow}>
                      →
                    </span>
                  </Link>
                  {isOpen && <p className={styles.pageNote}>{labels.lookInside.note}</p>}
                </div>
              )}
              <div className={styles.controls}>
                <span className={styles.counter} aria-hidden="true">
                  {String(selected + 1).padStart(2, "0")} / {String(books.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className={styles.arrow}
                  onClick={() => choose(Math.max(selected - 1, 0), openSlug !== null)}
                  disabled={selected === 0}
                  aria-label={labels.previousBook}
                >
                  ←
                </button>
                <button
                  type="button"
                  className={styles.arrow}
                  onClick={() => choose(Math.min(selected + 1, books.length - 1), openSlug !== null)}
                  disabled={selected === books.length - 1}
                  aria-label={labels.nextBook}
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

/** The open book on the shelf; the only part that re-renders when a page turns. */
function OpenOnShelf({
  store,
  book,
  labels,
  onEscape,
  pageWidth,
}: {
  store: PageStore;
  book: CatalogBook;
  labels: Dictionary["lookInside"];
  onEscape: () => void;
  pageWidth: string;
}) {
  const k = usePage(store);
  const lang = useLang();
  return <OpenBook book={book} lang={lang} labels={labels} k={k} onTurn={store.set} onEscape={onEscape} pageWidth={pageWidth} />;
}

/** Previous and next pages, the spread being shown, and "Close the book". */
function PageControls({
  store,
  labels,
  onClose,
}: {
  store: PageStore;
  labels: Dictionary["lookInside"];
  onClose: () => void;
}) {
  const k = usePage(store);
  return (
    <div className={styles.pages} role="group" aria-label={labels.group}>
      <button type="button" className={styles.pageBtn} onClick={() => store.set(Math.max(0, k - 1))} disabled={k === 0} aria-label={labels.previous}>
        ←
      </button>
      <p className={styles.pageStatus} aria-live="polite">
        <span className={styles.pageCount}>
          {k + 1}/{LEAVES + 1}
        </span>{" "}
        {labels.spreads[k]}
      </p>
      <button type="button" className={styles.pageBtn} onClick={() => store.set(Math.min(LEAVES, k + 1))} disabled={k === LEAVES} aria-label={labels.next}>
        →
      </button>
      <button type="button" className={styles.closeBook} onClick={onClose}>
        {labels.close}
      </button>
    </div>
  );
}
