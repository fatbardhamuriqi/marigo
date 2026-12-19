import type { ReactNode } from "react";

const variants = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  secondary: "border border-foreground text-foreground hover:bg-background",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
};

/** Pill-shaped call to action. Renders a link because every action in v1 navigates. */
export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[0.9375rem] font-medium transition-colors duration-(--dur-1) motion-reduce:transition-none ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
