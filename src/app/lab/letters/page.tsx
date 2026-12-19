import { LetterIndex, LettersHero, TypeTester, type IndexEntry } from "@/lab/components/Letters";
import { ALPHABET, DIGRAPHS, initial, Marked } from "@/lab/components/albanian";
import { catalog } from "@/content/catalog";

export const metadata = { title: "Two dots and a tail" };

const findings: [string, string[]][] = [
  [
    "Works",
    [
      "The marks are the typeface's own: each letter is drawn twice and clipped, so the dots and the cedilla can move without redrawing anything.",
      "Small, physical moments (dots that jump, a tail that swings) give the language a voice without decoration.",
      "The ë/ç buttons are genuinely useful: a future search box will need them for keyboards without these letters.",
    ],
  ],
  [
    "Limits",
    [
      "The split lines are measured for Cormorant Garamond (0.38em and 0.835em) and must be re-measured for the final typeface.",
      "Capitals need their own split (the dots of Ë sit above the cap height); not done here.",
      "Letters are found greedily (a matching pair is one letter). Right for almost every word, but a pair meeting inside a compound would be miscounted.",
      "The digraph example words and glosses need the owner's check.",
      "The alphabet list should be checked by the owner before any production use.",
      "Albanian sorting relies on the browser's Intl.Collator(\"sq\"); here it runs at build time, so only Node's data is tested.",
    ],
  ],
  [
    "Where it could go",
    [
      "Search (first): the ë/ç buttons, and matching that treats e as ë and c as ç, so “endrrave” still finds Pallati i ëndrrave.",
      "A browse-by-letter index on a future catalogue or authors page, filed the Albanian way (Gj, Sh as letters of their own).",
      "Book pages (Spec 003): on a title with ë, the dots drop once as the page opens. Quiet, and only where the letter is.",
      "A 404 or empty result, with the hero pair as its picture. Kept rare, so it stays special.",
    ],
  ],
];

const alphabet = ALPHABET;

/** One everyday word per digraph, with a gloss. To be checked by the owner. */
const digraphWords: Record<string, [string, string]> = {
  Dh: ["dhe", "and"],
  Gj: ["gjuha", "the language"],
  Ll: ["yll", "star"],
  Nj: ["një", "one"],
  Rr: ["rrugë", "road"],
  Sh: ["shkronjë", "letter"],
  Th: ["thesar", "treasure"],
  Xh: ["xhaxha", "uncle"],
  Zh: ["zhurmë", "noise"],
};

/** Albanian titles, sorted the Albanian way and filed under their first letter. */
const sq = new Intl.Collator("sq");
const indexEntries: IndexEntry[] = catalog
  .filter((b) => b.titleLang === "sq")
  .map((b) => ({ slug: b.slug, title: b.title, author: b.author, letter: initial(b.title) }))
  .sort((x, y) => sq.compare(x.title, y.title));

const count = (re: RegExp) => catalog.reduce((n, b) => n + (b.title.match(re)?.length ?? 0), 0);

export default function LettersLab() {
  const withMarks = catalog.filter((b) => /[ëËçÇ]/.test(b.title));
  const eCount = count(/[ëË]/g);
  const cCount = count(/[çÇ]/g);

  return (
    <div className="bg-surface-light">
      <LettersHero>
        <header className="e3-hero__head">
          <p className="text-eyebrow font-semibold text-accent uppercase">Exploration E3 · The language as type</p>
          <h1 className="mt-3 font-serif text-heading">Two dots and a tail.</h1>
          <p className="mt-4 max-w-xl text-lead text-muted">
            Two letters of the Albanian alphabet, taken apart. The dots and the cedilla are the typeface&apos;s own shapes, drawn separately so they can
            move. Move the pointer, or tap a letter.
          </p>
        </header>
      </LettersHero>

      <section aria-labelledby="e3-alpha" className="mx-auto max-w-wide px-4 py-20 sm:px-6 lg:px-8">
        <h2 id="e3-alpha" className="font-serif text-heading">
          The alphabet, {alphabet.length} letters
        </h2>
        <p className="mt-3 max-w-2xl text-muted">Digraphs such as dh, gj and sh count as letters of their own.</p>
        <ol className="e3-grid" lang="sq">
          {alphabet.map((l, i) => (
            <li key={l} className="e3-tile" data-mark={/[ËÇ]/.test(l) ? "" : undefined}>
              <span className="e3-tile__n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="e3-tile__l">
                {l}
                <span className="e3-tile__lower">{l.toLowerCase()}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="e3-pairs" className="bg-background py-20">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-8">
          <h2 id="e3-pairs" className="font-serif text-heading">
            Nine letters written with two
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Dh, gj, ll, nj, rr, sh, th, xh and zh are single letters with single sounds. As each one scrolls into view, its two halves close up and a tie
            joins them.
          </p>
          <ul className="e3-pairs" lang="sq">
            {DIGRAPHS.map((d) => {
              const [word, gloss] = digraphWords[d];
              return (
                <li key={d} className="e3-pair-tile">
                  <span className="e3-di" aria-hidden="true">
                    <span className="e3-di__a">{d[0]}</span>
                    <span className="e3-di__b">{d[1]}</span>
                  </span>
                  <span className="sr-only">{d}</span>
                  <span className="e3-pair-tile__word">
                    <Marked text={word} />
                  </span>
                  <span className="e3-pair-tile__gloss" lang="en">
                    {gloss}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="e3-shelf" className="py-20">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-8">
          <h2 id="e3-shelf" className="font-serif text-heading">
            On our shelf
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            {withMarks.length} of the {catalog.length} sample titles carry them. Ë appears {eCount} times;{" "}
            {cCount === 0 ? "ç appears in none of them yet." : `ç appears ${cCount} ${cCount === 1 ? "time" : "times"}.`}
          </p>
          <ul className="e3-titles">
            {withMarks.map((b) => (
              <li key={b.slug}>
                <span lang={b.titleLang} className="e3-titles__t">
                  <Marked text={b.title} ties={false} />
                </span>
                <span className="e3-titles__a">{b.author}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="e3-index" className="bg-background py-20">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-8">
          <h2 id="e3-index" className="font-serif text-heading">
            Browse by letter
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            The shelf&apos;s Albanian titles, filed under all 36 letters. In an English A to Z, Gjenerali would sit under G and Shkëlqimi under S; here they
            have letters of their own. Letters with no titles yet stay in place, greyed out.
          </p>
          <LetterIndex entries={indexEntries} start="Gj" />
        </div>
      </section>

      <section aria-labelledby="e3-type" className="mx-auto max-w-page px-4 py-20 sm:px-6 lg:px-8">
        <h2 id="e3-type" className="font-serif text-heading">
          Type it
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Many keyboards have no ë or ç. A search box for an Albanian bookstore will need these buttons; here they are, in the brand&apos;s voice.
        </p>
        <TypeTester />
      </section>

      <section aria-labelledby="e3-findings" className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <h2 id="e3-findings" className="font-serif text-heading">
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
    </div>
  );
}
