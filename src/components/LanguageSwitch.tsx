"use client";

import { usePathname, useRouter } from "next/navigation";
import { startTransition, Suspense, type MouseEvent } from "react";
import { LANG_COOKIE, languageName, locales, type Locale } from "@/i18n/config";
import { switchLocale } from "@/i18n/paths";

/** Remembers the reader's choice (D50): a first-party cookie holding only the language code. */
function saveChoice(lang: Locale) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * The language switch (Spec 006, D49, D50). Opens the same page in another
 * language, keeping the shelf curation (query) and section (hash), and remembers
 * the choice in a first-party cookie that holds only the language code. Without
 * JavaScript it is a plain link to the same page in the other language.
 *
 * - `other`: one link, the other language in its own name (header and menu).
 * - `all`: every language, the current one marked (footer).
 *
 * The address is read inside Suspense: every known page is prerendered with its
 * exact links; on an address unknown in advance (a 404) the links lead to the
 * other language's homepage until the page hydrates.
 */
export function LanguageSwitch(props: Props) {
  return (
    <Suspense fallback={<Links {...props} pathname={`/${props.lang}`} />}>
      <WithAddress {...props} />
    </Suspense>
  );
}

type Props = { lang: Locale; label: string; show: "other" | "all"; className?: string; linkClassName?: string };

function WithAddress(props: Props) {
  return <Links {...props} pathname={usePathname()} />;
}

function Links({ lang, label, show, className, linkClassName, pathname }: Props & { pathname: string }) {
  const router = useRouter();
  const shown = show === "all" ? locales : locales.filter((l) => l !== lang);

  const go = (e: MouseEvent<HTMLAnchorElement>, to: Locale) => {
    if (to === lang || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    saveChoice(to);
    const href = switchLocale(pathname, to) + window.location.search + window.location.hash;
    startTransition(() => router.push(href, { transitionTypes: ["nav-lang"] }));
  };

  return (
    <ul role="list" aria-label={label} className={className}>
      {shown.map((l) => (
        <li key={l}>
          <a
            href={switchLocale(pathname, l)}
            hrefLang={l}
            lang={l}
            aria-current={l === lang ? "true" : undefined}
            onClick={(e) => go(e, l)}
            className={linkClassName}
          >
            {languageName[l]}
          </a>
        </li>
      ))}
    </ul>
  );
}
