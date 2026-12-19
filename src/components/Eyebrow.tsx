import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  /** Use on accent-coloured bands. */
  inverse?: boolean;
  /** Use on the ink band: a pale rose that keeps AA contrast on `foreground`. */
  ink?: boolean;
  className?: string;
};

/** Small uppercase label shown above headings. */
export function Eyebrow({ children, inverse = false, ink = false, className = "" }: EyebrowProps) {
  const color = inverse ? "text-on-accent" : ink ? "text-[color-mix(in_oklab,var(--color-accent)_35%,var(--color-background))]" : "text-accent";
  return (
    <p className={`text-eyebrow font-semibold text-balance uppercase ${color} ${className}`}>{children}</p>
  );
}
