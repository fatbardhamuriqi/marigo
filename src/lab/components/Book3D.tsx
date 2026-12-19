import type { CSSProperties, ReactNode } from "react";
import { geometry, type CoverMotif, type LabBook } from "../catalog";

/**
 * A physical book built from ordinary data: a front cover (generated or an
 * image), optional spine art, and proportions. Pure CSS 3D, no WebGL, no
 * per-book models. Decorative (aria-hidden): callers render title and author as
 * real text. Pose is controlled by CSS custom properties on any ancestor:
 * --x --y --z --rx --ry --rz (pose), --tilt-x --tilt-y --tx (pointer), --lift (0–1).
 */
export function Book3D({
  book,
  width,
  shadow = true,
  className = "",
  style,
}: {
  book: LabBook;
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

  return (
    <div
      className={`b3d ${className}`}
      style={vars}
      aria-hidden="true"
      data-image={book.coverImage ? "" : undefined}
      data-shadow={shadow ? undefined : "none"}
    >
      <div className="b3d__shadow" />
      <div className="b3d__body">
        <div className="b3d__face b3d__back" />
        <div className="b3d__face b3d__pages b3d__pages--fore" />
        <div className="b3d__face b3d__pages b3d__pages--top" />
        <div className="b3d__face b3d__pages b3d__pages--bottom" />
        <div className="b3d__face b3d__spine" style={book.spineImage ? { backgroundImage: `url("${book.spineImage.src}")`, backgroundSize: "100% 100%" } : undefined}>
          <span className="b3d__spine-band" />
          <span lang={book.titleLang} className="b3d__spine-title" style={{ "--spine-fit": book.title.length > 24 ? 0.72 : book.title.length > 16 ? 0.86 : 1 } as CSSProperties}>
            {book.title}
          </span>
          {/* Spines conventionally carry the surname only. */}
          <span className="b3d__spine-author">{book.author.split(" ").at(-1)}</span>
          <span className="b3d__spine-band" />
        </div>
        <div className="b3d__face b3d__front">
          {book.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- prototype: arbitrary-ratio art, letterboxed by the face
            <img src={book.coverImage.src} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <GeneratedCover book={book} />
          )}
          <span className="b3d__sheen" />
        </div>
      </div>
    </div>
  );
}

export function GeneratedCover({ book }: { book: LabBook }) {
  return (
    <div className="gcover">
      <span className="gcover__frame" />
      <span className="gcover__author">{book.author}</span>
      <Motif motif={book.cover.motif} />
      <span lang={book.titleLang} className="gcover__title">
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
    <svg viewBox="0 0 100 100" className="gcover__motif" aria-hidden="true">
      {shapes[motif]}
    </svg>
  );
}
