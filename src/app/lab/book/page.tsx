import type { CSSProperties } from "react";
import { Book3D } from "@/lab/components/Book3D";
import { Tilt } from "@/lab/components/Tilt";
import { Turntable } from "@/lab/components/Turntable";
import { getBook, labBooks, stackOffsets, type LabBook } from "@/lab/catalog";

export const metadata = { title: "Physical book" };

const v = (o: Record<string, string | undefined>) => o as CSSProperties;

/** Stack books by their real (generated) thickness, so any set of books piles up correctly. */
function stackPoses(books: LabBook[], width = 150) {
  const offsets = stackOffsets(books);
  return books.map((book, i) => ({ book, y: offsets[i] * width, rz: [3, -4, 2, -2, 5][i % 5], x: [0, 8, -6, 4, -3][i % 5] }));
}

export default function BookLab() {
  const hero = getBook("pallati-i-endrrave")!;
  const imageBook = getBook("lum-lumi")!;
  const generatedBook = getBook("kronike-ne-gur")!;
  const stack = ["vargjet-e-lira", "prilli-i-thyer", "juvenilia", "free"].map((s) => getBook(s)!);

  return (
    <div className="bg-surface-light">
      <header className="mx-auto max-w-page px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <p className="text-eyebrow font-semibold text-accent uppercase">Prototype 1 · Signature object</p>
        <h1 className="mt-3 max-w-3xl font-serif text-heading">Books as physical objects</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted">
          One component builds a book from data: a cover (generated or an image), an optional spine, and proportions. Pure CSS 3D — no WebGL, no models, no
          dependency. Move the pointer over the book; tab to it with the keyboard.
        </p>
      </header>

      {/* Specimen */}
      <section aria-label="Specimen" className="mx-auto grid max-w-page items-center gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Tilt max={14} className="grid h-[34rem] place-items-center [perspective:1400px]" style={v({ "--ry": "-22deg", "--rx": "4deg", "--lift-z": "40px" })}>
          <a href="#poses" className="rounded-sm" aria-label={`${hero.title} by ${hero.author} — specimen`}>
            <Book3D book={hero} width="clamp(200px, 26vw, 300px)" />
          </a>
        </Tilt>
        <dl className="grid gap-5 text-[0.9375rem]">
          {[
            ["Faces", "Front, back, spine, fore-edge, head and tail — six planes in one transform-style: preserve-3d group."],
            ["Lighting", "A hinge crease and edge light baked into the cover; a soft-light sheen that follows the pointer."],
            ["Shadow", "A separate soft plane that follows the pose but not the lift, so lifting visibly separates book from surface."],
            ["Geometry", "Width from layout, height from the trim ratio, thickness from page count (generated here; supplied by the catalogue later)."],
            ["Cost", "Transforms and opacity only — composited, no layout or paint per frame. The pointer writes CSS variables, never React state."],
          ].map(([k, d]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-border pt-4">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Poses */}
      <section id="poses" aria-labelledby="poses-h" className="bg-background py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <h2 id="poses-h" className="font-serif text-heading">One object, every context</h2>
          <p className="mt-3 max-w-2xl text-muted">Same component, different custom properties. Any two poses interpolate, which is what makes shelf → hand → page transitions possible.</p>
          <ul className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Standing, three-quarter", pose: { "--ry": "-28deg" } },
              { label: "Spine out (shelf)", pose: { "--ry": "90deg" } },
              { label: "Lying on a table", pose: { "--rx": "64deg", "--rz": "-28deg", "--y": "30px" } },
              { label: "Leaning", pose: { "--rz": "-9deg", "--ry": "-14deg" } },
            ].map(({ label, pose }) => (
              <li key={label} className="flex flex-col items-center gap-6">
                <Tilt max={10} className="grid h-72 w-full place-items-center [perspective:1200px]" style={v(pose)}>
                  <Book3D book={generatedBook} width="150px" />
                </Tilt>
                <span className="text-sm text-muted">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-20 grid items-end gap-16 lg:grid-cols-2">
            <div className="flex flex-col items-center gap-6">
              <div className="relative grid h-80 w-full place-items-center [perspective:1400px]">
                {stackPoses(stack).map(({ book: b, y, rz, x }, i) => (
                  <div key={b.slug} className="absolute" style={v({ "--rx": "76deg", "--rz": `${-90 + rz}deg`, "--y": `${y + 80}px`, "--x": `${x}px` })}>
                    <Book3D book={b} width="150px" shadow={i === 0} />
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted">A stack, composed from four books&apos; data</span>
            </div>
            <Turntable label={`Rotate “${imageBook.title}” — built from one front-cover image`}>
              <Book3D book={imageBook} width="190px" />
            </Turntable>
          </div>
        </div>
      </section>

      {/* Variety */}
      <section aria-labelledby="variety-h" className="py-24">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <h2 id="variety-h" className="font-serif text-heading">Scales to a catalogue</h2>
          <p className="mt-3 max-w-2xl text-muted">
            {labBooks.length} books, no per-book work. Proportions vary naturally; two use image covers, the rest generated covers. Hover any book.
          </p>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 lg:grid-cols-6">
            {labBooks.map((b) => (
              <li key={b.slug}>
                <Tilt max={12} className="grid h-60 place-items-end justify-center [perspective:1000px]" style={v({ "--ry": "-16deg" })}>
                  <Book3D book={b} width="118px" />
                </Tilt>
                <p lang={b.titleLang} className="mt-4 font-serif text-xl leading-tight">
                  {b.title}
                </p>
                <p className="text-sm text-muted">{b.author}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
