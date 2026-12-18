import { Discover } from "@/lab/components/Discover";
import { categories } from "@/lab/catalog";

export const metadata = { title: "Explore literature" };

export default function DiscoverLab() {
  return (
    <section aria-labelledby="disc-h" className="bg-foreground text-background">
      <header className="mx-auto max-w-wide px-4 pt-16 pb-6 sm:px-6 lg:px-12">
        <p className="text-eyebrow font-semibold uppercase text-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-background))]">Prototype 4 · Typographic index</p>
        <h1 id="disc-h" className="mt-3 font-serif text-heading">Explore literature</h1>
        <p className="mt-4 max-w-2xl text-lead text-background/70">
          Desktop: point at a category, or Tab through them. Phone: just scroll — the row in the middle of the screen opens. Links go to the shelf for now.
        </p>
      </header>
      <Discover categories={categories} />
    </section>
  );
}
