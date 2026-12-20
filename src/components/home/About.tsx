import { sectionIds } from "@/content/home";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Eyebrow } from "../Eyebrow";
import styles from "./About.module.css";

/** Words ink in as they reach the reading line. The text is real and complete without CSS support. */
function Inked({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i} className={styles.word}>
      {word}{" "}
    </span>
  ));
}

/**
 * Our story (Spec 002, section 7). The owner's eyebrow, heading and four paragraphs,
 * with the decorative "Marigo/na" name moment between heading and text.
 */
export function About({ t: about }: { t: Dictionary["home"]["about"] }) {
  return (
    <section id={sectionIds.about} aria-labelledby="about-heading" className={styles.story}>
      <div className={styles.inner}>
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <h2 id="about-heading" className={styles.heading}>
          {about.heading}
        </h2>
        <p className={styles.name} aria-hidden="true">
          <span>Marigo</span>
          <span className={styles.tail}>na</span>
        </p>
        <div className={styles.body}>
          {about.paragraphs.map((p, i) => (
            <p key={p} className={i === 0 ? styles.lede : undefined}>
              <Inked text={p} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
