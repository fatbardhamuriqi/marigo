import { ViewTransition } from "react";
import { pageTransition } from "@/components/book/transitions";
import { About } from "@/components/home/About";
import { Collections } from "@/components/home/Collections";
import { FeaturedAuthors } from "@/components/home/FeaturedAuthors";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { Newsletter } from "@/components/home/Newsletter";
import { ShelfSection } from "@/components/home/ShelfSection";
import { getDictionary, getLang } from "@/i18n/getDictionary";

/**
 * Homepage (Spec 002): composition only. Words come from the page language's
 * dictionary (Spec 006); structure from src/content. Wrapped in the page
 * transition so it slides with book pages (Spec 003).
 */
export default async function HomePage() {
  const lang = await getLang();
  const t = await getDictionary(lang);
  return (
    <ViewTransition {...pageTransition}>
      <Hero t={t.home.hero} />
      <FeaturedBooks lang={lang} t={t.home.featured} />
      <ShelfSection lang={lang} t={t} />
      <Collections lang={lang} t={t.home.collections} />
      <FeaturedAuthors lang={lang} t={t.home.authors} />
      <About t={t.home.about} />
      <Journal t={t.home.journal} />
      <Newsletter t={t.home.newsletter} />
    </ViewTransition>
  );
}
