import type { CSSProperties } from "react";
import { getBook, stackOffsets } from "@/content/catalog";
import { hero } from "@/content/home";
import { Book3D } from "../books/Book3D";
import { Tilt } from "../books/Tilt";
import { ButtonLink } from "../ButtonLink";
import { Eyebrow } from "../Eyebrow";
import styles from "./Hero.module.css";

const css = (o: Record<string, string | number>) => o as CSSProperties;

/** The books set into the headline (Spec 002, section 2). */
const standing = getBook("pallati-i-endrrave")!;
const stacked = [getBook("vargjet-e-lira")!, getBook("kronike-ne-gur")!];

/**
 * Typeset hero (Spec 002, section 2; RA-2). The headline is the owner's copy from
 * src/content/home.ts. Assistive technology gets it as plain text; the visual
 * composition, with books set in like glyphs, is aria-hidden. The composition
 * needs the four-word headline; any other copy falls back to plain type.
 */
export function Hero() {
  const words = hero.heading.split(" ");
  const offsets = stackOffsets(stacked);

  return (
    <section aria-labelledby="hero-heading">
      <Tilt max={7} lift={false} className={styles.hero}>
        <div className={styles.inner}>
          <Eyebrow className={styles.rise}>{hero.eyebrow}</Eyebrow>

          <h1 id="hero-heading" className={styles.title}>
            {words.length === 4 ? (
              <>
                <span className="sr-only">{hero.heading}</span>
                <span aria-hidden="true">
                  <span className={`${styles.line} ${styles.rise}`} style={css({ "--d": "40ms" })}>
                    {words[0]}{" "}
                    <span className={styles.book} style={css({ "--d": "340ms", "--ry": "-24deg", "--rz": "4deg" })}>
                      <Book3D book={standing} width="0.74em" />
                    </span>
                  </span>
                  <span className={`${styles.line} ${styles.indent} ${styles.rise}`} style={css({ "--d": "100ms" })}>
                    <span className={styles.word}>{words[1]}</span> <em className={`${styles.word} ${styles.accentWord}`}>{words[2]}</em>
                  </span>
                  <span className={`${styles.line} ${styles.end} ${styles.rise}`} style={css({ "--d": "160ms" })}>
                    <span className={styles.stack}>
                      {stacked.map((book, i) => (
                        <span
                          key={book.slug}
                          className={styles.stackItem}
                          style={css({
                            "--d": `${440 + i * 100}ms`,
                            "--rx": "90deg",
                            "--rz": `${-90 + [2, -3][i]}deg`,
                            "--y": `${(offsets[i] * 0.92).toFixed(4)}em`,
                            "--x": `${[0, 0.05][i]}em`,
                          })}
                        >
                          <Book3D book={book} width="0.92em" shadow={i === 0} />
                        </span>
                      ))}
                    </span>
                    {words[3]}
                  </span>
                </span>
              </>
            ) : (
              hero.heading
            )}
          </h1>

          <div className={`${styles.foot} ${styles.rise}`} style={css({ "--d": "220ms" })}>
            <p className="max-w-[34rem] text-lead text-muted">{hero.body}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={hero.primaryAction.href}>{hero.primaryAction.label}</ButtonLink>
              <ButtonLink href={hero.secondaryAction.href} variant="secondary">
                {hero.secondaryAction.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Tilt>
    </section>
  );
}
