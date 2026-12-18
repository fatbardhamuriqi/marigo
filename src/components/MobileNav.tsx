"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/content/home";

/**
 * Disclosure menu for small screens. The only Client Component on the page:
 * it needs state to open/close and to close again after an in-page link is chosen.
 */
export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center gap-3 rounded-full px-3 text-[0.9375rem] font-medium"
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
          <span
            className={`h-px w-full bg-foreground transition-transform duration-200 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-full bg-foreground transition-transform duration-200 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </span>
      </button>

      <nav
        id={panelId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 border-b border-border bg-background"
      >
        <ul className="px-4 py-4 sm:px-6">
          {items.map((item) => (
            <li key={item.href} className="border-b border-border last:border-b-0">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-4 font-serif text-[1.75rem] leading-tight font-medium"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
