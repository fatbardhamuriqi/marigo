"use client";

import { useId, useState } from "react";
import type { TitleLang } from "@/content/catalog";
import { Marked } from "./albanian";
import { INSERT_LETTERS, SplitLetter, useLetterInsert } from "./Letters";

/**
 * EXPLORATION E3 — the 404 page. Lab only.
 *
 * The ë has lost its dots and the ç its tail: they lie on the floor beside the
 * letters. A tap puts each one back; a second tap makes it jump, as in the hero.
 */
export function LostPair() {
  const [found, setFound] = useState({ e: false, c: false });
  const [bump, setBump] = useState({ e: 0, c: 0 });

  const tap = (k: "e" | "c") => {
    if (found[k]) setBump((b) => ({ ...b, [k]: b[k] + 1 }));
    else setFound((f) => ({ ...f, [k]: true }));
  };

  return (
    <div className="e3-pair e3-lost">
      <button
        type="button"
        className="e3-key"
        aria-label={found.e ? "Make the dots of ë jump" : "Put the dots back on the ë"}
        onClick={() => tap("e")}
      >
        <SplitLetter char="ë" part="dots" lost={!found.e} bump={bump.e} />
      </button>
      <button
        type="button"
        className="e3-key"
        aria-label={found.c ? "Make the tail of ç swing" : "Put the tail back on the ç"}
        onClick={() => tap("c")}
      >
        <SplitLetter char="ç" part="tail" lost={!found.c} bump={bump.c} />
      </button>
    </div>
  );
}

export type SearchBook = { slug: string; title: string; titleLang: TitleLang; author: string; form: string };

/** Lowercase, without accents: "Kronikë" → "kronike", "Malcís" → "malcis". */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();

/**
 * Search over the sample catalogue, entirely in the browser. Every word typed must
 * appear in the title, author or form; e matches ë and c matches ç, so a keyboard
 * without those letters still finds every book. Nothing typed leaves the page.
 */
export function CatalogSearch({ books, suggestions }: { books: SearchBook[]; suggestions: string[] }) {
  const [q, setQ] = useState("");
  const { input, insert, remember } = useLetterInsert(q, setQ, 60);
  const id = useId();

  const words = fold(q).split(/\s+/).filter(Boolean);
  const results = words.length ? books.filter((b) => words.every((w) => fold(`${b.title} ${b.author} ${b.form}`).includes(w))) : [];

  return (
    <div className="e3-search">
      <label htmlFor={id} className="text-sm font-semibold">
        Search the shelf
      </label>
      <div className="e3-tester__row">
        <input
          ref={input}
          id={id}
          type="search"
          lang="sq"
          value={q}
          maxLength={60}
          autoComplete="off"
          spellCheck={false}
          placeholder="A title or an author"
          onChange={(e) => setQ(e.target.value)}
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

      {!words.length ? (
        <p className="e3-search__try">
          Try{" "}
          {suggestions.map((s, i) => (
            <span key={s}>
              {i > 0 && (i === suggestions.length - 1 ? " or " : ", ")}
              <button type="button" lang="sq" className="e3-search__chip" onClick={() => setQ(s)}>
                {s}
              </button>
            </span>
          ))}
          . You can leave the dots off: e finds ë, and c finds ç.
        </p>
      ) : null}

      <p className="sr-only" role="status">
        {words.length ? `${results.length} ${results.length === 1 ? "book" : "books"} found` : ""}
      </p>

      {words.length > 0 && results.length === 0 && (
        <p className="e3-search__none">
          Nothing on our shelf matches <q lang="sq">{q.trim()}</q> yet.
        </p>
      )}
      {results.length > 0 && (
        <ul className="e3-search__results">
          {results.map((b) => (
            <li key={b.slug}>
              <span lang={b.titleLang} className="e3-search__title">
                {b.titleLang === "sq" ? <Marked text={b.title} ties={false} /> : b.title}
              </span>
              <span className="text-muted">{b.author}</span>
              <span className="e3-search__form">{b.form}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
