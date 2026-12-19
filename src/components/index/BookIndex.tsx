"use client";

import { useRef, useState, type CSSProperties } from "react";
import { booksFor, type TitleLang } from "@/content/catalog";
import { Book3D } from "../books/Book3D";
import { requestShelfCuration } from "../shelf/events";
import styles from "./BookIndex.module.css";

export type IndexItem = {
  id: string;
  label: string;
  /** Visible count text, e.g. "10 titles". Never hover-only (AC2-34). */
  count: string;
  /** Book slugs shown in the fan (desktop) or inline (touch). */
  slugs: string[];
  /** Optional visible titles, e.g. an author's sample books. */
  titles?: { text: string; lang: TitleLang }[];
};

/**
 * Typographic index (Spec 002, sections 5 and 6; exception E-04).
 *
 * - Hover devices from 1024px: the row under the pointer speaks, the rest step
 *   back, and a small fan of its books follows the pointer. Keyboard focus on a
 *   category anchors the fan to the focused row.
 * - Touch and narrow screens: the row crossing the middle of the screen is
 *   emphasised and its books show inline, in space that is always reserved (CSS
 *   scroll-driven, transform and opacity only).
 * - `shelf` rows are links to #shelf that also ask the shelf to open the curation
 *   with the same id (AC2-11). Rows without it are not interactive.
 * - The pointer writes the fan position straight to the DOM; React state changes
 *   only when the active row changes.
 */
export function BookIndex({ items, tone, shelf = false }: { items: IndexItem[]; tone: "ink" | "paper"; shelf?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  const follow = () => {
    const p = pos.current;
    p.x += (p.tx - p.x) * 0.16;
    p.y += (p.ty - p.y) * 0.16;
    preview.current?.style.setProperty("translate", `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`);
    p.raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5 ? requestAnimationFrame(follow) : 0;
  };
  const moveTo = (x: number, y: number, instant = false) => {
    const p = pos.current;
    p.tx = x;
    p.ty = y;
    if (instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      p.x = x;
      p.y = y;
      preview.current?.style.setProperty("translate", `${x}px ${y}px`);
      return;
    }
    if (!p.raf) p.raf = requestAnimationFrame(follow);
  };

  const current = items.find((i) => i.id === active);

  return (
    <div
      className={`${styles.index} ${tone === "ink" ? styles.ink : styles.paper}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        moveTo(e.clientX - r.left + 28, e.clientY - r.top - 120);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ol className={styles.list} data-active={active ? "" : undefined}>
        {items.map((item, i) => {
          const inner = (
            <>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.count}>{item.count}</span>
              {item.titles && (
                <span className={styles.titles}>
                  {item.titles.map((t, j) => (
                    <span key={t.text}>
                      {j > 0 && <span aria-hidden="true"> · </span>}
                      <span lang={t.lang}>{t.text}</span>
                    </span>
                  ))}
                </span>
              )}
            </>
          );
          return (
            <li key={item.id} className={styles.row} data-on={active === item.id ? "" : undefined}>
              {shelf ? (
                <a
                  href="#shelf"
                  className={styles.link}
                  onClick={() => requestShelfCuration(item.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(item.id)}
                  onFocus={(e) => {
                    setActive(item.id);
                    const row = e.currentTarget.getBoundingClientRect();
                    const host = e.currentTarget.closest(`.${styles.index}`)!.getBoundingClientRect();
                    // Anchor left of the count, so the visible count text is never covered.
                    moveTo(Math.min(row.right - host.left - 440, host.width - 440), row.top - host.top - 110, true);
                  }}
                  onBlur={() => setActive(null)}
                >
                  {inner}
                </a>
              ) : (
                <div className={styles.link} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(item.id)}>
                  {inner}
                </div>
              )}
              {/* Touch and narrow screens: books inline, emphasised as the row crosses the centre. */}
              <div className={styles.inline} aria-hidden="true">
                {booksFor(item.slugs.slice(0, tone === "ink" ? 4 : 3)).map((b) => (
                  <div key={b.slug} className={styles.inlineBook}>
                    <Book3D book={b} width={tone === "ink" ? "64px" : "40px"} shadow={false} />
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      <div ref={preview} className={styles.preview} data-visible={current ? "" : undefined} aria-hidden="true">
        {current && (
          <div key={current.id} className={styles.fan}>
            {booksFor(current.slugs.slice(0, 3)).map((b, j) => (
              <div key={b.slug} className={styles.fanItem} style={{ "--j": j } as CSSProperties}>
                <Book3D book={b} width="128px" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
