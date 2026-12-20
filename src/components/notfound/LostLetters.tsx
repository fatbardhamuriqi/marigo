"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./NotFound.module.css";

type Key = "e" | "c";

/**
 * The 404's lost letters (Spec 003, D27; exception E-05). The ë has lost its dots
 * and the ç its tail: they fall to the floor as the page opens. A tap or Enter puts
 * each back; another makes the dots jump or the tail swing. Each letter is the
 * font's own glyph drawn twice and clipped (exploration E3), so only the mark moves.
 * The letters are decorative; the buttons carry the names. Reduced motion: the
 * marks lie still and return instantly.
 */
export function LostLetters({ labels }: { labels: Dictionary["notFound"]["letters"] }) {
  const [found, setFound] = useState({ e: false, c: false });
  const [bump, setBump] = useState({ e: 0, c: 0 });

  const tap = (k: Key) => {
    if (found[k]) setBump((b) => ({ ...b, [k]: b[k] + 1 }));
    else setFound((f) => ({ ...f, [k]: true }));
  };

  const letters: { k: Key; char: string; part: "dots" | "tail"; put: string; play: string }[] = [
    { k: "e", char: "ë", part: "dots", put: labels.putDots, play: labels.playDots },
    { k: "c", char: "ç", part: "tail", put: labels.putTail, play: labels.playTail },
  ];

  return (
    <div className={styles.pair}>
      {letters.map(({ k, char, part, put, play }) => (
        <button key={k} type="button" className={styles.key} aria-label={found[k] ? play : put} onClick={() => tap(k)}>
          <span className={`${styles.letter} ${styles[part]}`} data-lost={found[k] ? undefined : ""} aria-hidden="true">
            <span className={styles.body}>{char}</span>
            {/* `key` restarts the jump or swing on every tap. */}
            <span key={bump[k]} className={styles.mark} data-bump={bump[k] ? "" : undefined}>
              {char}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
