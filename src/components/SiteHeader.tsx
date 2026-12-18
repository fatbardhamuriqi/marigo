import { navigation } from "@/content/home";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { Wordmark } from "./Wordmark";

/**
 * Site header: wordmark left, navigation centred on desktop, disclosure menu on mobile.
 * The right-hand column is intentionally empty; search and cart are out of scope (Spec 001).
 */
export function SiteHeader() {
  return (
    <header className="relative border-b border-border bg-background">
      <Container
        width="wide"
        className="flex h-18 items-center justify-between lg:grid lg:h-22 lg:grid-cols-[1fr_auto_1fr]"
      >
        <Wordmark />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.9375rem] font-medium transition-colors duration-200 hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div aria-hidden="true" className="hidden lg:block" />

        <MobileNav items={navigation} />
      </Container>
    </header>
  );
}
