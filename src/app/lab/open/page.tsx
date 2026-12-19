import { OpenBookPicker } from "@/lab/components/OpenBook";
import { getBook } from "@/lab/catalog";

export const metadata = { title: "Open the book" };

const findings: [string, string[]][] = [
  [
    "Works",
    [
      "A rigid cover board and paper pages that curl: seven hinged strips per leaf, swapped for one flat plane at rest so no seams show.",
      "Drag, flick, click or arrow keys. Turn shadows, gutter shading and page edges follow the page.",
      "Reduced motion: pages change instantly.",
    ],
  ],
  [
    "Where CSS 3D stops",
    [
      "Only a cylindrical curl. A corner-led, diagonal curl needs a twisted surface; we tried it and the strips tore apart.",
      "Lighting is painted per strip, not computed. Facets show at strong curl on large screens.",
      "Each page is rendered eight times and restyled on the main thread: fine for a few spreads, not for a whole book.",
    ],
  ],
  [
    "Cost",
    [
      "60 fps for page turns and the cover, desktop and mobile, with the CPU slowed 4×.",
      "INP ≤ 56 ms, CLS 0, about 5.6 KB of gzipped JavaScript, no dependency.",
      "Verdict: enough for a “look inside” with sample spreads. A full reading experience would be the WebGL trigger in ADR 003.",
    ],
  ],
];

export default function OpenBookLab() {
  const books = ["pallati-i-endrrave", "lum-lumi", "vargjet-e-lira"].map((s) => getBook(s)!);
  return (
    <div className="bg-surface-light">
      <header className="mx-auto max-w-page px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <p className="text-eyebrow font-semibold text-accent uppercase">Exploration E1 · Look inside</p>
        <h1 className="mt-3 max-w-3xl font-serif text-heading">Open the book</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted">
          Drag a page, click either side, or use the arrow keys. The cover is a rigid board; paper pages bend as they turn. Still pure CSS 3D, still no
          dependency, so this is also a test of where CSS 3D stops.
        </p>
      </header>

      <section aria-label="Open book prototype" className="pb-16">
        <OpenBookPicker books={books} />
      </section>

      <section aria-labelledby="ob-findings" className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <h2 id="ob-findings" className="font-serif text-heading">
            What we learned
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {findings.map(([title, items]) => (
              <div key={title} className="border-t border-foreground pt-4">
                <h3 className="font-semibold">{title}</h3>
                <ul className="mt-3 grid gap-2 text-[0.9375rem] text-muted">
                  {items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm text-muted">
            Measured on the production build in headless Chrome with a 4× CPU throttle. Safari and Firefox were not tested. Without{" "}
            <code>@property</code> support, pages turn instantly. The full write-up is in <code>docs/design/explorations/immersive-direction.md</code>, under E1.
          </p>
        </div>
      </section>
    </div>
  );
}
