"use client";

import { useRef } from "react";

/** The letters many keyboards lack. */
export const INSERT_LETTERS = ["ë", "Ë", "ç", "Ç"];

/**
 * Insert buttons for ë, Ë, ç and Ç at the caret (Spec 003, AC3-19; Spec 004).
 * A click on a button takes focus first in Chrome, so the caret is remembered as
 * the user types and on blur; Safari keeps focus, so it is read live then.
 * Before the field is used, letters are added at the end.
 */
export function useLetterInsert(value: string, setValue: (v: string) => void, max: number) {
  const input = useRef<HTMLInputElement>(null);
  const caret = useRef<[number, number] | null>(null);

  const remember = () => {
    const el = input.current;
    if (el) caret.current = [el.selectionStart ?? el.value.length, el.selectionEnd ?? el.value.length];
  };

  const insert = (ch: string) => {
    const el = input.current;
    if (!el) return;
    if (document.activeElement === el) remember();
    const [s, e] = caret.current ?? [value.length, value.length];
    const start = Math.min(s, value.length);
    const end = Math.min(e, value.length);
    const next = (value.slice(0, start) + ch + value.slice(end)).slice(0, max);
    const at = Math.min(start + ch.length, next.length);
    caret.current = [at, at];
    setValue(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(at, at);
    });
  };

  return { input, insert, remember };
}
