import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDictionary } from "@/i18n/getDictionary";
import { pageTitle } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: pageTitle(t.meta.titleTemplate, t.meta.notFoundTitle), robots: { index: false } };
}

/**
 * Any unknown address under a language prefix shows that language's 404 (Spec 006,
 * D55). The address is read inside Suspense, like an unknown book slug (Spec 003):
 * the page's shell has already been sent, so the status is 200 and Next.js adds
 * `noindex` (D56).
 */
export default function UnknownPage({ params }: PageProps<"/[lang]/[...rest]">) {
  return (
    // The fallback holds the footer below the fold while the 404 streams in (CLS 0).
    <Suspense fallback={<div className="min-h-svh bg-background" />}>
      <Missing params={params} />
    </Suspense>
  );
}

async function Missing({ params }: { params: PageProps<"/[lang]/[...rest]">["params"] }) {
  await params;
  notFound();
  return null;
}
