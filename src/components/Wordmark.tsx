import Link from "next/link";

/**
 * Provisional text wordmark. Replace the contents with the official logo when
 * brand assets arrive; keep the link and accessible name ("Margo").
 */
export function Wordmark() {
  return (
    <Link
      href="/"
      className="text-lg font-bold uppercase leading-none tracking-wordmark text-accent"
    >
      Margo
    </Link>
  );
}
