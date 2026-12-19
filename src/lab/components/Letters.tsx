"use client";

import { useRef, useState, type ReactNode } from "react";
import { ALPHABET, countLetters, Marked } from "./albanian";

/**
 * EXPLORATION E3 — "Two dots and a tail". Lab only.
 *
 * Each letter is the typeface's real glyph drawn twice and clipped: one copy
 * keeps the body, the other only the diacritic (the dots of ë above 0.38em, the
 * cedilla of ç below 0.835em, measured for Cormorant Garamond). The diacritic
 * copy can then move on its own while staying the font's own shape. The split
 * values are font-specific and must be re-measured for the final typeface.
 */
export function SplitLetter({ char, part, bump = 0, lost = false }: { char: "ë" | "ç"; part: "dots" | "tail"; bump?: number; lost?: boolean }) {
  return (
    <span className={`e3-letter e3-letter--${part}`} data-lost={lost ? "" : undefined} aria-hidden="true">
      <span className="e3-letter__body">{char}</span>
      {/* `key` restarts the jump animation on every tap. */}
      <span key={bump} className="e3-letter__mark" data-bump={bump ? "" : undefined}>
        {char}
      </span>
    </span>
  );
}

/** The hero pair: the dots follow the pointer and jump on a tap; the cedilla swings. */
export function LettersHero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [bump, setBump] = useState({ e: 0, c: 0 });

  const set = (x: number, y: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty("--px", x.toFixed(3));
      ref.current?.style.setProperty("--py", y.toFixed(3));
    });
  };

  return (
    <div
      ref={ref}
      className="e3-hero"
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => set(0, 0)}
    >
      {children}
      <div className="e3-pair">
        <button type="button" className="e3-key" aria-label="Make the dots of ë jump" onClick={() => setBump((b) => ({ ...b, e: b.e + 1 }))}>
          <SplitLetter char="ë" part="dots" bump={bump.e} />
        </button>
        <button type="button" className="e3-key" aria-label="Make the tail of ç swing" onClick={() => setBump((b) => ({ ...b, c: b.c + 1 }))}>
          <SplitLetter char="ç" part="tail" bump={bump.c} />
        </button>
      </div>
    </div>
  );
}

/**
 * Insert buttons for ë, Ë, ç and Ç. The caret is remembered as the user types or
 * moves it (a click on a button takes focus away before it fires); before the
 * field is used, letters are added at the end.
 */
export function useLetterInsert(text: string, setText: (v: string) => void, max: number) {
  const input = useRef<HTMLInputElement>(null);
  const caret = useRef<[number, number] | null>(null);
  const remember = () => {
    const el = input.current;
    if (el) caret.current = [el.selectionStart ?? el.value.length, el.selectionEnd ?? el.value.length];
  };
  const insert = (ch: string) => {
    const el = input.current;
    if (!el) return;
    // Safari keeps focus in the field on a button click, so the live caret is right there.
    if (document.activeElement === el) remember();
    const [s, e] = caret.current ?? [text.length, text.length];
    const start = Math.min(s, text.length);
    const end = Math.min(e, text.length);
    const next = (text.slice(0, start) + ch + text.slice(end)).slice(0, max);
    const at = Math.min(start + ch.length, next.length);
    caret.current = [at, at];
    setText(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(at, at);
    });
  };
  return { input, insert, remember };
}

export const INSERT_LETTERS = ["ë", "Ë", "ç", "Ç"];

/** A type tester with insert buttons for the letters many keyboards lack. Nothing leaves the page. */
export function TypeTester() {
  const [text, setText] = useState("Pallati i ëndrrave");
  const { input, insert, remember } = useLetterInsert(text, setText, 60);
  const count = countLetters(text);

  return (
    <div className="e3-tester">
      <label htmlFor="e3-input" className="text-sm font-semibold">
        Type a word or a title
      </label>
      <div className="e3-tester__row">
        <input
          ref={input}
          id="e3-input"
          lang="sq"
          value={text}
          maxLength={60}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setText(e.target.value)}
          onSelect={remember}
          onBlur={remember}
          className="e3-tester__input"
        />
        <div className="e3-tester__keys" role="group" aria-label="Insert a letter">
          {INSERT_LETTERS.map((ch) => (
            <button key={ch} type="button" className="e3-tester__key" onClick={() => insert(ch)} aria-label={`Insert ${ch}`}>
              {ch}
            </button>
          ))}
        </div>
      </div>
      <p lang="sq" className="e3-tester__preview">
        {text ? <Marked text={text} /> : "\u00a0"}
      </p>
      <p className="text-muted" aria-live="polite">
        {count.characters} {count.characters === 1 ? "character" : "characters"}, {count.letters} {count.letters === 1 ? "letter" : "letters"} in Albanian
        {count.digraphs.length > 0 && (
          <>
            {" "}
            (<span lang="sq">{[...new Set(count.digraphs.map((d) => d.text.toLowerCase()))].join(", ")}</span>{" "}
            {count.digraphs.length === 1 ? "counts" : "each count"} as one)
          </>
        )}
        .
      </p>
      <p className="text-sm text-muted">Nothing you type leaves this page.</p>
    </div>
  );
}

export type IndexEntry = { slug: string; title: string; author: string; letter: string };

/**
 * Browse by letter, the Albanian way: 36 letters, so "Gjenerali" files under Gj and
 * "Shkëlqimi" under Sh. Entries arrive sorted with Intl.Collator("sq"). Letters
 * with no titles are shown but disabled, so the alphabet stays whole.
 */
export function LetterIndex({ entries, start }: { entries: IndexEntry[]; start: string }) {
  const [letter, setLetter] = useState(start);
  const shown = entries.filter((e) => e.letter === letter);

  return (
    <div className="e3-index">
      <div className="e3-index__strip" role="group" aria-label="Choose a letter" lang="sq">
        {ALPHABET.map((l) => {
          const n = entries.filter((e) => e.letter === l).length;
          return (
            <button
              key={l}
              type="button"
              className="e3-index__key"
              aria-pressed={l === letter}
              disabled={n === 0}
              onClick={() => setLetter(l)}
              aria-label={n ? `${l}, ${n} ${n === 1 ? "title" : "titles"}` : `${l}, no titles`}
            >
              {l}
            </button>
          );
        })}
      </div>
      <div className="e3-index__panel" aria-live="polite">
        <p className="e3-index__letter" lang="sq" aria-hidden="true" key={letter}>
          {letter}
        </p>
        <ul className="e3-index__list">
          {shown.map((e) => (
            <li key={e.slug}>
              <span lang="sq" className="e3-index__title">
                <Marked text={e.title} />
              </span>
              <span className="text-muted">{e.author}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
