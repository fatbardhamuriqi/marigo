import { About } from "@/components/home/About";
import { Collections } from "@/components/home/Collections";
import { FeaturedAuthors } from "@/components/home/FeaturedAuthors";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { Hero } from "@/components/home/Hero";
import { Journal } from "@/components/home/Journal";
import { Newsletter } from "@/components/home/Newsletter";

/** Homepage (Spec 001): composition only. Content lives in src/content/home.ts. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedBooks />
      <About />
      <Collections />
      <FeaturedAuthors />
      <Journal />
      <Newsletter />
    </>
  );
}
