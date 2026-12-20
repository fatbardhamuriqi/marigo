import type { CSSProperties } from "react";
import { en } from "@/i18n/dictionaries/en";
import { Book3D as LabBook3D } from "@/lab/components/Book3D";
import { Tilt as LabTilt } from "@/lab/components/Tilt";
import { getBook as getLabBook } from "@/lab/catalog";
import { Book3D } from "@/components/books/Book3D";
import { Tilt } from "@/components/books/Tilt";
import { catalog, getBook } from "@/content/catalog";
import { Shelf } from "@/components/shelf/Shelf";

export const metadata = { title: "M003 parity" };

const poses: { label: string; pose: Record<string, string> }[] = [
  { label: "Three-quarter", pose: { "--ry": "-28deg" } },
  { label: "Spine out", pose: { "--ry": "90deg" } },
  { label: "Lifted", pose: { "--ry": "-18deg", "--lift": "1" } },
];
const slugs = ["pallati-i-endrrave", "lum-lumi", "shkelqimi-dhe-renia-e-shokut-zylo"];

/**
 * M003 step 1 check: the production Book3D (src/components/books) against the lab
 * reference (src/lab). Each pair should look identical. Lab only; removed with the lab.
 */
export default function Parity() {
  return (
    <div className="mx-auto max-w-page px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-serif text-heading">M003 parity: lab vs production book</h1>
      <p className="mt-3 max-w-2xl text-muted">Each row shows the lab book (left of each pair) and the production component (right). They should match.</p>
      {slugs.map((slug) => (
        <section key={slug} className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
          {poses.map(({ label, pose }) => (
            <div key={label} className="flex flex-col items-center gap-4">
              <div className="grid w-full grid-cols-2 place-items-center">
                <LabTilt max={10} className="grid h-64 w-full place-items-center [perspective:1200px]" style={pose as CSSProperties}>
                  <LabBook3D book={getLabBook(slug)!} width="110px" />
                </LabTilt>
                <Tilt max={10} className="grid h-64 w-full place-items-center [perspective:1200px]" style={pose as CSSProperties}>
                  <Book3D book={getBook(slug)!} width="110px" />
                </Tilt>
              </div>
              <span className="text-sm text-muted">
                {label} · lab | production
              </span>
            </div>
          ))}
        </section>
      ))}

      {/* AC2-17: the production shelf with all 17 sample books. */}
      <section className="mt-16 border-t border-border pt-8" aria-label="Shelf with 17 books">
        <Shelf
          curations={[{ id: "all", label: "All samples", short: "All", note: "Every sample title (lab test, AC2-17).", slugs: catalog.map((b) => b.slug) }]}
          labels={{ ...en.home.shelf, sampleNotice: "Lab test.", open: en.book.open, lookInside: en.lookInside }}
          header={<h2 className="mx-auto max-w-page px-8 font-serif text-title">Shelf with 17 books</h2>}
        />
      </section>
    </div>
  );
}
