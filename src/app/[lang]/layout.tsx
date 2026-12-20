import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternatesFor } from "@/i18n/metadata";
import { fontVariables } from "../fonts";
import "../globals.css";

/** Both languages are prerendered (Spec 006, D48); Cache Components needs every root parameter listed. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    title: t.meta.siteTitle,
    description: t.meta.siteDescription,
    alternates: alternatesFor(lang, ""),
    openGraph: { locale: lang === "sq" ? "sq_AL" : "en_US" },
  };
}

/**
 * The site's root layout, one per language (Spec 006, ADR 004). `<html lang>` is
 * the address's language; every title inside keeps its own `lang`.
 */
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    // data-scroll-behavior: Next.js skips smooth scrolling during route changes (owner decision X6).
    <html lang={lang} data-scroll-behavior="smooth" className={fontVariables}>
      <body className="min-h-full bg-background font-sans text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-background"
        >
          {t.common.skipToContent}
        </a>
        <SiteHeader lang={lang} t={t} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter lang={lang} t={t} />
      </body>
    </html>
  );
}
