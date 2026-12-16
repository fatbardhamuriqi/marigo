import { journal, sectionIds } from "@/content/home";
import { Eyebrow } from "../Eyebrow";
import { Section } from "../Section";
import { SectionHeading } from "../SectionHeading";

/** Journal teaser with one complete reading note. No journal routes or CMS in v1. */
export function Journal() {
  const { note } = journal;
  return (
    <Section id={sectionIds.journal} labelledBy="journal-heading">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading id="journal-heading" eyebrow={journal.eyebrow} title={journal.heading} intro={journal.intro} />
        <article className="rounded-media bg-surface p-8 sm:p-10 lg:p-14">
          <Eyebrow>{note.label}</Eyebrow>
          <h3 className="mt-5 font-serif text-[2rem] leading-tight font-medium">
            {note.titleSegments.map((segment) =>
              segment.lang ? (
                <em key={segment.text} lang={segment.lang}>
                  {segment.text}
                </em>
              ) : (
                <span key={segment.text}>{segment.text}</span>
              ),
            )}
          </h3>
          {note.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lead">
              {paragraph}
            </p>
          ))}
        </article>
      </div>
    </Section>
  );
}
