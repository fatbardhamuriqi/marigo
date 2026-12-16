import type { SampleBook } from "@/content/home";
import { BookCover, type CoverTone } from "./BookCover";

type BookCardProps = {
  book: SampleBook;
  coverTone?: CoverTone;
};

/** Book presentation for grids: cover on a soft panel, then title, author and form. */
export function BookCard({ book, coverTone }: BookCardProps) {
  return (
    <article>
      <div className="flex aspect-[4/5] items-center justify-center rounded-media bg-surface">
        <div className="w-[56%]">
          <BookCover title={book.title} titleLang={book.titleLang} author={book.author} tone={coverTone} />
        </div>
      </div>
      <h3 lang={book.titleLang} className="mt-6 font-serif text-title font-medium">
        {book.title}
      </h3>
      <p className="mt-1 text-muted">{book.author}</p>
      <p className="mt-3 text-sm text-muted">{book.form}</p>
    </article>
  );
}
