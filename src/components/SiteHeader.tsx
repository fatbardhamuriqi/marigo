import { navigation } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { paths } from "@/i18n/paths";
import { SiteNav } from "./SiteNav";
import { Wordmark } from "./Wordmark";

/**
 * Site header (Spec 002, section 1): wordmark, navigation centred from 900px, and a
 * full-screen menu below that. The behaviour lives in the SiteNav client island,
 * which receives only the strings it shows (Spec 006, D52). Search is shown (Spec
 * 004, D36), and the language switch (Spec 006, D49); Bag is not (R-HP-10, RE-1).
 */
export function SiteHeader({ lang, t }: { lang: Locale; t: Dictionary }) {
  const items = navigation.map((n) => ({ label: t.common.nav[n.key], href: paths.home(lang, n.section) }));
  return (
    <SiteNav
      lang={lang}
      items={items}
      brand={<Wordmark lang={lang} />}
      tagline={t.common.positioning}
      labels={{ menu: t.common.menu, close: t.common.close, mainNav: t.common.mainNav, search: t.common.search, language: t.common.language }}
      search={{ ...t.search, browse: t.browse, close: t.common.close }}
    />
  );
}
