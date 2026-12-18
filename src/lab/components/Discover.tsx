"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { booksFor, type categories as Categories } from "../catalog";
import { Book3D } from "./Book3D";

type Category = Pick<(typeof Categories)[number], "id" | "label" | "slugs">;

/**
 * EXPLORE LITERATURE — typographic index (Level 2).
 * Desktop: the category under the pointer (or keyboard focus) summons a small fan of its
 * books that trails the pointer. Touch: no hover to imitate — the row crossing the middle
 * of the screen becomes active through a CSS scroll-driven animation, and its books are
 * shown inline. Every category is a plain, readable link either way.
 */
export function Discover({ categories, tone = "ink", unit = "titles" }: { categories: readonly Category[]; tone?: "ink" | "paper"; unit?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  const follow = () => {
    const p = pos.current;
    p.x += (p.tx - p.x) * 0.16;
    p.y += (p.ty - p.y) * 0.16;
    preview.current?.style.setProperty("translate", `${p.x}px ${p.y}px`);
    if (Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5) p.raf = requestAnimationFrame(follow);
    else p.raf = 0;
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

  const current = categories.find((c) => c.id === active);

  return (
    <div
      className={`disc disc--${tone}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        moveTo(e.clientX - r.left + 28, e.clientY - r.top - 120);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ol className="disc__list" data-active={active ? "" : undefined}>
        {categories.map((c, i) => (
          <li key={c.id} className="disc__row" data-on={active === c.id ? "" : undefined}>
            <Link
              href="/lab/shelf"
              className="disc__link"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.id)}
              onFocus={(e) => {
                setActive(c.id);
                const row = e.currentTarget.getBoundingClientRect();
                const host = e.currentTarget.closest(".disc")!.getBoundingClientRect();
                moveTo(Math.min(row.right - host.left - 260, host.width - 300), row.top - host.top - 110, true);
              }}
              onBlur={() => setActive(null)}
            >
              <span className="disc__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="disc__label">{c.label}</span>
              <span className="disc__count">
                {c.slugs.length} {c.slugs.length === 1 ? unit.replace(/s$/, "") : unit}
              </span>
            </Link>
            {/* Touch / narrow screens: books shown inline, revealed as the row crosses the centre. */}
            <div className="disc__inline" aria-hidden="true">
              {booksFor(c.slugs.slice(0, 4)).map((b, j) => (
                <div key={b.slug} style={{ "--j": j } as CSSProperties}>
                  <Book3D book={b} width="64px" shadow={false} />
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div ref={preview} className="disc__preview" data-visible={current ? "" : undefined} aria-hidden="true">
        {current && (
          <div key={current.id} className="disc__fan">
            {booksFor(current.slugs.slice(0, 3)).map((b, j) => (
              <div key={b.slug} className="disc__fan-item" style={{ "--j": j, "--n": Math.min(3, current.slugs.length) } as CSSProperties}>
                <Book3D book={b} width="128px" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
