import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LANG_COOKIE } from "./i18n/config";

/**
 * Addresses without a language prefix (Spec 006, D47, D48): `/`, `/books/free`,
 * old links. Redirected (307) to the same path in the reader's saved language
 * (the switch's cookie), otherwise Albanian. The query is kept; the browser keeps
 * the hash. Prefixed addresses pass straight through. No library.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1])) return;
  const saved = request.cookies.get(LANG_COOKIE)?.value;
  const url = request.nextUrl.clone();
  url.pathname = `/${hasLocale(saved) ? saved : defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Not Next.js internals, the lab (English, outside the language routes, D54) or files with an extension.
  matcher: ["/((?!_next|lab(?:/|$)|.*\\.[\\w]+$).*)"],
};
