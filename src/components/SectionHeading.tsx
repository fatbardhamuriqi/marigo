import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  /** ID applied to the <h2>; pair it with the section's `labelledBy`. */
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  inverse?: boolean;
};

/** Eyebrow, serif H2 and optional intro used at the top of each homepage section. */
export function SectionHeading({ id, eyebrow, title, intro, inverse = false }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <Eyebrow inverse={inverse}>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 font-serif text-heading font-medium text-balance">
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 text-lead ${inverse ? "text-on-accent" : "text-muted"}`}>{intro}</p>
      ) : null}
    </div>
  );
}
