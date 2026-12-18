import { Shelf } from "@/lab/components/Shelf";
import { curations } from "@/lab/catalog";

export const metadata = { title: "The Marigo Shelf" };

export default function ShelfLab() {
  return (
    <section aria-labelledby="shelf-h" className="bg-surface-light">
      <header className="mx-auto max-w-page px-4 pt-16 pb-6 sm:px-6 lg:px-8">
        <p className="text-eyebrow font-semibold text-accent uppercase">Prototype 3 · Signature experience</p>
        <h1 id="shelf-h" className="mt-3 font-serif text-heading">The Marigo Shelf</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted">
          Browse by spine, as in a bookshop. Swipe, drag or scroll sideways; use ← → on the keyboard. Choose a spine to take the book off the shelf.
        </p>
      </header>
      <Shelf curations={curations} />
    </section>
  );
}
