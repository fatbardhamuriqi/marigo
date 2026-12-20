"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { TitleLang } from "@/content/catalog";
import { fold, matchesAll, queryWords } from "../search/core";
import { INSERT_LETTERS, useLetterInsert } from "../search/useLetterInsert";
import styles from "./NotFound.module.css";

type Copy = {
  label: string;
  placeholder: string;
  suggestions: string[];
  hint: string;
  none: string;
  noneEnd: string;
  privacy: string;
};

/** The fields the search needs, passed from the server so the catalogue module stays out of this bundle. */
export type SearchBook = { slug: string; title: string; titleLang: TitleLang; author: string; form: string };

const MAX = 60;

/**
 * Search over the sample catalogue on the 404 page (Spec 003, D28; exception E-06).
 * It runs in the browser on the static catalogue: nothing typed leaves the page.
 * Matching and the insert buttons come from the shared search core (Spec 004, D40).
 * Every word must appear in the title, author or form; accents are ignored, so e
 * finds ë and c finds ç. Insert buttons add ë, Ë, ç and Ç at the caret. Results
 * link to book pages. Leaving a not-found page is a full page load in Next.js, so
 * there is no morph from here (measured in M004). Results are text only: Next.js
 * loads the root 404's client code on every page, so it must stay small.
 */
export function CatalogSearch({ books, copy }: { books: SearchBook[]; copy: Copy }) {
  const [q, setQ] = useState("");
  const id = useId();
  const { input, insert, remember } = useLetterInsert(q, setQ, MAX);

  const words = queryWords(q);
  const results = books.filter((b) => matchesAll(words, fold(`${b.title} ${b.author} ${b.form}`)));

  return (
    <div className={styles.search}>
      <label htmlFor={id} className="text-sm font-semibold">
        {copy.label}
      </label>
      <div className={styles.searchRow}>
        <input
          ref={input}
          id={id}
          type="search"
          lang="sq"
          value={q}
          maxLength={MAX}
          autoComplete="off"
          spellCheck={false}
          placeholder={copy.placeholder}
          onChange={(e) => setQ(e.target.value)}
          onSelect={remember}
          onBlur={remember}
          className={styles.input}
        />
        <div className={styles.keys} role="group" aria-label="Insert a letter">
          {INSERT_LETTERS.map((ch) => (
            <button key={ch} type="button" className={styles.letterKey} onClick={() => insert(ch)} aria-label={`Insert ${ch}`}>
              {ch}
            </button>
          ))}
        </div>
      </div>

      {words.length === 0 && (
        <p className={styles.try}>
          Try{" "}
          {copy.suggestions.map((s, i) => (
            <span key={s}>
              {i > 0 && (i === copy.suggestions.length - 1 ? " or " : ", ")}
              <button type="button" lang="sq" className={styles.chip} onClick={() => setQ(s)}>
                {s}
              </button>
            </span>
          ))}
          . {copy.hint}
        </p>
      )}

      <p className="sr-only" role="status">
        {words.length ? `${results.length} ${results.length === 1 ? "book" : "books"} found` : ""}
      </p>

      {words.length > 0 && results.length === 0 && (
        <p className={styles.none}>
          {copy.none} <q lang="sq">{q.trim()}</q> {copy.noneEnd}
        </p>
      )}
      {results.length > 0 && (
        <ul className={styles.results}>
          {results.map((b) => (
            <Result key={b.slug} book={b} />
          ))}
        </ul>
      )}

      <p className="mt-6 text-sm text-muted">{copy.privacy}</p>
    </div>
  );
}

function Result({ book }: { book: SearchBook }) {
  return (
    <li>
      <Link href={`/books/${book.slug}`} className={styles.result}>
        <span lang={book.titleLang} className={styles.resultTitle}>
          {book.title}
        </span>
        <span className="text-muted">{book.author}</span>
        <span className={styles.resultForm}>{book.form}</span>
      </Link>
    </li>
  );
}
