import type { CSSProperties } from "react";
import type { TitleLang } from "@/content/catalog";
import styles from "./BookTitle.module.css";

/**
 * A book title whose lowercase ë drops its dots into place once (Spec 003, D26).
 *
 * Each ë is the font's own glyph drawn twice: the real text, clipped below the
 * dots, and a CSS pseudo-element copy clipped to the dots alone. Generated content
 * is not page text and its alternative text is empty, so screen readers, search
 * in page and copy-paste get the title exactly once. Words with an ë never wrap
 * inside (an inline-block would otherwise allow it).
 * Server-only: CSS does the motion.
 */
export function BookTitle({ title, lang, className = "" }: { title: string; lang: TitleLang; className?: string }) {
  let n = 0;
  return (
    <h1 lang={lang} className={className}>
      {title.split(/(\s+)/).map((word, w) =>
        word.includes("ë") ? (
          <span key={w} className={styles.word}>
            {word.split(/(ë)/).map((part, p) =>
              part === "ë" ? (
                <span key={p} className={styles.e} style={{ "--i": n++ } as CSSProperties}>
                  <span className={styles.body}>ë</span>
                </span>
              ) : (
                part
              ),
            )}
          </span>
        ) : (
          word
        ),
      )}
    </h1>
  );
}
