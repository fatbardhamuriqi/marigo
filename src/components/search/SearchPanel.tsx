"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDeferredValue, useId, useLayoutEffect, useMemo, useRef, useState, useTransition, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import type { CatalogBook } from "@/content/catalog";
import { requestShelfCuration } from "../shelf/events";
import { ALPHABET } from "./letters";
import { browse, search } from "./searchIndex";
import { INSERT_LETTERS, useLetterInsert } from "./useLetterInsert";
import styles from "./SearchPanel.module.css";

export type SearchCopy = {
  dialog: string;
  label: string;
  placeholder: string;
  close: string;
  suggestions: string[];
  hint: string;
  books: string;
  shelves: string;
  shelfCue: string;
  more: string;
  none: string;
  noneEnd: string;
  privacy: string;
  browse: string;
  browseNote: string;
  browseBy: string;
  byTitle: string;
  byAuthor: string;
  chooseLetter: string;
};

type View = "titles" | "authors";

const MAX = 60;
const SHOWN = 8;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * The header's search panel (Spec 004; exception E-09), loaded lazily by SiteNav.
 * A full-screen modal dialog: a field with ë/ç insert buttons, suggestions, and
 * results as you type: books (to their pages, the book flying in) and shelves
 * (to that curation on the homepage). Everything runs in the browser on the
 * sample catalogue; the query is never sent, stored or put in the address (D41).
 *
 * Keyboard (D39): ↓ from the field moves focus into the result links, ↑ and ↓
 * move between them, ↑ from the first returns to the field, Enter opens the
 * focused link (or, in the field, the first result). Results are real links, so
 * screen readers announce them as links.
 *
 * Before anything is typed, the panel also offers browse by letter (Spec 005):
 * the 36 letters of the Albanian alphabet, filing titles or authors' surnames
 * (Gj, Sh and the other digraphs as letters of their own). The chosen letter's
 * books are the same links as search results, with the same keys. Typing hides
 * it; clearing the field brings it back as it was.
 *
 * Choosing a result closes the panel inside the same transition as the
 * navigation; the page slides in. The book does not fly from a result (D42):
 * React does not pair a book removed with the panel with the one on the new page.
 * Each result shows a flat cover swatch in the book's colours, which keeps this
 * chunk free of the 3D book code. Results prefetch their page on hover or focus
 * only: nothing is requested while typing.
 */
export default function SearchPanel({ copy, onClose }: { copy: SearchCopy; onClose: (restoreFocus: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const { input, insert, remember } = useLetterInsert(q, setQ, MAX);
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const fieldId = useId();
  // Results follow the field a beat behind, so typing stays responsive (INP).
  const deferred = useDeferredValue(q);
  const results = useMemo(() => search(deferred), [deferred]);
  const books = results.books.slice(0, SHOWN);
  const [view, setView] = useState<View>("titles");
  const [letter, setLetter] = useState<string | null>(null);
  const browsing = results.words.length === 0;

  useLayoutEffect(() => {
    const el = dialog.current;
    el?.showModal();
    input.current?.focus(); // straight into the field
    return () => el?.close();
  }, [input]);

  /** Navigate and close in one transition (the panel leaves as the page arrives). */
  const go = (href: string) =>
    startTransition(() => {
      onClose(false);
      router.push(href, { transitionTypes: ["nav-forward"] });
    });

  const openShelf = (id: string) => {
    if (pathname === "/") {
      // Already on the homepage: ask the shelf directly and scroll to it.
      requestShelfCuration(id);
      onClose(false);
      requestAnimationFrame(() => document.getElementById("shelf")?.scrollIntoView());
    } else go(`/?shelf=${id}#shelf`);
  };

  const links = () => [...(resultsRef.current?.querySelectorAll<HTMLAnchorElement>("a[data-result]") ?? [])];

  const onFieldKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      const first = links()[0];
      if (first) {
        e.preventDefault();
        first.focus();
      }
    } else if (e.key === "Enter" && !browsing) {
      const first = links()[0];
      if (first) {
        e.preventDefault();
        first.click();
      }
    }
  };

  const onResultKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const all = links();
    const i = all.indexOf(document.activeElement as HTMLAnchorElement);
    if (i < 0) return;
    e.preventDefault();
    if (e.key === "ArrowDown") all[Math.min(i + 1, all.length - 1)].focus();
    else if (i === 0) input.current?.focus();
    else all[i - 1].focus();
  };

  const shelf = view === "titles" ? browse.titles : browse.authors;
  const status = browsing
    ? letter
      ? `${letter}: ${plural(shelf.get(letter)?.length ?? 0, view === "titles" ? "title" : "author", view === "titles" ? "titles" : "authors")}`
      : ""
    : results.books.length + results.shelves.length === 0
      ? `${copy.none} ${q.trim()} ${copy.noneEnd}`
      : [results.books.length ? plural(results.books.length, "book", "books") : "", results.shelves.length ? plural(results.shelves.length, "shelf", "shelves") : ""]
          .filter(Boolean)
          .join(", ");

  return (
    <dialog
      ref={dialog}
      aria-label={copy.dialog}
      className={`${styles.dialog} animate-menu-in motion-reduce:animate-none`}
      onCancel={(e) => {
        e.preventDefault();
        onClose(true);
      }}
      onKeyDown={(e) => {
        // Escape always closes, even from a field with text (which the browser would clear first).
        if (e.key === "Escape") {
          e.preventDefault();
          onClose(true);
        }
      }}
    >
      <div className={styles.inner}>
        <div className={styles.top}>
          <label htmlFor={fieldId} className={styles.label}>
            {copy.label}
          </label>
          <button type="button" className={styles.close} onClick={() => onClose(true)}>
            {copy.close}
          </button>
        </div>

        <div className={styles.fieldRow}>
          <input
            ref={input}
            id={fieldId}
            type="search"
            lang="sq"
            value={q}
            maxLength={MAX}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={copy.placeholder}
            onChange={(e) => setQ(e.target.value)}
            onSelect={remember}
            onBlur={remember}
            onKeyDown={onFieldKey}
            className={styles.field}
          />
          <div className={styles.keys} role="group" aria-label="Insert a letter">
            {INSERT_LETTERS.map((ch) => (
              <button key={ch} type="button" className={styles.key} onClick={() => insert(ch)} aria-label={`Insert ${ch}`}>
                {ch}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">
          {status}
        </p>

        {browsing ? (
          <>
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
            <Browse
              copy={copy}
              view={view}
              letter={letter}
              onView={(v) => {
                setView(v);
                // Keep the letter if it files anything in the other view.
                if (letter && !(v === "titles" ? browse.titles : browse.authors).has(letter)) setLetter(null);
              }}
              onLetter={setLetter}
            >
              {letter && (
                <div ref={resultsRef} className={styles.results} onKeyDown={onResultKey}>
                  {view === "titles" ? (
                    <ul>
                      {browse.titles.get(letter)?.map((b) => (
                        <BookResult key={b.slug} book={b} go={go} />
                      ))}
                    </ul>
                  ) : (
                    browse.authors.get(letter)?.map((a) => (
                      <section key={a.name} aria-label={a.name}>
                        <h3 className={styles.author}>{a.filed}</h3>
                        <ul>
                          {a.books.map((b) => (
                            <BookResult key={b.slug} book={b} go={go} />
                          ))}
                        </ul>
                      </section>
                    ))
                  )}
                </div>
              )}
            </Browse>
          </>
        ) : (
          <div ref={resultsRef} className={styles.results} onKeyDown={onResultKey}>
            {results.books.length + results.shelves.length === 0 && (
              <p className={styles.none}>
                {copy.none} <q lang="sq">{q.trim()}</q> {copy.noneEnd}
              </p>
            )}
            {books.length > 0 && (
              <section aria-label={copy.books}>
                <h2 className={styles.group}>{copy.books}</h2>
                <ul>
                  {books.map((b) => (
                    <BookResult key={b.slug} book={b} go={go} />
                  ))}
                </ul>
                {results.books.length > SHOWN && <p className={styles.more}>{copy.more.replace("{n}", String(results.books.length - SHOWN))}</p>}
              </section>
            )}
            {results.shelves.length > 0 && (
              <section aria-label={copy.shelves}>
                <h2 className={styles.group}>{copy.shelves}</h2>
                <ul>
                  {results.shelves.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`/?shelf=${c.id}#shelf`}
                        data-result=""
                        className={styles.shelf}
                        onClick={(e) => {
                          if (modified(e)) return;
                          e.preventDefault();
                          openShelf(c.id);
                        }}
                      >
                        <span className={styles.shelfName}>{c.label}</span>
                        <span className="text-muted">
                          {plural(c.slugs.length, "book", "books")} · {copy.shelfCue}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        <p className={styles.privacy}>{copy.privacy}</p>
      </div>
    </dialog>
  );
}

const modified = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

function BookResult({ book, go }: { book: CatalogBook; go: (href: string) => void }) {
  const router = useRouter();
  const href = `/books/${book.slug}`;
  // Prefetch on intent (hover or focus), never while typing (AC4-07); the morph
  // needs the page ready, and intent comes before the click.
  const prefetch = () => router.prefetch(href);
  return (
    <li>
      <Link
        href={href}
        prefetch={false}
        onPointerEnter={prefetch}
        onFocus={prefetch}
        data-result=""
        className={styles.book}
        onClick={(e) => {
          if (modified(e)) return;
          e.preventDefault();
          go(href);
        }}
      >
        {/* A flat cover swatch in the book's own colours (cover colours are catalogue data). */}
        <span
          aria-hidden="true"
          className={styles.swatch}
          style={{ "--paper": book.cover.paper, "--ink": book.cover.ink, "--accent": book.cover.accent } as CSSProperties}
        />
        <span lang={book.titleLang} className={styles.bookTitle}>
          {book.title}
        </span>
        <span className="text-muted">{book.author}</span>
        <span className={styles.bookForm}>{book.form}</span>
      </Link>
    </li>
  );
}

/**
 * Browse by letter (Spec 005): a Titles/Authors switch and the 36-letter strip.
 * Letters that file nothing stay in place, disabled, so the alphabet keeps its
 * shape. The chosen letter's list is passed in as children.
 */
function Browse({
  copy,
  view,
  letter,
  onView,
  onLetter,
  children,
}: {
  copy: SearchCopy;
  view: View;
  letter: string | null;
  onView: (v: View) => void;
  onLetter: (l: string) => void;
  children: ReactNode;
}) {
  const headingId = useId();
  const shelf = view === "titles" ? browse.titles : browse.authors;
  const noun = view === "titles" ? ["title", "titles"] : ["author", "authors"];
  return (
    <section aria-labelledby={headingId} className={styles.browse}>
      <div className={styles.browseHead}>
        <h2 id={headingId} className={styles.group}>
          {copy.browse}
        </h2>
        <div role="group" aria-label={copy.browseBy} className={styles.views}>
          {(["titles", "authors"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} className={styles.view} onClick={() => onView(v)}>
              {v === "titles" ? copy.byTitle : copy.byAuthor}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.browseNote}>{copy.browseNote}</p>
      <div role="group" aria-label={copy.chooseLetter} lang="sq" className={styles.strip}>
        {ALPHABET.map((l) => {
          const n = shelf.get(l)?.length ?? 0;
          return (
            <button
              key={l}
              type="button"
              className={styles.letter}
              aria-pressed={l === letter}
              disabled={n === 0}
              aria-label={`${l}, ${n ? plural(n, noun[0], noun[1]) : `no ${noun[1]}`}`}
              onClick={() => onLetter(l)}
            >
              {l}
            </button>
          );
        })}
      </div>
      {letter && (
        <div className={styles.letterPanel}>
          <p aria-hidden="true" lang="sq" className={styles.bigLetter} key={`${view}-${letter}`}>
            {letter}
          </p>
          {children}
        </div>
      )}
    </section>
  );
}
