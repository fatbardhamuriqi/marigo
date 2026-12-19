import type { CSSProperties } from "react";
import { getBook } from "@/content/catalog";
import { journal, sectionIds, type JournalEntry } from "@/content/home";
import { Motif } from "../books/Book3D";
import { Eyebrow } from "../Eyebrow";
import styles from "./Journal.module.css";

/** Decorative art: a cover's motif and palette, without its title or author. */
function Art({ slug }: { slug: string }) {
  const book = getBook(slug);
  if (!book) return null;
  const vars = { "--art-paper": book.cover.paper, "--cover-paper": book.cover.paper, "--cover-ink": book.cover.ink, "--cover-accent": book.cover.accent } as CSSProperties;
  return (
    <div className={styles.art} style={vars} aria-hidden="true">
      <div className={styles.artInner}>
        <Motif motif={book.cover.motif} />
      </div>
    </div>
  );
}

function Entry({ entry }: { entry: JournalEntry }) {
  return (
    <article className={`${styles.entry} ${styles[entry.layout]}`} aria-labelledby={`journal-${entry.id}`}>
      {entry.art && <Art slug={entry.art} />}
      <div className={styles.text}>
        <Eyebrow>{entry.label}</Eyebrow>
        <h3 id={`journal-${entry.id}`} className={styles.entryTitle}>
          {entry.title}
        </h3>
        <div className="mt-5 max-w-xl text-lead text-muted">
          {entry.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

/**
 * Journal (Spec 002, section 8). Entries render from data. v2 has one real entry,
 * which the feature layout shows alone (AC2-07). No journal routes yet (D13).
 */
export function Journal() {
  return (
    <section id={sectionIds.journal} aria-labelledby="journal-heading" className={`py-section ${styles.journal}`}>
      <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-8">
        <Eyebrow>{journal.eyebrow}</Eyebrow>
        <h2 id="journal-heading" className={`mt-4 font-serif font-medium text-balance ${styles.title}`}>
          {journal.heading}
        </h2>
        <p className="mt-5 max-w-2xl text-lead text-muted">{journal.intro}</p>
        <div className={styles.grid}>
          {journal.entries.map((entry) => (
            <Entry key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
