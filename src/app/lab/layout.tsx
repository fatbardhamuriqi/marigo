import type { Metadata } from "next";
import { LabBar } from "@/lab/components/LabBar";
import "@/lab/lab.css";

/**
 * PROTOTYPE LAB — isolated creative prototypes for the immersive direction.
 * Not linked from the site, not indexed, and not the approved homepage (Spec 001).
 * Remove by deleting src/app/lab and src/lab.
 */
export const metadata: Metadata = {
  title: { default: "Lab — Marigo", template: "%s · Marigo Lab" },
  robots: { index: false, follow: false },
};

export default function LabLayout({ children }: LayoutProps<"/lab">) {
  return (
    <>
      <LabBar />
      {children}
    </>
  );
}
