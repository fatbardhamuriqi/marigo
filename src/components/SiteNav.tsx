"use client";

import { lazy, Suspense, useEffect, useEffectEvent, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { LanguageSwitch } from "./LanguageSwitch";
import type { SearchCopy } from "./search/SearchPanel";
import styles from "./SiteNav.module.css";

/** The search panel loads on hover or focus of the Search button, on "/", or when opened (Spec 004). */
const SearchPanel = lazy(() => import("./search/SearchPanel"));
const preloadSearch = () => void import("./search/SearchPanel");

/**
 * Site navigation (Spec 002, exception E-01 amended; replaces MobileNav).
 *
 * - Always visible: the header stays at the top while the page scrolls (owner
 *   decision D16, 2026-12-19). Its frosted background fades in over the first
 *   6rem of scroll, linked to the scroll position (CSS scroll-driven animation in
 *   SiteNav.module.css). Without that support, this island sets data-solid after
 *   40px and the background fades in over --dur-2. Scrolling never re-renders React.
 * - Below 900px the links live in a full-screen native modal <dialog>: focus
 *   moves into it, Escape and "Close" close it, choosing a link closes it, and
 *   focus returns to "Menu".
 * - Search (Spec 004, RC-2): a Search button at every width, and "/" anywhere
 *   outside a text field, open the lazily loaded search panel (E-09); closing it
 *   returns focus to whatever opened it.
 * - Language (Spec 006, D49): the switch sits after Search from 900px and in the
 *   menu below that. All text arrives as props, in the page's language.
 * - Motion: transform and opacity only (ADR 003); none under reduced motion.
 *   The menu's entrance animations restart each time the dialog opens, because
 *   a closed dialog is display: none.
 */
export function SiteNav({
  lang,
  items,
  brand,
  tagline,
  labels,
  search,
}: {
  lang: Locale;
  items: { label: string; href: string }[];
  brand: ReactNode;
  tagline: string;
  labels: { menu: string; close: string; mainNav: string; search: string; language: string };
  search: SearchCopy;
}) {
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [searching, setSearching] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const openSearch = () => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    preloadSearch();
    setSearching(true);
  };
  const closeSearch = (restoreFocus: boolean) => {
    setSearching(false);
    if (restoreFocus) requestAnimationFrame(() => opener.current?.focus());
  };

  // "/" opens search, unless the reader is typing or another dialog is open.
  const onSlash = useEffectEvent((e: KeyboardEvent) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest("input, textarea, select, [contenteditable='true']") || document.querySelector("dialog[open]")) return;
    e.preventDefault();
    openSearch();
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => onSlash(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Fallback only: browsers with scroll-driven animation ignore data-solid (see the CSS module).
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    let ticking = false;
    const update = () => {
      el.toggleAttribute("data-solid", window.scrollY > 40);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <>
      <header ref={header} className={`site-nav ${styles.header}`}>
        <div className="mx-auto grid h-18 w-full max-w-wide grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:px-8 min-[900px]:grid-cols-[1fr_auto_1fr]">
          {brand}

          <nav aria-label={labels.mainNav} className="hidden min-[900px]:block">
            <ul className="flex items-center gap-8">
              {items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="group inline-flex min-h-11 min-w-11 items-center justify-center text-[0.9375rem] font-medium">
                    <span className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-(--dur-2) after:ease-(--ease-out) group-hover:after:origin-left group-hover:after:scale-x-100 motion-reduce:after:transition-none">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 justify-self-end">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={openSearch}
              onPointerEnter={preloadSearch}
              onFocus={preloadSearch}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 rounded-full px-3 text-[0.9375rem] font-medium"
            >
              <span aria-hidden="true" className={styles.lens} />
              <span className="max-[399px]:sr-only">{labels.search}</span>
            </button>
            <LanguageSwitch
              lang={lang}
              label={labels.language}
              show="other"
              className="hidden min-[900px]:block"
              linkClassName="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-[0.9375rem] font-medium underline-offset-4 hover:underline"
            />
            <button
              ref={menuButton}
              type="button"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
              className="inline-flex min-h-11 items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium min-[900px]:hidden"
            >
              {labels.menu}
              <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
                <span className="h-px w-full bg-foreground" />
                <span className="h-px w-full bg-foreground" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        aria-label={labels.menu}
        onClose={() => menuButton.current?.focus()}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-accent-strong p-0 text-on-accent animate-menu-in backdrop:bg-transparent motion-reduce:animate-none"
      >
        <div className="grid h-full grid-rows-[auto_1fr_auto] px-4 pt-3 pb-8 sm:px-6">
          <div className="flex min-h-15 items-center justify-between">
            <span aria-hidden="true" className="text-lg leading-none font-bold tracking-wordmark uppercase">
              Marigo
            </span>
            <button type="button" onClick={close} className="inline-flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium focus-visible:outline-on-accent">
              {labels.close}
            </button>
          </div>
          <nav aria-label={labels.mainNav} className="self-center">
            <ul className="grid gap-1">
              {items.map((item, i) => (
                <li key={item.href} className="animate-rise motion-reduce:animate-none" style={{ animationDelay: `calc(160ms + ${i} * var(--stagger-2))` } as CSSProperties}>
                  <a
                    href={item.href}
                    onClick={close}
                    className="inline-block font-serif text-[clamp(3rem,14vw,6rem)] leading-[1.02] focus-visible:outline-on-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="text-sm text-on-accent/85">{tagline}</p>
            <LanguageSwitch
              lang={lang}
              label={labels.language}
              show="other"
              linkClassName="inline-flex min-h-11 items-center rounded-full border border-on-accent/40 px-4 text-[0.9375rem] font-medium focus-visible:outline-on-accent"
            />
          </div>
        </div>
      </dialog>

      {searching && (
        <Suspense fallback={null}>
          <SearchPanel copy={search} onClose={closeSearch} />
        </Suspense>
      )}
    </>
  );
}
