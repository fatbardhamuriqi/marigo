import { hero } from "@/content/home";
import { ButtonLink } from "../ButtonLink";
import { Container } from "../Container";
import { Eyebrow } from "../Eyebrow";
import { HeroMedia } from "./HeroMedia";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-background">
      <Container className="grid gap-12 pt-12 pb-section lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:pt-14">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-heading" className="mt-7 font-serif text-display font-medium">
            {hero.heading}
          </h1>
          <p className="mt-8 max-w-xl text-lead text-muted">{hero.body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={hero.primaryAction.href}>{hero.primaryAction.label}</ButtonLink>
            <ButtonLink href={hero.secondaryAction.href} variant="secondary">
              {hero.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
        <HeroMedia image={hero.image} />
      </Container>
    </section>
  );
}
