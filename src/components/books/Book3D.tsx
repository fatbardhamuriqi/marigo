import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { geometry, type CatalogBook, type CoverMotif } from "@/content/catalog";
import styles from "./Book3D.module.css";

/**
 * A physical book built from catalogue data (Spec 002, "Physical book"): a front
 * cover (generated or an image), optional spine art, and proportions. Pure CSS 3D:
 * no WebGL, no per-book models, no client JavaScript. Server-safe.
 *
 * Decorative (aria-hidden): callers always render title and author as real text.
 * Pose is controlled by CSS custom properties on any ancestor (see Book3D.module.css).
 */
export function Book3D({
  book,
  width,
  shadow = true,
  className = "",
  style,
}: {
  book: CatalogBook;
  /** Any CSS length, e.g. "200px" or "clamp(140px, 16vw, 220px)". */
  width: string;
  shadow?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const g = geometry(book);
  const vars = {
    "--bw": `calc(${width} * ${g.scale.toFixed(3)})`,
    "--ratio": g.ratio.toFixed(3),
    "--depth": g.depth.toFixed(3),
    "--cover-paper": book.cover.paper,
    "--cover-ink": book.cover.ink,
    "--cover-accent": book.cover.accent,
    ...(book.coverImage ? { "--cover-image": `url("${book.coverImage.src}")` } : {}),
    ...style,
  } as CSSProperties;

  // Spines conventionally carry the surname only; long titles are set smaller.
  const spineFit = book.title.length > 24 ? 0.72 : book.title.length > 16 ? 0.86 : 1;

  return (
    <div className={`${styles.root} ${className}`} style={vars} aria-hidden="true" data-image={book.coverImage ? "" : undefined}>
      {shadow && <div className={styles.shadow} />}
      <div className={styles.body}>
        <div className={`${styles.face} ${styles.back}`} />
        <div className={`${styles.face} ${styles.pages} ${styles.pagesFore}`} />
        <div className={`${styles.face} ${styles.pages} ${styles.pagesTop}`} />
        <div className={`${styles.face} ${styles.pages} ${styles.pagesBottom}`} />
        <div
          className={`${styles.face} ${styles.spine}`}
          style={book.spineImage ? { backgroundImage: `url("${book.spineImage.src}")`, backgroundSize: "100% 100%" } : undefined}
        >
          <span className={styles.spineBand} />
          <span lang={book.titleLang} className={styles.spineTitle} style={{ "--spine-fit": spineFit } as CSSProperties}>
            {book.title}
          </span>
          <span className={styles.spineAuthor}>{book.author.split(" ").at(-1)}</span>
          <span className={styles.spineBand} />
        </div>
        <div className={`${styles.face} ${styles.front}`}>
          {book.coverImage ? (
            <Image src={book.coverImage.src} alt="" fill sizes="(min-width: 1024px) 260px, 40vw" className="object-cover" />
          ) : (
            <GeneratedCover book={book} />
          )}
          <span className={styles.sheen} />
        </div>
      </div>
    </div>
  );
}

/** Generated typographic cover with the book's motif (R-HP-20, D14). */
export function GeneratedCover({ book }: { book: CatalogBook }) {
  return (
    <div className={styles.cover}>
      <span className={styles.coverFrame} />
      <span className={styles.coverAuthor}>{book.author}</span>
      <Motif motif={book.cover.motif} />
      <span lang={book.titleLang} className={styles.coverTitle}>
        {book.title}
      </span>
    </div>
  );
}

/** Original geometric motifs (generated for the prototype, R-HP-20). */
export function Motif({ motif }: { motif: CoverMotif }) {
  const ink = "var(--cover-ink)";
  const acc = "var(--cover-accent)";
  const shapes: Record<CoverMotif, ReactNode> = {
    arches: (
      <g fill="none" strokeWidth="2.4">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${18 + i * 8} 100 V${52 + i * 6} a${32 - i * 8} ${32 - i * 8} 0 0 1 ${64 - i * 16} 0 V100`} stroke={i % 2 ? ink : acc} />
        ))}
      </g>
    ),
    sun: (
      <g>
        <circle cx="50" cy="50" r="20" fill={acc} />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <line key={i} x1={50 + Math.cos(a) * 27} y1={50 + Math.sin(a) * 27} x2={50 + Math.cos(a) * (i % 2 ? 36 : 44)} y2={50 + Math.sin(a) * (i % 2 ? 36 : 44)} stroke={ink} strokeWidth="2" strokeLinecap="round" />;
        })}
      </g>
    ),
    bands: (
      <g>
        {[6, 3, 10, 2, 5, 14].reduce<{ y: number; els: ReactNode[] }>(
          (acc2, h, i) => ({ y: acc2.y + h + 6, els: [...acc2.els, <rect key={i} x="4" y={acc2.y} width="92" height={h} fill={i % 2 ? ink : acc} opacity={i % 3 === 2 ? 0.55 : 1} />] }),
          { y: 12, els: [] },
        ).els}
      </g>
    ),
    stones: (
      <g>
        {[0, 1, 2, 3, 4].flatMap((row) =>
          [0, 1, 2].map((col) => {
            const w = 26 + ((row * 7 + col * 5) % 9);
            const x = 6 + col * 30 + (row % 2 ? 8 : 0) - (col === 2 && row % 2 ? 10 : 0);
            return <rect key={`${row}-${col}`} x={x} y={10 + row * 17} width={w} height="13" rx="4" fill={(row + col) % 3 ? acc : ink} opacity={(row + col) % 2 ? 0.9 : 0.6} />;
          }),
        )}
      </g>
    ),
    weave: (
      <g>
        {[0, 1, 2, 3].flatMap((r) =>
          [0, 1, 2, 3].map((col) => (
            <path key={`${r}-${col}`} d={`M${12 + col * 25} ${12 + r * 25} l12 12 -12 12 -12 -12z`} fill={(r + col) % 2 ? acc : "none"} stroke={ink} strokeWidth="1.6" />
          )),
        )}
      </g>
    ),
    horizon: (
      <g>
        <circle cx="50" cy="62" r="30" fill={acc} />
        <rect x="0" y="62" width="100" height="40" fill="var(--cover-paper)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={14 + i * 3} x2={86 - i * 3} y1={68 + i * 7} y2={68 + i * 7} stroke={ink} strokeWidth="1.8" />
        ))}
      </g>
    ),
    moon: (
      <g>
        {/* Crescent: the inner arc (r 40) must exceed half the 60-unit chord, or it collapses onto the outer arc. */}
        <path d="M58 20a30 30 0 1 0 0 60a40 40 0 0 1 0-60z" fill={acc} />
        {[
          [78, 26],
          [84, 52],
          [70, 76],
          [22, 18],
          [16, 70],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 2 ? 1.6 : 2.4} fill={ink} />
        ))}
      </g>
    ),
    lattice: (
      <g>
        {Array.from({ length: 36 }, (_, i) => {
          const x = 12 + (i % 6) * 15.2;
          const y = 12 + Math.floor(i / 6) * 15.2;
          return <circle key={i} cx={x} cy={y} r={(i * 7) % 5 === 0 ? 5.5 : 3} fill={(i * 7) % 5 === 0 ? acc : ink} opacity={(i * 7) % 5 === 0 ? 1 : 0.7} />;
        })}
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 100 100" className={styles.coverMotif} aria-hidden="true">
      {shapes[motif]}
    </svg>
  );
}
