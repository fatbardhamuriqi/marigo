import Link from "next/link";

export const labPages = [
  { href: "/lab", label: "Overview" },
  { href: "/lab/journey", label: "Journey" },
  { href: "/lab/book", label: "Book" },
  { href: "/lab/open", label: "Open book" },
  { href: "/lab/letters", label: "Letters" },
  { href: "/lab/lost", label: "404" },
  { href: "/lab/print", label: "Print" },
  { href: "/lab/shelf", label: "Shelf" },
  { href: "/lab/hero", label: "Hero" },
  { href: "/lab/discover", label: "Discover" },
  { href: "/lab/editorial", label: "Editorial" },
] as const;

/** Persistent lab navigation; makes clear these are prototypes. */
export function LabBar() {
  return (
    <div className="lab-bar sticky top-0 z-40 border-b border-foreground/10 bg-foreground text-background">
      <div className="mx-auto flex max-w-wide items-center gap-x-6 gap-y-1 overflow-x-auto px-4 py-2 text-[0.8125rem] whitespace-nowrap sm:px-6 lg:px-8">
        <span className="font-semibold tracking-[0.14em] uppercase">Marigo Lab</span>
        <span className="hidden text-background/60 md:inline">Prototypes — not the approved homepage</span>
        <nav aria-label="Lab" className="ml-auto">
          <ul className="flex gap-4">
            {labPages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="underline-offset-4 hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
