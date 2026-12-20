"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useLayoutEffect, useState, useSyncExternalStore, ViewTransition, type ReactNode } from "react";
import { paths } from "@/i18n/paths";
import { useLang } from "@/i18n/useLang";
import { morphName } from "./transitions";

/*
 * Which book is "armed" for the shelf → page morph (Spec 003, Level 3).
 *
 * A book can appear twice on one page (featured and on the shelf). Two elements
 * with one view-transition name make the browser skip the morph, so only the book
 * that was clicked carries the name, and arming one book disarms every other.
 * Pages are kept alive when you leave them (Cache Components), so this also stops
 * a book armed earlier from clashing with the next one.
 */
let armedId: string | null = null;
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** One morph source: `armed` while it is the book being opened; `arm()` makes it so. */
export function useMorph() {
  const id = useId();
  const armed = useSyncExternalStore(
    subscribe,
    () => armedId === id,
    () => false,
  );
  const arm = () => {
    armedId = id;
    listeners.forEach((fn) => fn());
  };
  return { armed, arm };
}

/** Whether this component's page is showing (false while Cache Components keeps it hidden). */
function useShown() {
  const [shown, setShown] = useState(true);
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => {
      cancelAnimationFrame(frame);
      setShown(false);
    };
  }, []);
  return shown;
}

/**
 * Wraps a book in its shared transition only while `armed` and on a showing page;
 * the tree shape never changes. A hidden page drops the name, so it never clashes
 * with the book page it opened (React counts hidden elements too). The cost: the
 * book flies into its page but not back to the shelf; going back slides the page.
 */
export function MorphBook({ slug, armed, children }: { slug: string; armed: boolean; children: ReactNode }) {
  const named = useShown() && armed;
  return (
    // Keyed by whether it is named: React releases a name only when the element
    // unmounts, so gaining or losing the name remounts it (identical markup).
    <ViewTransition key={named ? "named" : "plain"} name={named ? morphName(slug) : undefined} share={named ? "book-morph" : "none"} default="none">
      {/* preserve-3d: the shelf's books are 3D all the way down. */}
      <div style={{ transformStyle: "preserve-3d" }}>{children}</div>
    </ViewTransition>
  );
}

/**
 * A link to a book page whose book flies into the page. Used where books are
 * server-rendered (featured, related books); the shelf and the 404 search use
 * useMorph and MorphBook inside their own islands. Links prefetch the whole page,
 * so the destination book is ready when the morph starts.
 */
export function BookLink({ slug, book, children, className }: { slug: string; book: ReactNode; children?: ReactNode; className?: string }) {
  const { armed, arm } = useMorph();
  const lang = useLang();
  return (
    <Link href={paths.book(lang, slug)} prefetch transitionTypes={["nav-forward"]} onClick={arm} className={className}>
      <MorphBook slug={slug} armed={armed}>
        {book}
      </MorphBook>
      {children}
    </Link>
  );
}

/**
 * The destination book on a book page. Cache Components keeps a visited page
 * alive but hidden; a hidden page must not keep the book's name, or opening the
 * same book again from the homepage would mount two elements with one name. So the
 * name is dropped while the page is hidden and restored when it shows. A fresh
 * visit (push navigation) remounts the book via `bfcacheId`, so the name is there
 * when the morph starts; back and forward keep it as it was (they never animate).
 */
export function MorphTarget({ slug, children }: { slug: string; children: ReactNode }) {
  const { bfcacheId } = useRouter();
  return (
    <NamedWhileShown key={bfcacheId} slug={slug}>
      {children}
    </NamedWhileShown>
  );
}

function NamedWhileShown({ slug, children }: { slug: string; children: ReactNode }) {
  const shown = useShown();
  return (
    <ViewTransition key={shown ? "named" : "plain"} name={shown ? morphName(slug) : undefined} share={shown ? "book-morph" : "none"} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
