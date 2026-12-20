"use client";

import { useParams } from "next/navigation";
import { hasLocale, type Locale } from "./config";

/**
 * The page's language in a Client Component, from the address. Pages outside the
 * language routes (the lab, D54) are English.
 */
export function useLang(): Locale {
  const { lang } = useParams<{ lang?: string }>();
  return hasLocale(lang) ? lang : "en";
}
