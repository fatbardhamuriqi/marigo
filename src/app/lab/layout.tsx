import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDictionary } from "@/i18n/getDictionary";
import { LabBar } from "@/lab/components/LabBar";
import { fontVariables } from "../fonts";
import "../globals.css";
import "@/lab/lab.css";

/**
 * PROTOTYPE LAB — isolated creative prototypes for the immersive direction.
 * Not linked from the site, not indexed, and not the approved homepage (Spec 001).
 * Remove by deleting src/app/lab and src/lab.
 *
 * Its own root layout, in English, outside the language addresses (Spec 006, D54):
 * moving between the lab and the site is a full page load.
 */
export const metadata: Metadata = {
  title: { default: "Lab — Marigo", template: "%s · Marigo Lab" },
  robots: { index: false, follow: false },
};

export default async function LabLayout({ children }: LayoutProps<"/lab">) {
  const t = await getDictionary("en");
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontVariables}>
      <body className="min-h-full bg-background font-sans text-foreground">
        <SiteHeader lang="en" t={t} />
        <main id="main" tabIndex={-1} className="outline-none">
          <LabBar />
          {children}
        </main>
        <SiteFooter lang="en" t={t} />
      </body>
    </html>
  );
}
