import { books, featuredBooks, sectionIds } from "@/content/home";
import { BookCard } from "../books/BookCard";
import type { CoverTone } from "../books/BookCover";
import { Section } from "../Section";
import { SectionHeading } from "../SectionHeading";

const coverTones: CoverTone[] = ["accent", "ink", "paper"];

export function FeaturedBooks() {
  return (
    <Section id={sectionIds.featuredBooks} labelledBy="featured-books-heading" tone="light">
      <SectionHeading
        id="featured-books-heading"
        eyebrow={featuredBooks.eyebrow}
        title={featuredBooks.heading}
        intro={featuredBooks.intro}
      />
      <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book, index) => (
          <li key={book.id}>
            <BookCard book={book} coverTone={coverTones[index % coverTones.length]} />
          </li>
        ))}
      </ul>
      <p className="mt-12 text-sm text-muted">{featuredBooks.sampleNotice}</p>
    </Section>
  );
}
