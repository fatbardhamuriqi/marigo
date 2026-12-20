# Marigo — prototype requirements

- **Status:** Approved for prototype implementation (M002), amended for homepage v2 (RA-1 to RA-9, applied in M003) and for book pages (RB-1 to RB-4, applied in M004). This is not approval of a production architecture or the final brand identity.
- **Date:** 2026-12-16 (reconciled in the M002 review)
- **Scope:** The homepage, the sample book pages and the 404 page, in Albanian and English (Spec 006), for the discovery prototype. Requirements for a catalog, site search and author pages will be added in later revisions.
- **Related:**
  - [Vision](vision.md)
  - [Design system v0.1](../design/design-system.md), the source of visual values
  - [Spec 002: Homepage v2](../specs/002-homepage-v2.md), which holds the authoritative acceptance criteria and exclusions ([Spec 001](../specs/001-homepage.md) is superseded)

This document states **what** the homepage must achieve. Spec 002 defines **how**, and how each requirement is verified. Requirement IDs are stable.

## Goal

Replace the default scaffold with a polished, responsive, editorial homepage. In one visit it should tell readers what Marigo is: an independent Albanian bookstore based in New York. It validates the visual direction and the content concept before any commerce work.

## Requirements

### Brand and content

| ID | Requirement |
| -- | ----------- |
| R-HP-01 | The homepage presents the brand as **Marigo**, with a text-only, uppercase, burgundy wordmark. |
| R-HP-02 | It includes these sections, in order: header, Typeset hero, featured books, the Marigo Shelf, Explore literature (ink band), authors, our story, journal, newsletter (the letter), footer. It uses the owner-supplied provisional copy plus the proposed copy approved under Spec 002 D11. *(Amended by RA-1, M003 step 7.)* |
| R-HP-03 | Featured books shows the three supplied sample titles from typed static data, as 3D books with form, title and author as text, labelled as samples. Further sample titles may appear in the shelf and indexes. It shows no prices, availability or purchase controls. *(Amended by RA-3, M003 step 4.)* |
| R-HP-04 | Explore literature is a typographic index on the page's one ink band. It lists the shelf curations (Classics, Fiction, Poetry, Kosovo, Contemporary, Diaspora) with title counts; each row is a link that opens the matching curation on the shelf. The owner-supplied category list is retained in content but not shown (D17). *(Amended by RA-4, M003 step 6.)* |
| R-HP-05 | Authors is an index generated from the sample catalogue: each name with its book count and sample titles as visible text. No biographies or portraits. *(Amended by RA-5, M003 step 6.)* |
| R-HP-06 | The newsletter section says it is coming soon and collects, sends or stores nothing. |
| R-HP-07 | The footer contains only the tagline, positioning, grouped navigation of implemented links, a visible prototype / not-open-for-orders notice, the copyright and an oversized decorative wordmark (`aria-hidden`; the accessible wordmark is in the header). It has no invented social profiles, addresses, contact or customer-care details. *(Amended by RA-6, M003 step 2.)* |
| R-HP-08 | Albanian book titles render correctly (ë, ç). Every title is marked with its own language. The page language is the language of the address (`sq` or `en`). *(Amended by RE-2, M007.)* |

### Navigation

| ID | Requirement |
| -- | ----------- |
| R-HP-09 | The header navigation is Shop, Authors, Journal and About. Every navigation link and call to action leads to a section on the homepage or to a book page. Section links are written `/#…` so they work from every page. *(Amended by RB-2, M004.)* |
| R-HP-10 | There is no cart or account control, working or otherwise. A search control appears in the header (Spec 004), and a language switch in the header, menu and footer (Spec 006). *(Amended by RC-1, M005, and RE-1, M007.)* |

### Experience

| ID | Requirement |
| -- | ----------- |
| R-HP-11 | It follows design system v0.1 and the owner's visual reference: warm, editorial, generous whitespace, consistent light theme. |
| R-HP-12 | It is responsive from 360px wide upward with no horizontal overflow. A menu toggle is used on small screens. |
| R-HP-13 | The hero is the Typeset hero: the headline is set large and fluid (≈16.5vw below 640px in four lines; ≈10.6vw + 0.4rem from 640px, capped at 10.5rem), with sample books set into it as decorative 3D objects. From 1024px the last line steps to the right. There is no media panel. The headline reads as plain text to assistive technology. *(Amended by RA-2, M003 step 3; replaces the 40/60 split and the D7 headline sizes.)* |

### Quality

| ID | Requirement |
| -- | ----------- |
| R-HP-14 | It meets WCAG 2.2 AA for contrast, keyboard access, visible focus, landmarks, heading structure and text alternatives. |
| R-HP-15 | Brand colours, typefaces, wordmark and imagery are provisional and can be changed in one place: central tokens, the content module and image slots. |
| R-HP-16 | The page is prerendered as static, with Server Components by default. Client Components need a recorded exception (see below). |
| R-HP-17 | No new npm dependencies, backend, API, database, authentication, commerce integration, CMS or internationalization library. The only routes are `/`, `/books/[slug]` for catalogue books, and the 404 page. *(Amended by RB-1, M004.)* |
| R-HP-18 | Marigo-specific metadata and a provisional favicon replace all Next.js scaffold branding. |
| R-HP-19 | Homepage content uses homepage-local, typed static data (`src/content/home.ts`). This is **not** the final catalog data model (ADR 001 open question). |
| R-HP-20 | **Original content and authorized imagery.** Brand copy is original to Marigo. The visual reference may inspire tone, layout and hierarchy, but its distinctive text (headlines, section headings, taglines, body copy), name, logo, photography and artwork must not be reproduced directly. Common descriptive phrases are not "distinctive text". All imagery is original, generated for the prototype, or licensed. |

### Book pages (added by RB-4, M004)

| ID | Requirement |
| -- | ----------- |
| R-BP-01 | Every book in the sample catalogue has a static page at `/{lang}/books/[slug]` (`/books/[slug]` redirects; Spec 006, RE-3) showing only catalogue data: title (with its language), author, form, original language, the translator for a translation (D61), literary context, the curations it sits in, and up to four related books. A description appears only when supplied by the owner or a publisher, with its source. |
| R-BP-02 | Book pages follow the honesty rules of R-HP-03 and R-HP-05: a sample notice; no prices, availability, purchase controls or placeholders for them; no invented descriptions, quotations, years or biographies. |
| R-BP-03 | Opening a book from the homepage carries the book into its page (the shelf → page transition) within Motion System v0.1; reduced motion makes it instant, and browser history navigation never animates. |
| R-BP-04 | Unknown addresses show a 404 page in the site's design, inside the site header and footer, with `noindex`. |
| R-BP-05 | Look inside on the homepage shelf: choosing a book opens it on the shelf as a preview (title page and catalogue details from data, placeholder text pages, clearly labelled), its neighbours moved aside, without leaving the homepage. *(Spec 003, D35, replacing D34.)* |

### Recorded exceptions

| ID | Exception | Status |
| -- | --------- | ------ |
| E-01 | `SiteNav` is a Client Component: it frosts the always-visible header on scroll where scroll-driven CSS is unsupported (D16), and opens the small-screen menu as a modal dialog. *(Amended by RA-8, M003 step 2: `SiteNav` replaces `MobileNav`.)* Spec 002 adds E-02 `Tilt`, E-03 `Shelf` and E-04 `BookIndex` as their steps land; everything else stays server-first (R-HP-16). It also shows Search and handles `/` (RC-2, M005). | **Accepted** (owner, D2, 2026-12-16; amended D9, 2026-12-18) |
| E-02 | `Tilt` is a Client Component: on pointer move (mouse and pen only) or focus within, it writes CSS variables that tilt the books. It never sets React state per frame and does nothing under reduced motion. First used by the hero. *(Added by RA-8, M003 step 3.)* | **Accepted** (owner, D9, 2026-12-18) |
| E-03 | `Shelf` is a Client Component: curation tabs, spine selection with roving focus, mouse drag scrolling, centring the chosen book and the "View as list" toggle need state. It never captures vertical scrolling, and without JavaScript the server HTML still shows the spines and the first book. *(Added by RA-8, M003 step 5.)* It also links to book pages, names the opened book for the transition and reads `?shelf=` on load. *(Amended by RB-3, M004.)* | **Accepted** (owner, D9, 2026-12-18; amended D22, 2026-12-19) |
| E-04 | `BookIndex` is a Client Component: on hover-capable screens from 1024px a fan of books follows the pointer (and anchors to keyboard focus); category rows also ask the shelf to open their curation. Touch and narrow screens use CSS only. It never sets React state per frame. *(Added by RA-8, M003 step 6.)* | **Accepted** (owner, D9, 2026-12-18) |
| E-05 | `LostLetters` is a Client Component: the 404's tappable letters whose dots and tail are put back. *(Spec 003, D27, M004.)* | **Accepted** (owner, D27, 2026-12-19) |
| E-06 | `CatalogSearch` is a Client Component: the 404's search over the sample catalogue, entirely in the browser; nothing typed leaves the page. *(Spec 003, D28, M004.)* | **Accepted** (owner, D28, 2026-12-19) |
| E-07 | `BookLink`, `MorphBook` and `MorphTarget` (one client module): they set a book's view-transition name only on the book being opened, so the transition never sees two books with one name. Found necessary in M004: featured and related books are server-rendered. *(Spec 003, D31.)* | **Accepted** (owner, D31, 2026-12-19) |
| E-08 | `OpenBook`, loaded lazily by the shelf, is a Client Component: a book whose pages turn by drag, click and keys, written to CSS variables without React state per frame. The shelf (E-03) owns which book is open and its page. *(Spec 003, D35, M004.)* | **Accepted** (owner, D35, 2026-12-19) |
| E-09 | `SearchPanel`, loaded lazily by `SiteNav`, is a Client Component: the header search's dialog, field, insert buttons and results, all in the browser; also browse by letter (Spec 005, RD-1). *(Spec 004, D36, M005; Spec 005, M006.)* | **Accepted** (owner, D36, 2026-12-19) |
| E-10 | `LanguageSwitch` is a Client Component: it links to the same page in the other language, keeps the query and hash, and saves the choice in the `lang` cookie (Spec 006, D49, D50). Used by `SiteNav` and the footer. *(Spec 006, M007.)* | **Accepted** (owner, Spec 006, 2026-12-20) |

## Approved amendments (take effect with M003)

The owner approved amendments RA-1 to RA-9 on 2026-12-18 ([Spec 002](../specs/002-homepage-v2.md#requirement-amendments-approved-d9), D9). They describe homepage v2. Each requirement row above is rewritten when the M003 step that implements it lands, so this document never describes a homepage that does not exist yet.

| ID | Amends | Change |
| -- | ------ | ------ |
| RA-1 | R-HP-02 | The ten sections and order in Spec 002. **Applied** (step 7) |
| RA-2 | R-HP-13 | The Typeset hero replaces the 40/60 split and media panel. **Applied** (step 3) |
| RA-3 | R-HP-03 | Books may be shown as 3D objects; further sample titles may appear in the shelf and indexes. **Applied** (step 4) |
| RA-4 | R-HP-04 | Categories become links that open the matching shelf curation on the page. **Applied** (step 6) |
| RA-5 | R-HP-05 | An author index from sample data, with visible sample titles; still no biographies or portraits. **Applied** (step 6) |
| RA-6 | R-HP-07 | The oversized decorative mark and grouped footer navigation; content rules unchanged. **Applied** (step 2) |
| RA-7 | R-HP-19 | `src/content/catalog.ts`, a typed static sample catalogue; still not the final catalog model |
| RA-8 | R-HP-16, E-01 | E-01 amended (`SiteNav`), plus exceptions E-02 `Tilt`, E-03 `Shelf` and E-04 `BookIndex`. E-01 **applied** (step 2), E-02 **applied** (step 3), E-03 **applied** (step 5), E-04 **applied** (step 6) |
| RA-9 | New R-HP-21 | Motion System v0.1, reduced-motion behaviour, no scroll hijacking, and Spec 002's performance budget |

## Approved amendments for book pages (take effect with M004)

The owner approved amendments RB-1 to RB-4 on 2026-12-19 ([Spec 003](../specs/003-book-pages.md#requirement-amendments-approved-d22), D22). As with RA-1 to RA-9, each requirement above is rewritten when the M004 step that implements it lands.

| ID | Amends | Change |
| -- | ------ | ------ |
| RB-1 | R-HP-17 | Allow exactly two kinds of route: `/books/[slug]` for catalogue books, and the 404 page. **Applied** (M004) |
| RB-2 | R-HP-09 | Links may also lead to book pages; section links are written `/#…` so they work from every page. **Applied** (M004) |
| RB-3 | E-03 | The shelf may link to book pages and read `?shelf=` on load (client side). **Applied** (M004) |
| RB-4 | New R-BP-01 to R-BP-04 | Book pages for every catalogue book, with the honesty rules of R-HP-03 and R-HP-05; the shelf → page transition within the motion system; a 404 page in the site's design. **Applied** (M004) |

## Approved amendments for header search (take effect with M005)

Approved on 2026-12-19 ([Spec 004](../specs/004-header-search.md), D36).

| ID | Amends | Change |
| -- | ------ | ------ |
| RC-1 | R-HP-10 | A search control may appear in the header; still no cart, account or language selector. **Applied** (M005) |
| RC-2 | E-01 | `SiteNav` also shows the Search button, handles `/`, and lazily loads the search panel (E-09). **Applied** (M005) |

## Approved amendments for language support (take effect with M007)

Approved on 2026-12-20 ([Spec 006](../specs/006-language-support.md)).

| ID | Requirement | Change |
|----|-------------|--------|
| RE-1 | R-HP-10 | A language switch appears in the header, menu and footer; still no cart or account. **Applied** (M007) |
| RE-2 | R-HP-08 | The page language is the address's language; every title keeps its own. **Applied** (M007) |
| RE-3 | R-BP-01 | Book pages at `/{lang}/books/[slug]`; old addresses redirect. **Applied** (M007) |
| RE-4 | A1; open question 1 | Resolved: bilingual by address, Albanian by default. **Applied** (M007) |
| RE-5 | E-01 | `SiteNav` also shows the language switch (E-10). **Applied** (M007) |

## Out of scope

See [Spec 001 › Explicitly excluded](../specs/001-homepage.md#explicitly-excluded). In short: commerce, accounts, search, other routes, data collection, a language selector, real artwork or photography, dark mode, analytics.

## Assumptions (unresolved)

- ~~**A1:** The interface is English, with Albanian book titles in their original form.~~ Resolved by Spec 006 (RE-4): Albanian and English, by address; Albanian by default.
- **A3:** The prototype is reviewed locally or by a small group, not promoted publicly.

## Resolved (owner decisions, 2026-12-16)

- **A2 → D4:** Real Albanian titles and author names are approved as illustrative sample data, with no availability, price or inventory claims.
- **A4 → D3:** The "Shop" label is kept for the prototype and links to featured books. The not-open-for-orders notices remain.
- **D3 → D12 (2026-12-18):** From homepage v2, "Shop" links to the shelf instead of featured books ([Spec 002](../specs/002-homepage-v2.md)).

## Open questions

1. ~~Interface language: English-first, Albanian-first or bilingual?~~ Resolved (Spec 006): bilingual, Albanian by default.
2. When does the newsletter get a backend? This needs an ADR (data collection, privacy).
3. Node.js 24 runtime verification is pending. Checks so far ran on Node 22.6.0 (see [Spec 001 › Verification record](../specs/001-homepage.md#verification-record-2026-12-16-after-the-brand-rename)).

## Changelog

- 2026-12-16: Homepage requirements drafted. Approved for implementation via M002.
- 2026-12-16 (M002 review): Supplied copy adopted (old A5, "copy not received", removed). Collections set to English labels. R-HP-13 now has the 40/60 split and headline sizes. R-HP-19 added (homepage-local data). Client Component exception E-01 recorded. Out-of-scope list moved to Spec 001 to remove duplication.
- 2026-12-16 (brand rename): **Margo → Marigo** throughout. Owner decisions D1–D7 applied:
  - R-HP-20 added: original content and the reproduction boundary
  - E-01 accepted
  - A2 and A4 resolved
  - R-HP-13 now allows fluid headline sizing at intermediate widths
- 2026-12-18: D8 resolved (visual details accepted into provisional design system v0.1). All homepage owner decisions D1–D8 are now resolved.
- 2026-12-18: Amendments RA-1 to RA-9 approved for homepage v2 (Spec 002, D9) and recorded above; they take effect with M003. D12 recorded.
- 2026-12-19 (M003 step 2): RA-6 applied to R-HP-07 (new footer) and RA-8 applied to E-01 (`SiteNav` replaces `MobileNav`).
- 2026-12-19 (M003 step 3): RA-2 applied to R-HP-13 (Typeset hero); exception E-02 (`Tilt`) recorded.
- 2026-12-19 (D16): E-01 wording updated; the header stays visible while scrolling.
- 2026-12-19 (M003 step 4): RA-3 applied to R-HP-03 (featured books as 3D objects).
- 2026-12-19 (M003 step 5): exception E-03 (`Shelf`) recorded. D12 is now live: Shop and "Explore the collection" lead to the shelf.
- 2026-12-19 (M003 step 6): RA-4 and RA-5 applied (category and author indexes); E-04 (`BookIndex`) recorded; D17 recorded under R-HP-04.
- 2026-12-19 (M003 step 7): RA-1 applied to R-HP-02; all ten Spec 002 sections are in place.
- 2026-12-19 (M003 step 8): all amendments applied; references point to Spec 002.
- 2026-12-19: Amendments RB-1 to RB-4 approved for book pages (Spec 003, D22); they take effect with M004.
- 2026-12-19 (M004): RB-1 to RB-4 applied: R-HP-09 and R-HP-17 amended, R-BP-01 to R-BP-04 added, E-03 amended, E-05 and E-06 recorded. E-07 recorded as proposed (Spec 003, D31).
- 2026-12-19: E-07 accepted (D31).
- 2026-12-19 (D34): R-BP-05 (Look inside on the shelf) and E-08 added.
- 2026-12-19 (D35): R-BP-05 and E-08 reworded: the book opens on the shelf itself; the dialog is gone.
- 2026-12-19: RC-1 and RC-2 approved for header search (Spec 004, D36); they take effect with M005.
- 2026-12-19 (M005): RC-1 and RC-2 applied; E-09 recorded.
- 2026-12-20 (M006): E-09 also covers browse by letter (Spec 005, RD-1).
- 2026-12-20: RE-1 to RE-5 approved with Spec 006 (owner: Albanian by default).
- 2026-12-20 (M007): RE-1 to RE-5 applied; E-10 recorded. Scope now includes both languages.
- 2026-12-20: R-BP-01 also lists the translator for a translated book (O-1, D61).
