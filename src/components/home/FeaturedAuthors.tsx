import { authors, books, sectionIds } from "@/content/home";
import { Section } from "../Section";
import { SectionHeading } from "../SectionHeading";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

/** Authors of the sample books. No biographies or portraits until verified content exists. */
export function FeaturedAuthors() {
  return (
    <Section id={sectionIds.authors} labelledBy="authors-heading" tone="surface">
      <SectionHeading
        id="authors-heading"
        eyebrow={authors.eyebrow}
        title={authors.heading}
        intro={authors.profileNotice}
      />
      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {authors.items.map((author) => {
          const authorBooks = books.filter((book) => author.bookIds.includes(book.id));
          return (
            <li key={author.id} className="flex gap-6 rounded-media bg-background p-7 lg:p-10">
              <span
                aria-hidden="true"
                className="flex size-16 shrink-0 items-center justify-center rounded-full border border-border font-serif text-2xl text-accent"
              >
                {initials(author.name)}
              </span>
              <div>
                <h3 className="font-serif text-title font-medium">{author.name}</h3>
                <p className="mt-4 text-sm font-medium text-muted">On our shelf</p>
                <ul className="mt-2 space-y-1">
                  {authorBooks.map((book) => (
                    <li key={book.id} lang={book.titleLang} className="font-serif text-lg italic">
                      {book.title}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
