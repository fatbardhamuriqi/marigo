import type { Metadata } from "next";
import { NotFoundView } from "@/components/notfound/NotFoundView";
import { getDictionary, getLang } from "@/i18n/getDictionary";
import { pageTitle } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: pageTitle(t.meta.titleTemplate, t.meta.notFoundTitle) };
}

/** The 404 in the address's language (Spec 003, D27; Spec 006, D55): unknown books and unknown addresses. Next.js adds `noindex`. */
export default async function NotFound() {
  const lang = await getLang();
  return <NotFoundView lang={lang} t={await getDictionary(lang)} />;
}
