import { About } from "@/components/home/About";
import { Collections } from "@/components/home/Collections";
import { FeaturedAuthors } from "@/components/home/FeaturedAuthors";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { Newsletter } from "@/components/home/Newsletter";
import { ShelfSection } from "@/components/home/ShelfSection";

/** Homepage (Spec 002, in progress under M003): composition only. Content lives in src/content. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedBooks />
      <ShelfSection />
      <Collections />
      <FeaturedAuthors />
      <About />
      <Journal />
      <Newsletter />
    </>
  );
}
