import { About } from "@/components/home/About";
import { Collections } from "@/components/home/Collections";
import { FeaturedAuthors } from "@/components/home/FeaturedAuthors";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { Newsletter } from "@/components/home/Newsletter";
import { ShelfSection } from "@/components/home/ShelfSection";
import { ViewTransition } from "react";
import { pageTransition } from "@/components/book/transitions";

/**
 * Homepage (Spec 002): composition only. Content lives in src/content. Wrapped in
 * the page transition so it slides with book pages (Spec 003).
 */
export default function HomePage() {
  return (
    <ViewTransition {...pageTransition}>
      <Hero />
      <FeaturedBooks />
      <ShelfSection />
      <Collections />
      <FeaturedAuthors />
      <About />
      <Journal />
      <Newsletter />
    </ViewTransition>
  );
}
