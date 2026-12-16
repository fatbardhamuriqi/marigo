import { collections, sectionIds } from "@/content/home";
import { Section } from "../Section";
import { SectionHeading } from "../SectionHeading";

/** Illustrative categories only: tiles are deliberately not links (no catalog routes yet). */
export function Collections() {
  return (
    <Section id={sectionIds.collections} labelledBy="collections-heading">
      <SectionHeading id="collections-heading" eyebrow={collections.eyebrow} title={collections.heading} />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {collections.items.map((item, index) => (
          <li key={item.id} className="flex flex-col rounded-media border border-border bg-surface p-7 lg:p-8">
            <span aria-hidden="true" className="text-sm font-medium text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-8 font-serif text-title font-medium">{item.title}</h3>
            <p lang="sq" className="mt-1 font-serif text-lg text-muted italic">
              {item.albanianTitle}
            </p>
            <p className="mt-4 text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-muted">{collections.notice}</p>
    </Section>
  );
}
