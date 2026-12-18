import Link from "next/link";
import type { CSSProperties } from "react";
import { Book3D } from "@/lab/components/Book3D";
import { Tilt } from "@/lab/components/Tilt";
import { getBook } from "@/lab/catalog";

export const metadata = { title: "Overview" };

const concepts = [
  {
    key: "A",
    name: "The Living Bookstore",
    idea: "Warm, cinematic, physical. The homepage as a reading table in good light.",
    signature: "Still lifes of books at several depths; pointer and scroll parallax; books you can pick up.",
    strengths: "Immediately warm and tactile. Needs no copy to feel like a bookshop.",
    weaknesses: "Wants real photography to reach its ceiling; risks feeling like a product render without it.",
    cost: "Low–medium. CSS 3D only.",
    see: [{ href: "/lab/hero", label: "Hero A — Reading table" }, { href: "/lab/book", label: "Physical book" }],
  },
  {
    key: "B",
    name: "The Literary Gallery",
    idea: "Oversized serif typography and asymmetric editorial layouts — a cultural institution's confidence.",
    signature: "Books set into headlines like glyphs; a typographic index; the Marigo/Marigona name moment; ink-reveal reading.",
    strengths: "Most original and most ownable. Typography carries the identity, so it survives placeholder imagery.",
    weaknesses: "Depends on the final typeface; can turn cold if the warmth of objects is removed.",
    cost: "Low. Mostly CSS; scroll effects are native.",
    see: [{ href: "/lab/hero", label: "Hero B — Typeset" }, { href: "/lab/discover", label: "Typographic index" }, { href: "/lab/editorial", label: "Editorial" }],
  },
  {
    key: "C",
    name: "The Digital Literary World",
    idea: "Exploration first: shelves to browse, books to take down, pages that open from the book you chose.",
    signature: "The Marigo Shelf; shelf → book page shared-element transition; curations as tabs.",
    strengths: "The interaction people remember and share. Makes browsing itself the pleasure.",
    weaknesses: "If everything is Level 3, nothing is. Needs strict restraint to stay a usable shop.",
    cost: "Medium. One client island; native View Transitions.",
    see: [{ href: "/lab/shelf", label: "The Marigo Shelf" }, { href: "/lab/books/kronike-ne-gur", label: "Book page" }],
  },
];

const labels = [
  ["Approved (unchanged)", "Cream/burgundy palette tokens, Cormorant Garamond + DM Sans, text wordmark, owner copy, sample titles (D4), no commerce."],
  ["New proposals", "Motion System v0.1 (3 levels, tokens in lab.css); ink band for the typographic index; physical-book component; Typeset hero; shelf; letter newsletter; oversized footer mark; immersive nav (Search and Bag left out until commerce, X4)."],
  ["Assumptions", "Generated covers stand in for licensed art; generated book dimensions stand in for catalogue data; journal headlines beyond the first are placeholders."],
];

export default function LabOverview() {
  const hero = getBook("pallati-i-endrrave")!;
  return (
    <div className="bg-surface-light">
      <section className="mx-auto grid max-w-wide items-center gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:px-12 lg:pt-20">
        <div>
          <p className="text-eyebrow font-semibold text-accent uppercase">Immersive exploration · December 2026</p>
          <h1 className="mt-4 font-serif text-[clamp(3rem,1.6rem+5vw,6.5rem)] leading-[0.92] tracking-[-0.02em]">
            Albanian literature, <em className="text-accent">set in</em> New York editorial design.
          </h1>
          <p className="mt-6 max-w-xl text-lead text-muted">
            Working prototypes, not mock-ups. Everything here runs on the existing stack with <strong className="font-semibold text-foreground">zero new
            dependencies</strong>: CSS 3D, native scroll-driven animation and React&apos;s built-in View Transitions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/lab/journey" className="hero-btn hero-btn--primary">
              Experience the recommended journey
            </Link>
            <Link href="/lab/shelf" className="hero-btn hero-btn--ghost">
              Try the shelf
            </Link>
          </div>
        </div>
        <Tilt max={14} className="grid h-[28rem] place-items-center [perspective:1400px]" style={{ "--ry": "-24deg", "--rx": "4deg", "--lift-z": "40px" } as CSSProperties}>
          <Link href={`/lab/books/${hero.slug}`} prefetch aria-label={`Open ${hero.title} by ${hero.author}`}>
            <Book3D book={hero} width="clamp(190px, 20vw, 260px)" />
          </Link>
        </Tilt>
      </section>

      <section aria-labelledby="concepts-h" className="bg-background py-20">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-12">
          <h2 id="concepts-h" className="font-serif text-heading">
            Three directions
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-media border border-border bg-border lg:grid-cols-3">
            {concepts.map((c) => (
              <li key={c.key} className="flex flex-col gap-4 bg-background p-6 lg:p-8">
                <p className="font-serif text-[4rem] leading-none text-accent">{c.key}</p>
                <h3 className="font-serif text-title">{c.name}</h3>
                <p>{c.idea}</p>
                <dl className="grid gap-3 text-[0.9375rem]">
                  {(
                    [
                      ["Signature", c.signature],
                      ["Strengths", c.strengths],
                      ["Weaknesses", c.weaknesses],
                      ["Technical cost", c.cost],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-sm font-semibold">{k}</dt>
                      <dd className="text-muted">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm font-medium">
                  {c.see.map((s) => (
                    <li key={s.href + s.label}>
                      <Link href={s.href} className="underline underline-offset-4 hover:text-accent">
                        {s.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="rec-h" className="py-20">
        <div className="mx-auto grid max-w-wide gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-12">
          <div>
            <p className="text-eyebrow font-semibold text-accent uppercase">Recommendation</p>
            <h2 id="rec-h" className="mt-3 font-serif text-heading">
              B as the frame, A as the material, C as the one big moment.
            </h2>
          </div>
          <div className="grid gap-5 text-lead text-muted">
            <p>
              <strong className="text-foreground">Typography leads</strong> (B): it is the most ownable layer and survives until photography and the
              final typeface arrive. <strong className="text-foreground">Books are physical everywhere</strong> (A): one component, from hero to page.{" "}
              <strong className="text-foreground">The shelf is the single Level-3 experience</strong> (C) — everything else stays Level 1–2, so the page
              feels choreographed rather than busy.
            </p>
            <p>
              Rhythm: loud hero → warm featured → signature shelf → expressive index → quiet authors and story → editorial journal → intimate letter →
              closing footer.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="status-h" className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-wide px-4 sm:px-6 lg:px-12">
          <h2 id="status-h" className="font-serif text-title">
            What is decided, proposed and assumed
          </h2>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            {labels.map(([k, v]) => (
              <div key={k} className="border-t border-foreground pt-4">
                <dt className="font-semibold">{k}</dt>
                <dd className="mt-2 text-[0.9375rem] text-muted">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-muted">
            Full write-up: <code>docs/design/explorations/immersive-direction.md</code>. The approved homepage (Spec 001) is unchanged.
          </p>
        </div>
      </section>
    </div>
  );
}
