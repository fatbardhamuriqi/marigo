import { newsletter, sectionIds } from "@/content/home";
import { Section } from "../Section";
import { SectionHeading } from "../SectionHeading";

/** Editorial newsletter teaser. Deliberately has no form: nothing is collected or sent. */
export function Newsletter() {
  return (
    <Section id={sectionIds.newsletter} labelledBy="newsletter-heading" tone="accent">
      <SectionHeading id="newsletter-heading" title={newsletter.heading} intro={newsletter.body} inverse />
      <p className="mt-6 text-lead text-on-accent">{newsletter.supporting}</p>
      <p className="mt-10 inline-flex items-center gap-3 font-medium">
        <span aria-hidden="true" className="size-2 rounded-full bg-on-accent" />
        {newsletter.status}
      </p>
    </Section>
  );
}
