"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#featured", label: "Shop" },
  { href: "#shelf", label: "Shelf" },
  { href: "#authors", label: "Authors" },
  { href: "#journal", label: "Journal" },
  { href: "#story", label: "About" },
];

/**
 * Immersive navigation (proposal). Hides while reading down, returns on any
 * upward scroll, turns to frosted paper once past the hero. Search and Bag are
 * left out until commerce exists (owner decision X4; R-HP-10). Mobile menu is a
 * native modal <dialog>: focus trap, Escape and an inert page come for free.
 */
export function LabNav() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
        setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <>
      <header className="nav" data-hidden={hidden ? "" : undefined} data-solid={solid ? "" : undefined} onFocusCapture={() => setHidden(false)}>
        <div className="nav__inner">
          <Link href="/lab/journey" className="nav__mark">
            Marigo
          </Link>
          <nav aria-label="Main">
            <ul className="nav__links">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav__tools">
            <button ref={menuBtn} type="button" className="nav__menu-btn" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
              Menu
            </button>
          </div>
        </div>
      </header>

      <dialog ref={dialog} className="menu" aria-label="Menu" onClose={() => menuBtn.current?.focus()}>
        <div className="menu__inner">
          <div className="menu__top">
            <span className="font-bold tracking-[0.24em] uppercase">Marigo</span>
            <button type="button" onClick={close} className="min-h-11 px-2">
              Close
            </button>
          </div>
          <ul className="menu__links">
            {links.map((l, i) => (
              <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
                <a href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="menu__foot">Independent Albanian Bookstore · New York</p>
        </div>
      </dialog>
    </>
  );
}
