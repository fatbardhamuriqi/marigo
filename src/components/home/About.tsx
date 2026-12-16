import { about, sectionIds } from "@/content/home";
import { Eyebrow } from "../Eyebrow";
import { Section } from "../Section";

export function About() {
  const [lede, ...rest] = about.paragraphs;
  return (
    <Section id={sectionIds.about} labelledBy="about-heading" tone="surface">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 id="about-heading" className="mt-4 font-serif text-heading font-medium text-balance">
            {about.heading}
          </h2>
        </div>
        <div className="max-w-2xl lg:pt-10">
          <p className="font-serif text-[1.75rem] leading-snug">{lede}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-lead text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
