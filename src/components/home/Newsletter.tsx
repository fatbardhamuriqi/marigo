import type { CSSProperties } from "react";
import { getBook } from "@/content/catalog";
import { sectionIds, stampBook as stampSlug } from "@/content/home";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GeneratedCover } from "../books/Book3D";
import styles from "./Newsletter.module.css";

const stampBook = getBook(stampSlug)!;

/**
 * Newsletter (Spec 002, section 9): the letter. Deliberately has no form; nothing
 * is collected, sent or stored (R-HP-06, AC2-06).
 */
export function Newsletter({ t: newsletter }: { t: Dictionary["home"]["newsletter"] }) {
  const stampVars = { "--cover-paper": stampBook.cover.paper, "--cover-ink": stampBook.cover.ink, "--cover-accent": stampBook.cover.accent } as CSSProperties;
  return (
    <section id={sectionIds.newsletter} aria-labelledby="newsletter-heading" className={styles.band}>
      <div className={styles.stage}>
        <div className={styles.paper}>
          <div className={styles.stamp} style={stampVars} aria-hidden="true">
            <GeneratedCover book={stampBook} />
          </div>
          <div className={styles.postmark} aria-hidden="true">
            <span>{newsletter.postmark}</span>
          </div>
          <h2 id="newsletter-heading" className={styles.heading}>
            {newsletter.heading}
          </h2>
          <p className={styles.body}>{newsletter.body}</p>
          <p className={styles.body}>{newsletter.supporting}</p>
          <p className={styles.status}>{newsletter.status}</p>
        </div>
        <div className={styles.pocket} aria-hidden="true" />
      </div>
    </section>
  );
}
