import Image from "next/image";
import type { CSSProperties } from "react";
import { Book3D } from "@/components/books/Book3D";
import { getBook } from "@/content/catalog";
import { Printed, PrintLab } from "@/lab/components/Print";

export const metadata = { title: "Printed matter" };

/* Measured on the production build; details in docs/design/explorations/immersive-direction.md §11. */
const findings: [string, string[]][] = [
  [
    "Works",
    [
      "Grain warms flat, generated imagery without changing its colours: one 180px noise tile, repeated, blended in overlay.",
      "Halftone in pure CSS: a blurred grey copy plus a dot screen, thresholded with contrast(), coloured with two blend layers. Strongest large and in the house colour.",
      "Scrolling stays at 60 fps with every treatment, on desktop and phone, with the CPU slowed 4×. Load: LCP 1.35 s, CLS 0 on a slow phone profile.",
    ],
  ],
  [
    "Limits",
    [
      "Halftone destroys cover colour and small type: never on product covers or anything a reader must read.",
      "Its cost comes once, when it first paints: about 40 ms of paint work on a 4×-slowed CPU (grain about 10 ms). Fine for one image, not for a grid of them.",
      "Each halftone image is in the page twice (the copy is hidden from screen readers). Tone is calibrated by eye; exact tones would need an SVG filter or build-time rendering.",
      "Not tested: the GPU cost on low-end phones, Safari and Firefox (the screen relies on plus-lighter blending).",
    ],
  ],
  [
    "Where it could go",
    [
      "Grain, lightly, on generated covers and art. The most useful and the cheapest.",
      "Halftone as an editorial device: a journal opener, an author page with licensed photography, the About image. One per page.",
      "Paper texture printed into a section's background (the ink band, the letter), not as a fixed overlay: the overlay also lays texture over text and dropped two frames on the phone run.",
    ],
  ],
];

function StillLife({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src="/lab/still-life.svg"
      alt="Test image: three books stacked on a wooden table, a cup of coffee and a round fruit, lit from the upper left."
      fill
      preload={eager}
      loading={eager ? "eager" : "lazy"}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className="object-cover"
    />
  );
}

export default function PrintLabPage() {
  const night = getBook("vallja-e-yjeve")!;
  const three = ["pallati-i-endrrave", "vargjet-e-lira", "lum-lumi"].map((s) => getBook(s)!);

  return (
    <div className="bg-surface-light">
      <header className="mx-auto max-w-page px-4 pt-14 pb-10 sm:px-6 lg:px-8">
        <p className="text-eyebrow font-semibold text-accent uppercase">Exploration E4 · Printed matter</p>
        <h1 className="mt-3 max-w-3xl font-serif text-heading">Ink on paper.</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted">
          Does a printed texture make generated imagery feel warmer, and what does it cost? Switch the treatment below: every image on the page changes
          with it. The still life is a test image drawn for the lab, standing in for photography.
        </p>
      </header>

      <PrintLab>
        <section aria-labelledby="pr-photo" className="pr-section">
          <div className="pr-split">
            <Printed ink="var(--color-foreground)" className="pr-frame--tall">
              <StillLife eager />
            </Printed>
            <div>
              <h2 id="pr-photo" className="font-serif text-heading">
                A photograph
              </h2>
              <p className="mt-3 max-w-md text-muted">
                Smooth tones are where print shows best. Halftone turns light into dots of one ink; grain adds the tooth of uncoated paper. Neither
                changes the layout or moves.
              </p>
              <figure className="mt-8">
                <Printed ink="var(--color-foreground)" className="pr-frame--ramp">
                  <div className="pr-ramp" />
                </Printed>
                <figcaption className="pr-caption">Tone scale, black to white: how the screen renders each grey.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section aria-labelledby="pr-covers" className="pr-section pr-section--alt">
          <h2 id="pr-covers" className="font-serif text-heading">
            Covers
          </h2>
          <p className="mt-3 max-w-2xl text-muted">The products themselves: a generated cover image, and three books as they stand on the homepage.</p>
          <div className="pr-covers">
            <figure>
              <Printed ink={night.cover.paper} className="pr-frame--cover">
                <Image src={night.coverImage!.src} alt="" fill sizes="(min-width: 1024px) 22rem, 70vw" className="object-cover" />
              </Printed>
              <figcaption className="pr-caption">
                Cover image, <span lang="sq">{night.title}</span> (generated)
              </figcaption>
            </figure>
            <figure className="pr-covers__scene">
              <Printed ink="var(--color-accent-strong)" className="pr-frame--scene">
                <div className="pr-scene">
                  {three.map((b, i) => (
                    <div key={b.slug} className="pr-scene__book" style={{ "--ry": `${[-24, -8, 14][i]}deg` } as CSSProperties}>
                      <Book3D book={b} width="clamp(96px, 14vw, 150px)" />
                    </div>
                  ))}
                </div>
              </Printed>
              <figcaption className="pr-caption">Three books from the homepage, generated covers</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="pr-moment" className="pr-section">
          <h2 id="pr-moment" className="font-serif text-heading">
            A printed moment
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Large, coarse and in the house colour: the treatment as an editorial device, for a journal opener or an author page, rather than a filter on
            everything.
          </p>
          <Printed ink="var(--color-accent)" cell={12} className="pr-frame--wide mt-8">
            <StillLife />
          </Printed>
        </section>

        {findings.length > 0 && (
          <section aria-labelledby="pr-findings" className="border-t border-border bg-background py-16">
            <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
              <h2 id="pr-findings" className="font-serif text-heading">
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
            </div>
          </section>
        )}
      </PrintLab>
    </div>
  );
}
