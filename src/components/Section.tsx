import type { ReactNode } from "react";
import { Container } from "./Container";

const tones = {
  background: "bg-background text-foreground",
  surface: "bg-surface text-foreground",
  light: "bg-surface-light text-foreground",
  accent: "bg-accent-strong text-on-accent",
} as const;

export type SectionTone = keyof typeof tones;

type SectionProps = {
  id: string;
  /** ID of the section's heading, used as its accessible name. */
  labelledBy: string;
  tone?: SectionTone;
  children: ReactNode;
};

/** A full-width page band with the shared vertical rhythm and a centred container. */
export function Section({ id, labelledBy, tone = "background", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-4 py-section ${tones[tone]}`}>
      <Container>{children}</Container>
    </section>
  );
}
