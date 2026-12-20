import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { paths } from "@/i18n/paths";

/**
 * Provisional text wordmark. Replace the contents with the official logo when
 * brand assets arrive; keep the link and accessible name ("Marigo").
 */
export function Wordmark({ lang }: { lang: Locale }) {
  return (
    <Link
      href={paths.home(lang)}
      className="inline-flex min-h-11 items-center justify-self-start text-lg font-bold uppercase leading-none tracking-wordmark text-accent"
    >
      Marigo
    </Link>
  );
}
