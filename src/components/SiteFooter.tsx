import { footerGroups, navigation } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { paths } from "@/i18n/paths";
import { LanguageSwitch } from "./LanguageSwitch";

/**
 * Site footer (Spec 002, section 10; RA-6): the accent band, tagline, grouped
 * navigation, the language switch (Spec 006, D49), positioning line, prototype
 * notice and copyright, closed by an oversized decorative "MARIGO" mark
 * (aria-hidden; the accessible wordmark is in the header). No customer-care,
 * contact or social content (R-HP-07).
 */
export function SiteFooter({ lang, t }: { lang: Locale; t: Dictionary }) {
  const sectionOf = (key: (typeof navigation)[number]["key"]) => navigation.find((n) => n.key === key)!.section;
  return (
    <footer className="overflow-hidden bg-accent text-on-accent">
      <div className="mx-auto max-w-wide px-4 pt-[clamp(4rem,8vw,7rem)] pb-6 sm:px-6 lg:px-8">
        <p className="max-w-[16ch] font-serif text-[clamp(2.25rem,1.5rem+3vw,4.5rem)] leading-none">{t.common.tagline}</p>

        <nav aria-label={t.common.footerNav} className="mt-14 grid max-w-3xl grid-cols-2 gap-8 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
          {footerGroups.map((group) => (
            <div key={group.key}>
              <p className="text-eyebrow font-semibold uppercase opacity-75">{t.common.footerGroups[group.key]}</p>
              <ul className="mt-2">
                {group.items.map((key) => (
                  <li key={key}>
                    <a
                      href={paths.home(lang, sectionOf(key))}
                      className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline focus-visible:outline-on-accent"
                    >
                      {t.common.nav[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-eyebrow font-semibold uppercase opacity-75">{t.common.language}</p>
            <LanguageSwitch
              lang={lang}
              label={t.common.language}
              show="all"
              className="mt-2"
              linkClassName="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline aria-[current]:font-semibold aria-[current]:underline focus-visible:outline-on-accent"
            />
          </div>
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
          <p>{t.common.positioning}</p>
          <p>{t.common.prototypeNotice}</p>
          <p>{t.common.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
