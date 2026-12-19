import { footer, navigation } from "@/content/home";

/**
 * Site footer (Spec 002, section 10; RA-6): the accent band, tagline, grouped
 * navigation, positioning line, prototype notice and copyright, closed by an
 * oversized decorative "MARIGO" mark (aria-hidden; the accessible wordmark is in
 * the header). No customer-care, contact or social content (R-HP-07).
 */
export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-accent text-on-accent">
      <div className="mx-auto max-w-wide px-4 pt-[clamp(4rem,8vw,7rem)] pb-6 sm:px-6 lg:px-8">
        <p className="max-w-[16ch] font-serif text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-none">{footer.tagline}</p>

        <nav aria-label="Footer" className="mt-14 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
          {footer.groups.map((group) => (
            <div key={group.label}>
              <p className="text-eyebrow font-semibold uppercase opacity-75">{group.label}</p>
              <ul className="mt-2">
                {group.hrefs.map((href) => {
                  const item = navigation.find((n) => n.href === href);
                  if (!item) return null;
                  return (
                    <li key={href}>
                      <a
                        href={item.href}
                        className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline focus-visible:outline-on-accent"
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Decorative: sized to span the container (6 letters ≈ 90% of the width at 21.5vw). */}
        <p
          aria-hidden="true"
          className="mt-[clamp(3rem,8vw,6rem)] flex justify-between font-sans text-[21.5vw] leading-[0.78] font-bold tracking-[-0.02em] text-on-accent/92 select-none min-[90rem]:text-[19.5rem]"
        >
          {"MARIGO".split("").map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </p>

        <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-on-accent/25 pt-4 text-sm">
          <p>{footer.positioning}</p>
          <p>{footer.prototypeNotice}</p>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
