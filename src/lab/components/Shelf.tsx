"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition, type CSSProperties, type KeyboardEvent } from "react";
import { booksFor, geometry, originLabel, type Curation } from "../catalog";
import { Book3D } from "./Book3D";

/**
 * THE MARIGO SHELF — signature interaction (Level 3).
 *
 * - Spines stand on a shelf; choosing one pulls it forward and turns it to its cover.
 * - Native horizontal scrolling (touch swipe, trackpad, shift+wheel) — vertical
 *   page scroll is never captured. Mouse users can also drag the shelf.
 * - Keyboard: Tab into the shelf, ←/→/Home/End move between spines, Enter/Space
 *   takes the book out. Curations are tabs. Selection is announced politely.
 * - Only transforms animate; neighbours part with translateX, so nothing re-lays out.
 */
export function Shelf({ curations, bookWidth = "clamp(132px, 13vw, 184px)" }: { curations: Curation[]; bookWidth?: string }) {
  const [curationId, setCurationId] = useState(curations[0].id);
  const curation = curations.find((c) => c.id === curationId)!;
  const books = booksFor(curation.slugs);
  const [selected, setSelected] = useState(0);
  const [focusIndex, setFocusIndex] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef({ x: 0, left: 0, moved: false, active: false });
  const interacted = useRef(false);

  const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    const next = e.key === "ArrowRight" ? Math.min(i + 1, last) : e.key === "ArrowLeft" ? Math.max(i - 1, 0) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setFocusIndex(next);
    items.current[next]?.focus();
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + curations.length) % curations.length;
    switchTo(curations[n].id);
    document.getElementById(`shelf-tab-${curations[n].id}`)?.focus();
  };

  const switchTo = (id: string) => {
    setCurationId(id);
    setSelected(0);
    setFocusIndex(0);
    scroller.current?.scrollTo({ left: 0 });
  };

  const current = books[selected];
  const g = current ? geometry(current) : null;

  return (
    <div className="shelf" style={{ "--shelf-tint": current?.cover.paper } as CSSProperties}>
      <div role="tablist" aria-label="Curations" className="shelf__tabs">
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
            className="shelf__tab"
          >
            {c.label}
            <span className="shelf__count">{c.slugs.length}</span>
          </button>
        ))}
      </div>

      <div id="shelf-panel" role="tabpanel" aria-labelledby={`shelf-tab-${curationId}`}>
        <div
          ref={scroller}
          className="shelf__viewport"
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
          onPointerUp={() => {
            drag.current.active = false;
            delete scroller.current?.dataset.dragging;
          }}
          onPointerLeave={() => {
            drag.current.active = false;
            delete scroller.current?.dataset.dragging;
          }}
          onClickCapture={(e) => {
            if (drag.current.moved) {
              e.preventDefault();
              e.stopPropagation();
              drag.current.moved = false;
            }
          }}
        >
          <ul
            key={curationId}
            className="shelf__row"
            style={{ "--open": `calc(${bookWidth} * ${g ? (g.scale * (1 - g.depth)).toFixed(3) : 0} + 2.5rem)` } as CSSProperties}
          >
            {books.map((b, i) => (
              <li
                key={b.slug}
                className="shelf__slot"
                data-side={i < selected ? "before" : i > selected ? "after" : "current"}
                style={{ "--i": i, "--slot-w": `calc(${bookWidth} * ${(geometry(b).scale * geometry(b).depth).toFixed(3)})` } as CSSProperties}
              >
                <button
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  className="shelf__spine"
                  aria-pressed={i === selected}
                  aria-label={`${b.title}, ${b.author}`}
                  tabIndex={i === focusIndex ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => onSpineKey(e, i)}
                  onFocus={() => setFocusIndex(i)}
                >
                  {i === selected ? (
                    <ViewTransition name={`lab-book-${b.slug}`} share="lab-morph" default="none">
                      <span className="block">
                        <Book3D book={b} width={bookWidth} />
                      </span>
                    </ViewTransition>
                  ) : (
                    <Book3D book={b} width={bookWidth} />
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="shelf__plank" aria-hidden="true" />
        </div>

        <div className="shelf__meta">
          <div aria-live="polite" className="shelf__info" key={current?.slug}>
            {current && (
              <>
                <p className="shelf__eyebrow">
                  {current.form} · {originLabel[current.origin]} · {curation.label}
                </p>
                <p lang={current.titleLang} className="shelf__title">
                  {current.title}
                </p>
                <p className="shelf__author">{current.author}</p>
              </>
            )}
          </div>
          <div className="shelf__controls">
            <span className="shelf__counter" aria-hidden="true">
              {String(selected + 1).padStart(2, "0")} / {String(books.length).padStart(2, "0")}
            </span>
            <button type="button" className="shelf__arrow" onClick={() => choose(Math.max(selected - 1, 0))} disabled={selected === 0} aria-label="Previous book">
              ←
            </button>
            <button type="button" className="shelf__arrow" onClick={() => choose(Math.min(selected + 1, books.length - 1))} disabled={selected === books.length - 1} aria-label="Next book">
              →
            </button>
            {current && (
              <Link href={`/lab/books/${current.slug}`} prefetch transitionTypes={["nav-forward"]} className="shelf__open">
                Open the book <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
        <p className="shelf__note">{curation.note}</p>
      </div>
    </div>
  );
}
