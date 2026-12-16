import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  /** `page` for content (default); `wide` for edge-leaning chrome such as the header. */
  width?: "page" | "wide";
  className?: string;
};

/** Centred page container with the shared horizontal gutters. */
export function Container({ children, width = "page", className = "" }: ContainerProps) {
  const maxWidth = width === "wide" ? "max-w-wide" : "max-w-page";
  return (
    <div className={`mx-auto w-full ${maxWidth} px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
