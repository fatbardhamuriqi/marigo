# Spec 006: Albanian and English

- **Status:** **Approved** (owner, 2026-12-20: "approve all and continue, but default lang to be sq"). D47 changed to Albanian by default; all other decisions as recommended; [ADR 004](../architecture/decisions/004-language-support.md) accepted. **Built in M007** (2026-12-20); automated verification complete ([record](#verification-record-2026-12-20-m007)). D56 and D57 accepted by the owner. Not yet Implemented: Safari, Firefox, real phones and screen readers (O-4), Node.js 24 (O-5), and the content writer's text (O-7).
- **Date:** 2026-12-20
- **Scope:** The whole website in Albanian and English: every page, every visible and announced word, page titles and metadata. The lab stays English (D54). Author pages, commerce and a CMS stay out of scope.
- **Implements:** the vision's prototype item "Exploration of Albanian and English language support"; ADR 001's open question 1; requirements open question 1 and assumption A1.
- **Depends on:** Specs [002](002-homepage-v2.md), [003](003-book-pages.md), [004](004-header-search.md) and [005](005-browse-by-letter.md), whose rules still apply in both languages unless changed here; [ADR 004](../architecture/decisions/004-language-support.md) (proposed with this spec).
- **Requires:** requirement amendments RE-1 to RE-5 below.

## Objective

A reader can use all of Marigo in Albanian or in English, switch at any point without losing their place, and share a link that opens in the language they chose. The site will grow, and a content writer will replace about 90% of today's text (owner, 2026-12-20). So the aim is not today's words. It is a structure where:

- every word lives outside the code, in one place per language, named by what it is for;
- the writer's text can replace ours wholesale, and nothing untranslated can ship by accident;
- adding a page, a book or a third language is filling in data, not changing components.

## What changes

| Before | After |
|--------|-------|
| English interface, Albanian titles marked `lang="sq"` (R-HP-08, A1) | The interface in the reader's language; every title keeps its own `lang` |
| `/`, `/books/[slug]` | `/sq`, `/en`, `/sq/books/[slug]`, `/en/books/[slug]`. Old addresses redirect (D48) |
| No language selector (R-HP-10) | A language switch in the header, menu and footer (D49) |
| Copy in `src/content/*.ts`, plus about a dozen strings written in components | Every word in a dictionary per language or in a catalogue field per language (D52) |
| One page per book | Each page prerendered once per language |

## Addresses and choosing a language

- **Prefixes (D48):** every page sits under `/sq/` or `/en/`, with the same path after it in both. Book slugs do not change. Path words stay English in both (`/sq/books/…`); translated words (`/sq/libra/…`) can come later without touching components.
- **First visit to an address without a prefix (D47):** redirected (307) to the language the reader last chose with the switch, otherwise **Albanian**. The browser's language is not used (owner, 2026-12-20). Query and hash are kept (`/?shelf=poetry#shelf` → `/sq?shelf=poetry#shelf`).
- **Remembering (D50):** using the switch sets a first-party cookie `lang` (`sq` or `en`, one year, `SameSite=Lax`). Nothing else is stored. Reading a prefixed address never sets or changes it.
- **Search engines (D53):** each page declares its language (`<html lang>`), its counterpart (`hreflang` `sq`, `en`, and `x-default` pointing to the address without a prefix), a canonical address, and a title and description in its language.

## The language switch (D49)

- **Header from 900px:** a text link after Search, showing the *other* language in its own name: "Shqip" on English pages, "English" on Albanian ones, with `lang` and `hreflang` on the link. 44px tall.
- **Below 900px:** in the full-screen menu, under the navigation (the header row is already full: wordmark, Search, Menu).
- **Footer, all widths:** "Shqip · English", the current one marked `aria-current`.
- **Behaviour:** it opens the same page in the other language: same book, same shelf curation, same section. Keeping the query and hash needs a few lines in the existing `SiteNav` island; without JavaScript it still opens the same page. The page changes with the cross-fade, not the forward slide (the reader has not moved).
- An open Look inside, a search panel or the menu close on switching.

## Where words live (D52)

**Interface text (dictionaries):** `src/i18n/dictionaries/en.ts` and `sq.ts`.

- **Grouped as the site is:** `common` (header, footer, menu, skip link, page-title pattern), `home` (one group per section), `shelf`, `book`, `lookInside`, `search`, `browse`, `notFound`. The writer finds the hero heading at `home.hero.heading` in both files.
- **Named by purpose, never by the English words**, so replacing a sentence never means renaming a key.
- **No code in them:** plain strings, lists of strings, and `{n}`-style placeholders. Plurals are given as forms (`{ one: "{n} libër", other: "{n} libra" }`) and chosen with `Intl.PluralRules`.
- **English is the contract:** `sq.ts` must have exactly the keys of `en.ts`, or the type check fails and the build stops. Nothing half-translated can ship.
- **Server only:** pages read them with `getDictionary()`. Client Components (shelf, search, Look inside, 404 letters, nav) receive only the strings they show, as props, as now. The browser never downloads a dictionary.

**Catalogue text (fields per language):**

- Unchanged and language-neutral: slugs, titles (always in their own language, with `titleLang`), authors' names, covers, the `origin` / `era` / `form` codes.
- Moved to a value per language: form names ("Novel" / "Roman"), literary context ("Albania" / "Shqipëri"), original-language names, shelf names, short names and notes, and book descriptions.
- **Book descriptions** come from publishers or the owner (O-6), never invented or machine-translated. One may exist in one language only. It is then shown as it is, marked with its `lang`, under the line "Available in English only" / "Vetëm në shqip" (*proposed*).
- **Translated titles** of Albanian books (for example a published English edition) are not shown. A future catalogue field can hold verified ones.

**What is not translated:** titles, authors' names, the wordmark, and the lab.

## Search and browse in both languages

- Search matches book facts in **both** languages, whichever the page is in: "poetry" and "poezi" both find the poetry shelf. This costs well under 1 KB, because shelf and form names are short.
- Browse by letter stays the Albanian alphabet in both languages (Spec 005); only its labels change.
- The privacy line, statuses and counts follow the page language, with plurals (`1 libër`, `2 libra`).

## Placeholder Albanian (D51)

Today's English is itself mostly placeholder (owner-supplied provisional copy, plus copy proposed in Specs 002–005). The Albanian built with this spec is a **placeholder translation by Claude, marked as such in `sq.ts`**. It is there to prove the system, check lengths and layouts, and give the writer a starting structure. It is not for publication. Before the site is shown in Albanian beyond the review group, the content writer or owner replaces it (new open item O-7).

Proposed key terms, to settle early because they appear on every page:

| English | Proposed Albanian | Note |
|---------|-------------------|------|
| Shop | Dyqani | |
| Authors | Autorët | |
| Journal | Shënime | Alternatives: Revista, Blogu |
| About | Rreth nesh | |
| Search | Kërko | |
| Menu / Close | Menyja / Mbyll | |
| Browse the shelf | Shfleto raftin | |
| Open the book / Close the book | Hape librin / Mbylle librin | |
| Back to the shelf | Kthehu te rafti | |
| Page not found | Faqja nuk u gjet | |
| Novel, Poetry, Epic poem, Memoir, Non-fiction | Roman, Poezi, Poemë epike, Kujtime, Ese / Joletërsi | Last one to confirm |
| Titles / Authors (browse) | Titujt / Autorët | |

## The 404 in two languages (D55)

- An address without a prefix is redirected first, so an unknown address arrives as `/en/…` or `/sq/…` and gets the 404 in that language: lost letters, search and links, all translated.
- Unknown book slugs behave as now (Spec 003), in the page language.

## Growth (how the next things fit)

| Later | What it takes |
|-------|---------------|
| The writer's text | Replace values in `en.ts` / `sq.ts`; the type check confirms both are complete |
| A new page or section | Add its group to both dictionaries; its components read from it |
| More books, shelves | Catalogue entries with both languages' fields; a missing one fails the type check |
| A third language | Add it to `locales`, add its dictionary and catalogue fields, add it to the switch (a short list instead of a link) |
| A CMS or catalogue service | It returns the same shapes; `getDictionary()` and the catalogue functions become the seam |
| Prices, dates | `Intl.NumberFormat` / `DateTimeFormat` with `sq` and `en-US` |

## Code (summary; ADR 004 has the reasoning)

- `src/i18n/config.ts`: `locales = ["sq", "en"]`, `defaultLocale = "sq"`, `hasLocale()`, language names.
- `src/i18n/dictionaries/{en,sq}.ts` and `getDictionary()` (reads `next/root-params`).
- `src/proxy.ts`: the redirect for addresses without a prefix (no library). It skips `/_next`, `/lab`, `/covers` and files.
- `app/[lang]/layout.tsx` becomes the site's root layout (with `generateStaticParams` for both languages, as Cache Components requires). `app/[lang]/page.tsx`, `app/[lang]/books/[slug]/page.tsx`, `app/[lang]/not-found.tsx`, and a catch-all that calls `notFound()`.
- `app/lab/layout.tsx`: the lab's own root layout, English, unchanged addresses (D54).
- `src/content/*.ts`: interface copy moves into the dictionaries; `catalog.ts` keeps the data and gains per-language fields.
- No new dependencies. One new Client Component, `LanguageSwitch` (E-10), used by `SiteNav` (RE-5) and the footer: the footer is server-rendered and the switch needs the current address.

## Motion

- Switching language: the page cross-fades (a new `nav-lang` transition type, CSS only, `--dur-1`), with no forward slide and no book morph.
- Everything else unchanged. Reduced motion: instant.

## Performance budget

Same conditions as Spec 002, measured on `/en` and `/sq` and one book page in each language.

| Metric | Budget |
|--------|--------|
| Every page's own JS | at most +1.5 KB over M006 (the switch and the language in every link; was +1 KB, amended by D57) |
| Search chunk | at most 6 KB transferred (Spec 004) |
| LCP, CLS, INP | Spec 002 budgets, in both languages; Albanian text must not cause overflow or extra CLS |
| Redirect for an address without a prefix | one 307, no page rendered for it |

## Acceptance criteria

| ID | Criterion | Traces |
|----|-----------|--------|
| AC6-01 | Every page exists at `/sq/…` and `/en/…`, prerendered; `<html lang>` matches | D48 |
| AC6-02 | `/`, `/books/[slug]` and any address without a prefix redirect to the saved choice, else Albanian, keeping query and hash | D47, D50 |
| AC6-03 | The switch is in the header (≥900px), the menu (<900px) and the footer, 44px, named in its own language; it opens the same page, curation and section in the other language and saves the choice | D49, D50 |
| AC6-04 | No visible or announced interface word in a component file: a scan of `src/components` and `src/app` (outside the lab) finds no user-facing string literals; all come from a dictionary or catalogue field | D52 |
| AC6-05 | Removing one key from `sq.ts` fails `typecheck` (checked once, then restored) | D52 |
| AC6-06 | Both dictionaries are absent from every script the browser loads | D52 |
| AC6-07 | Every title keeps its own `lang` on both language versions; `hreflang`, canonical and per-language titles and descriptions are present | D53 |
| AC6-08 | Search finds "poetry" and "poezi" in both languages; statuses and counts use the page language's plurals | — |
| AC6-09 | No horizontal overflow at 360–1440px in either language, including a stress pass with every Albanian string 40% longer (dev only, not shipped) | — |
| AC6-10 | The 404 appears in the address's language; unknown book slugs as Spec 003 | D55 |
| AC6-11 | The lab works at its unchanged addresses, in English | D54 |
| AC6-12 | Budgets met; all criteria of Specs 002–005 still pass in both languages | — |

## Verification record (2026-12-20, M007)

Production build on Node.js 22.6.0, headless Chrome, Spec 002 budget conditions (390×844 at DPR 2, 4× CPU, about 1.6 Mbps and 150ms latency); the dev server for console output. JS compared like for like with a build of the M006 commit (`3db7b6a`), counting the scripts each page's HTML loads (the legacy `noModule` polyfill excluded on both).

| Criteria | Result | Evidence |
|----------|--------|----------|
| AC6-01 | Pass | 58 static pages: `/sq`, `/en`, 17 books × 2, the lab. `<html lang>` is `sq` or `en` to match |
| AC6-02 | Pass | `/` → 307 `/sq`; with the `lang=en` cookie → `/en`; `/books/free?x=1` → `/sq/books/free?x=1`; `/nowhere` → `/sq/nowhere`; `/lab/letters` is not redirected |
| AC6-03 | Pass | Header from 900px ("English" on Albanian pages, "Shqip" on English ones), the menu below 900px, and the footer ("Shqip · English", current marked). From `/sq?shelf=poetry#shelf` the switch opened `/en?shelf=poetry#shelf` with the Poetry tab selected and the page still at the shelf; the cookie was set (`lang=en`). It is a client navigation (no reload), with the cross-fade. From a book page's footer, `/en/books/kronike-ne-gur` → `/sq/books/kronike-ne-gur` |
| AC6-04 | Pass | Scan of `src/components` and `src/app` (outside the lab): no visible or announced interface words left in code. Found and fixed during the scan: the shelf tabs' hidden " books" and the open book's role name "book" |
| AC6-05 | Pass | Removing `lookInside.roleBook` from `sq.ts` fails `typecheck` (TS2741); an extra key fails too (TS2353). Restored |
| AC6-06 | Pass | No client chunk in the build contains dictionary text (searched for strings only the dictionaries hold, in both languages) |
| AC6-07 | Pass | Titles keep their own `lang` in both languages. Book pages carry `canonical`, `hreflang` `sq`, `en` and `x-default` (`/books/free`), and per-language titles ("Free — Lea Ypi · Marigo") and descriptions |
| AC6-08 | Pass | On `/sq`, "poezi" and "poetry" each find 6 books and the Poetry shelf ("6 libra, 1 raft"); on `/en`, "kadare" → "4 books" |
| AC6-09 | Pass | No horizontal overflow at 360, 390, 768, 1024 and 1440px on the homepage, the longest-titled book page and the 404, in both languages; the search panel and the menu at 360px; the same with every text 40% longer (stress pass in the browser, nothing shipped) |
| AC6-10 | Pass (amended, D56) | The 404 shows in the address's language (`/sq/nowhere`: "Faqja nuk u gjet · Marigo", lost letters and search in Albanian), with `noindex`, with **status 200**, as D56 accepts |
| AC6-11 | Pass | `/lab/*` unchanged and in English, on its own root layout |
| AC6-12 | Pass (amended, D57) | Every page's own JS: **+1.2 KB** homepage, **+1.4 KB** book page and 404 (budget +1 KB, raised to +1.5 KB by D57). LCP: `/sq` 1.76s, `/en` 1.60–1.74s, book pages 1.29–1.37s in both languages; 404 pages 2.3–2.5s (D56). CLS 0 everywhere. Book transitions: the book flies in on `/sq` (one name), the back link and search work; no console errors on dev or production |

**Found and fixed during verification:**

- The switch read the address outside Suspense, which stops the build for addresses unknown in advance. It now reads it inside Suspense; prerendered pages still carry exact links.
- Curation names and notes in both languages were travelling with the shelf's code. They moved to `src/content/curations.ts`, kept on the server, which cut 0.6 KB.
- The 404 for unknown addresses first arrived with an empty page, and the footer jumped (CLS 8–9). A full-height placeholder now holds it: CLS 0.

## Amendments from M007

| ID | Finding | Amendment | Recommendation and decision |
|----|---------|-----------|----------------|
| D56 | Unknown addresses can no longer get HTTP 404 in the usual way. With the root layout under `[lang]`, an unknown address is answered by a page that has already started sending, so the status is 200 with `noindex` (as unknown book slugs already were in Spec 003). The proxy cannot set a status on a rewrite in this Next.js version, and a 404 at routing level (`global-not-found`) is experimental and could not be in the reader's language. These 404s take 2.3–2.5s to LCP under budget conditions (the old static 404: 0.5s) | Spec 003's "Any unknown address → HTTP 404" becomes "→ the 404 page in the address's language, status 200 with `noindex`". Revisit with hosting (a host-level 404 rule) | **Accept** for the prototype; search engines skip `noindex` pages, and readers see the same page. **Accepted** (owner, 2026-12-20) |
| D57 | The switch, and the language code shared by the shelf, search and book links, adds 1.2–1.4 KB to every page against a +1 KB budget | Budget for M007 becomes +1.5 KB | **Accept.** The remaining cost is the switch itself and the code that keeps links in the right language. **Accepted** (owner, 2026-12-20) |

## Requirement amendments (RE)

| ID | Requirement | Change |
|----|-------------|--------|
| RE-1 | R-HP-10 | "There is no cart or account control. A search control appears in the header (Spec 004) and a language switch in the header, menu and footer (Spec 006)." |
| RE-2 | R-HP-08 | "Albanian book titles render correctly (ë, ç). Every title is marked with its own language. The page language is the language of the address (`sq` or `en`)." |
| RE-3 | R-BP-01 | Book pages are at `/{lang}/books/[slug]`; `/books/[slug]` redirects |
| RE-4 | A1; open question 1 | Resolved: the interface is bilingual, Albanian and English, by address |
| RE-5 | E-01 `SiteNav` | Also shows the language switch and keeps the query and hash when switching |

## Owner decisions

The owner approved all recommendations on 2026-12-20, except D47, which the owner changed: Albanian by default.


| ID | Decision | Status |
|----|----------|----------------|
| D47 | First visit without a prefix: the saved choice, otherwise **Albanian** | **Approved as changed by the owner** (recommended was: the browser's language, then English) |
| D48 | Both languages under prefixes (`/sq`, `/en`), same path words and slugs; old addresses redirect | **Approved** (ADR 004) |
| D49 | The switch: header from 900px, menu below, footer always; shows the other language in its own name | **Approved** |
| D50 | Remember the choice in a first-party `lang` cookie, set only by the switch | **Approved.** Without it, a reader who chose English is sent back to Albanian on every bare link |
| D51 | Albanian placeholder by Claude, marked as such; the writer or owner replaces it before wider showing (O-7); key terms as in the table above | **Approved**, and correct any key term now |
| D52 | Interface text in typed dictionaries per language, grouped by page, keyed by purpose; catalogue descriptions and labels as per-language fields; English is the contract | **Approved** (ADR 004) |
| D53 | `hreflang`, canonical, per-language titles and descriptions | **Approved** |
| D54 | The lab stays English, outside the language addresses, on its own root layout | **Approved.** It is internal |
| D55 | 404s in the address's language; addresses without a prefix redirected first | **Approved** |
| D56 | Unknown addresses: the 404 in the address's language, status 200 with `noindex`; revisit with hosting | **Accepted** (owner, 2026-12-20) |
| D57 | Page JS budget for M007: +1.5 KB | **Accepted** (owner, 2026-12-20) |
| — | Accept ADR 004 | **Accepted** |

## Open items added

| ID | Item | When |
|----|------|------|
| O-7 | Replace the placeholder Albanian (and the placeholder English) with the content writer's text | Before the site is shown beyond the review group |
| O-8 | Decide translated path words (`/sq/libra/…`) | When the writer's navigation labels are final |

## Excluded

- Translating book titles or author names; machine-translating descriptions.
- A third language; translated path words (O-8).
- A CMS, an i18n library, or any server beyond the Proxy's redirect.
- Translating the lab.

## Changelog

- 2026-12-20: Drafted at the owner's request ("Albanian and English through all the website; it will grow"). Shaped by the owner's note that about 90% of the text will come from a content writer. Awaiting D47–D55 and ADR 004.
- 2026-12-20: **Approved** by the owner, with D47 changed to Albanian by default. ADR 004 accepted.
- 2026-12-20: **M007 built and verified.** Beyond the draft: unknown addresses use a catch-all page (status 200, D56); `LanguageSwitch` is a new Client Component (E-10); curation words moved to `src/content/curations.ts`; the shelf tabs' count and the open book's role name are translated. D56 and D57 proposed.
- 2026-12-20: D56 and D57 **accepted** by the owner. AC6-10 and AC6-12 pass as amended; the JS budget is +1.5 KB; Spec 003's unknown-address row amended.
