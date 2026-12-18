import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { getBook, stackOffsets, type LabBook } from "../catalog";
import { Book3D } from "./Book3D";
import { Tilt } from "./Tilt";

const css = (o: Record<string, string | number>) => o as CSSProperties;
const b = (slug: string) => getBook(slug)!;

/** Copy is the owner-supplied homepage copy (src/content/home.ts). */
const copy = {
  eyebrow: "Independent Albanian Bookstore · New York",
  body: "A carefully curated collection of Albanian literature, stories and voices that bring us closer to our language, our roots and each other.",
};

function Actions({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className="hero-actions">
      <Link href="/lab/shelf" className="hero-btn hero-btn--primary">
        Explore the collection
      </Link>
      <Link href="/lab/editorial" className={`hero-btn ${inverse ? "hero-btn--ghost-inverse" : "hero-btn--ghost"}`}>
        Our story
      </Link>
    </div>
  );
}

/**
 * HERO B — "TYPESET". Books are set into the headline like glyphs. They are
 * sized in em, so the composition scales with the type at every width with no
 * breakpoint choreography. The heading reads as plain text to assistive tech.
 */
export function HeroTypeset() {
  const inline = (book: LabBook, pose: Record<string, string>, delay: number, extra = "") => (
    <span aria-hidden="true" className={`ht-book ${extra}`} style={css({ "--d": `${delay}ms`, ...pose })}>
      <Book3D book={book} width="0.74em" />
    </span>
  );
  const stack = ["vargjet-e-lira", "juvenilia", "lum-lumi"].map(b);
  const offsets = stackOffsets(stack);

  return (
    <Tilt max={7} lift={false} className="ht">
      <div className="ht__inner">
        <p className="ht__eyebrow hero-rise" style={css({ "--d": "0ms" })}>
          {copy.eyebrow}
        </p>
        <h1 className="ht__title">
          <span className="ht__line hero-rise" style={css({ "--d": "60ms" })}>
            Stories {inline(b("pallati-i-endrrave"), { "--ry": "-24deg", "--rz": "4deg" }, 620)}
          </span>
          <span className="ht__line ht__line--indent hero-rise" style={css({ "--d": "160ms" })}>
            <span className="ht__word">worth</span> <em className="ht__word ht__word--2">bringing</em>
          </span>
          <span className="ht__line ht__line--end hero-rise" style={css({ "--d": "260ms" })}>
            <span aria-hidden="true" className="ht-stack">
              {stack.map((book, i) => {
                const pose = { "--rx": "90deg", "--rz": `${-90 + [2, -3, 1, -2][i]}deg`, "--y": `${(offsets[i] * 0.92).toFixed(4)}em`, "--x": `${[0, 0.05, -0.04, 0.03][i]}em` };
                return (
                  <span key={book.slug} className="ht-stack__item" style={css({ "--d": `${760 + i * 110}ms`, ...pose })}>
                    <Book3D book={book} width="0.92em" shadow={i === 0} />
                  </span>
                );
              })}
            </span>
            home.
          </span>
        </h1>
        <div className="ht__foot hero-rise" style={css({ "--d": "380ms" })}>
          <p className="ht__body">{copy.body}</p>
          <Actions />
        </div>
      </div>
    </Tilt>
  );
}

/**
 * HERO A — "READING TABLE". A still life of books at different depths. Each
 * layer answers the pointer and the scroll at its own rate, so the scene has
 * real parallax without WebGL.
 */
export function HeroTable() {
  const layer = (depth: number, children: ReactNode, style: Record<string, string>, delay: number) => (
    <div className="hta__layer" style={css({ "--depth": depth, "--d": `${delay}ms`, ...style })}>
      {children}
    </div>
  );
  const stack = ["kronike-ne-gur", "vallja-e-yjeve", "prilli-i-thyer", "oh"].map(b);
  const offsets = stackOffsets(stack);

  return (
    <Tilt max={5} lift={false} className="hta">
      <div className="hta__grid">
        <div className="hta__copy">
          <p className="ht__eyebrow hero-rise" style={css({ "--d": "0ms" })}>
            {copy.eyebrow}
          </p>
          <h1 className="hta__title">
            <span className="block hero-rise" style={css({ "--d": "80ms" })}>
              Stories worth
            </span>
            <span className="block hero-rise" style={css({ "--d": "180ms" })}>
              bringing <em>home.</em>
            </span>
          </h1>
          <p className="ht__body hero-rise" style={css({ "--d": "300ms" })}>
            {copy.body}
          </p>
          <div className="hero-rise" style={css({ "--d": "400ms" })}>
            <Actions />
          </div>
        </div>
        <div className="hta__scene" aria-hidden="true">
          <div className="hta__light" />
          {layer(
            0.5,
            <div className="hta__stack">
              {stack.map((book, i) => {
                const pose = { "--rx": "76deg", "--rz": `${-90 + [3, -4, 5, -2][i]}deg`, "--y": `calc(var(--u) * ${offsets[i].toFixed(4)})`, "--x": `calc(var(--u) * ${[0, 0.06, -0.05, 0.02][i]})` };
                return (
                  <div key={book.slug} className="absolute" style={css(pose)}>
                    <Book3D book={book} width="var(--u)" shadow={i === 0} />
                  </div>
                );
              })}
            </div>,
            { left: "54%", top: "56%" },
            520,
          )}
          {layer(1, <Book3D book={b("pallati-i-endrrave")} width="35cqi" />, { left: "12%", top: "6%", "--ry": "-20deg", "--rz": "-3deg" }, 340)}
          {layer(1.6, <Book3D book={b("free")} width="27cqi" />, { left: "40%", top: "58%", "--rx": "58deg", "--rz": "18deg" }, 700)}
        </div>
      </div>
    </Tilt>
  );
}
