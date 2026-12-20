# ADR 004: Language support with built-in primitives

- **Status:** Accepted
- **Date:** 2026-12-20
- **Deciders:** Project owner (with [Spec 006](../../specs/006-language-support.md), 2026-12-20)
- **Scope:** How Marigo serves Albanian and English: addresses, where text lives, how the language is chosen and remembered, and how a language is added later. It does not cover the words themselves, which a content writer will supply.
- **Relates to:**
  - [ADR 001](001-tech-stack.md), which deferred internationalization libraries "until the language-support decision shows built-in primitives are not enough" and asked: Albanian, English or both? Route-based or not? Which is the default?
  - [Spec 006](../../specs/006-language-support.md), which applies this decision to every page.

## Context

- **Confirmed (owner, 2026-12-20):** both Albanian and English, through the whole website; the website will grow; about 90% of today's text will be replaced by a content writer.
- **Confirmed (vision):** readers are Albanians abroad and international readers interested in Albanian authors; "language preferences of the target audience" is an open question, so neither language can be assumed.
- **Confirmed (installed Next.js 16 docs, `node_modules/next/dist/docs/app/guides/internationalization.md`):** the framework's documented approach needs no library: a root layout under `app/[lang]`, `next/root-params` to read the language in any Server Component, `generateStaticParams` to prerender each language (required with Cache Components), dictionaries loaded on the server, and a Proxy for first visits.
- **Confirmed (code):** copy already lives in data modules (`src/content/home.ts`, `pages.ts`, `catalog.ts`) and reaches Client Components as props. About a dozen strings are still written in components (for example "Menu", "Previous book", the 404 marks' labels, page titles).

## Decision

1. **Addresses:** every page lives under a language prefix, `/sq/…` and `/en/…`, with the same path after it in both languages (`/sq/books/free`, `/en/books/free`). Addresses without a prefix redirect to the reader's language.
2. **Choosing the language:** the address decides. For an address without a prefix, the Proxy uses the reader's saved choice (a first-party `lang` cookie set only by the language switch), otherwise Albanian, the default language (owner, D47). No library.
3. **Interface text:** one dictionary per language (`src/i18n/dictionaries/en.ts`, `sq.ts`), grouped by page and section, keyed by meaning (`home.hero.heading`), never by the English text. The English dictionary's type is the contract: a missing or extra key in another language fails the type check. Dictionaries are loaded on the server only; Client Components receive just the strings they use, so the browser never downloads a dictionary.
4. **Catalogue text:** language-neutral facts stay as they are (slugs, titles in their own language, authors, covers, codes). Words that describe them (forms, literary context, shelf names and notes, book descriptions) become fields with a value per language, the shape a future catalogue or CMS would return.
5. **Formatting:** plurals with `Intl.PluralRules` and dictionary forms; numbers, prices and dates (later) with `Intl` for `sq` and `en-US`; Albanian order with our own table (Spec 005, D46).
6. **Adding a language** is: add its code to `locales`, add its dictionary (the type check lists every missing key), and fill its catalogue fields.

## Rationale

- **Built-ins are enough.** Two languages, static pages and server-rendered text are exactly the case the framework documents. A library would add weight and a vocabulary without removing work.
- **Equal standing.** Both languages are first-class addresses, which suits an audience whose preference is unknown, keeps `hreflang` simple, and leaves room for a third language.
- **Ready for the writer.** Text keyed by meaning, grouped as the pages are, in files with no code in them, can be replaced wholesale. The type check catches anything left untranslated.
- **No cost to pages.** Every page is still prerendered (now once per language), and dictionaries never reach the browser.

## Alternatives considered

| Option | Why not |
|--------|---------|
| English at the root, Albanian under `/sq` | Makes Albanian a variant of English; uneven addresses; harder to add a third language. It does avoid a redirect on first visit (see Consequences) |
| One address, language from a cookie only | Pages could not be prerendered per language, search engines would see one language, and links could not be shared in a given language |
| An i18n library (next-intl and similar) | Not needed for two languages and server-rendered text; a new dependency (ADR 001). Revisit if the writer's workflow needs message formats beyond plurals |
| JSON dictionaries | No type contract between languages; TypeScript modules give the same editing experience with a compile-time check |
| A headless CMS for text now | Out of scope (no CMS). The dictionary and catalogue shapes are the seam a CMS would later fill |

## Consequences

- **Positive:** both languages prerendered; nothing extra in the browser; one place for every word; missing translations caught before they ship; old addresses keep working through redirects.
- **Negative:**
  - A first visit to an address without a prefix costs one redirect (one round trip). Shared and indexed links carry the prefix, so it is mostly the bare domain.
  - A Proxy runs before every request (it returns at once when the prefix is present).
  - The lab moves to its own root layout and stays English; moving between the lab and the site is a full page load.
  - Every page is built twice; the build takes longer.
  - The language cookie is the site's first stored item. It holds only `sq` or `en`, is set only when the reader uses the switch, and is never sent anywhere but this site.
- **Revisit this ADR if:** a third language is planned with different addresses per language (translated path words such as `/sq/libra/`); the content writer needs a CMS; or message formatting beyond plurals is needed.

## Changelog

- 2026-12-20: Proposed with Spec 006.
- 2026-12-20: **Accepted** by the owner, with Albanian as the default language (D47).
