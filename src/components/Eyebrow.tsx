import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  /** Use on accent-coloured bands. */
  inverse?: boolean;
  className?: string;
};

/** Small uppercase label shown above headings. */
export function Eyebrow({ children, inverse = false, className = "" }: EyebrowProps) {
  const color = inverse ? "text-on-accent" : "text-accent";
  return (
    <p className={`text-eyebrow font-semibold text-balance uppercase ${color} ${className}`}>{children}</p>
  );
}
