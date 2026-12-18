import Link from "next/link";

/**
 * Provisional text wordmark. Replace the contents with the official logo when
 * brand assets arrive; keep the link and accessible name ("Marigo").
 */
export function Wordmark() {
  return (
    <Link
      href="/"
      className="justify-self-start text-lg font-bold uppercase leading-none tracking-wordmark text-accent"
    >
      Marigo
    </Link>
  );
}
