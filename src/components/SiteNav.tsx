"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { NavItem } from "@/content/home";

/**
 * Site navigation (Spec 002, exception E-01 amended; replaces MobileNav).
 *
 * - Hides after 400px of downward scroll; returns on any upward scroll or when
 *   focus moves inside it. Frosted after 40px. State is written to data
 *   attributes on the DOM, so scrolling never re-renders React.
 * - Below 900px the links live in a full-screen native modal <dialog>: focus
 *   moves into it, Escape and "Close" close it, choosing a link closes it, and
 *   focus returns to "Menu".
 * - Motion: transform and opacity only (ADR 003); none under reduced motion.
 *   The menu's entrance animations restart each time the dialog opens, because
 *   a closed dialog is display: none.
 */
export function SiteNav({ items, brand, tagline }: { items: NavItem[]; brand: ReactNode; tagline: string }) {
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = header.current;
    if (!el) return;
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      el.toggleAttribute("data-solid", y > 40);
      if (y > 400 && y > last + 4) el.setAttribute("data-hidden", "");
      else if (y < last - 4 || y <= 400) el.removeAttribute("data-hidden");
      last = y;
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
      <header
        ref={header}
        onFocusCapture={() => header.current?.removeAttribute("data-hidden")}
        className="site-nav sticky top-0 z-40 transition-[translate,background-color,box-shadow] duration-(--dur-2) ease-(--ease-out) data-hidden:-translate-y-full data-solid:bg-surface-light/88 data-solid:shadow-[0_1px_0_var(--color-border)] data-solid:backdrop-blur-md motion-reduce:transition-none"
      >
        <div className="mx-auto grid h-18 w-full max-w-wide grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:px-8 min-[900px]:grid-cols-[1fr_auto_1fr]">
          {brand}

          <nav aria-label="Main" className="hidden min-[900px]:block">
            <ul className="flex items-center gap-8">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative inline-flex min-h-11 items-center text-[0.9375rem] font-medium after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-(--dur-2) after:ease-(--ease-out) hover:after:origin-left hover:after:scale-x-100 motion-reduce:after:transition-none"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="justify-self-end">
            <button
              ref={menuButton}
              type="button"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
              className="inline-flex min-h-11 items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium min-[900px]:hidden"
            >
              Menu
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
        aria-label="Menu"
        onClose={() => menuButton.current?.focus()}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-accent-strong p-0 text-on-accent animate-menu-in backdrop:bg-transparent motion-reduce:animate-none"
      >
        <div className="grid h-full grid-rows-[auto_1fr_auto] px-4 pt-3 pb-8 sm:px-6">
          <div className="flex min-h-15 items-center justify-between">
            <span aria-hidden="true" className="text-lg leading-none font-bold tracking-wordmark uppercase">
              Marigo
            </span>
            <button type="button" onClick={close} className="inline-flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] font-medium focus-visible:outline-on-accent">
              Close
            </button>
          </div>
          <nav aria-label="Main" className="self-center">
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
          <p className="text-sm text-on-accent/85">{tagline}</p>
        </div>
      </dialog>
    </>
  );
}
