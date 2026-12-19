# Marigo — prototype requirements

- **Status:** Approved for prototype implementation (M002), amended for homepage v2 (RA-1 to RA-9, all applied in M003). This is not approval of a production architecture or the final brand identity.
- **Date:** 2026-12-16 (reconciled in the M002 review)
- **Scope:** **Homepage only**, for the discovery prototype. Requirements for catalog, search and book pages will be added in later revisions.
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
| R-HP-08 | Albanian book titles render correctly (ë, ç) and are marked `lang="sq"`. The page language is English. |

### Navigation

| ID | Requirement |
| -- | ----------- |
| R-HP-09 | The header navigation is Shop, Authors, Journal and About. Every navigation link and call to action leads to a section on the homepage. |
| R-HP-10 | There is no search, cart, account or language-selector control, working or otherwise. |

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
| R-HP-17 | No new npm dependencies, routes, backend, API, database, authentication, commerce integration, CMS or internationalization library. |
| R-HP-18 | Marigo-specific metadata and a provisional favicon replace all Next.js scaffold branding. |
| R-HP-19 | Homepage content uses homepage-local, typed static data (`src/content/home.ts`). This is **not** the final catalog data model (ADR 001 open question). |
| R-HP-20 | **Original content and authorized imagery.** Brand copy is original to Marigo. The visual reference may inspire tone, layout and hierarchy, but its distinctive text (headlines, section headings, taglines, body copy), name, logo, photography and artwork must not be reproduced directly. Common descriptive phrases are not "distinctive text". All imagery is original, generated for the prototype, or licensed. |

### Recorded exceptions

| ID | Exception | Status |
| -- | --------- | ------ |
| E-01 | `SiteNav` is a Client Component: it frosts the always-visible header on scroll where scroll-driven CSS is unsupported (D16), and opens the small-screen menu as a modal dialog. *(Amended by RA-8, M003 step 2: `SiteNav` replaces `MobileNav`.)* Spec 002 adds E-02 `Tilt`, E-03 `Shelf` and E-04 `BookIndex` as their steps land; everything else stays server-first (R-HP-16). | **Accepted** (owner, D2, 2026-12-16; amended D9, 2026-12-18) |
| E-02 | `Tilt` is a Client Component: on pointer move (mouse and pen only) or focus within, it writes CSS variables that tilt the books. It never sets React state per frame and does nothing under reduced motion. First used by the hero. *(Added by RA-8, M003 step 3.)* | **Accepted** (owner, D9, 2026-12-18) |
| E-03 | `Shelf` is a Client Component: curation tabs, spine selection with roving focus, mouse drag scrolling, centring the chosen book and the "View as list" toggle need state. It never captures vertical scrolling, and without JavaScript the server HTML still shows the spines and the first book. *(Added by RA-8, M003 step 5.)* | **Accepted** (owner, D9, 2026-12-18) |
| E-04 | `BookIndex` is a Client Component: on hover-capable screens from 1024px a fan of books follows the pointer (and anchors to keyboard focus); category rows also ask the shelf to open their curation. Touch and narrow screens use CSS only. It never sets React state per frame. *(Added by RA-8, M003 step 6.)* | **Accepted** (owner, D9, 2026-12-18) |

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

## Out of scope

See [Spec 001 › Explicitly excluded](../specs/001-homepage.md#explicitly-excluded). In short: commerce, accounts, search, other routes, data collection, a language selector, real artwork or photography, dark mode, analytics.

## Assumptions (unresolved)

- **A1:** The interface is English, with Albanian book titles in their original form. The language-support decision is open (ADR 001).
- **A3:** The prototype is reviewed locally or by a small group, not promoted publicly.

## Resolved (owner decisions, 2026-12-16)

- **A2 → D4:** Real Albanian titles and author names are approved as illustrative sample data, with no availability, price or inventory claims.
- **A4 → D3:** The "Shop" label is kept for the prototype and links to featured books. The not-open-for-orders notices remain.
- **D3 → D12 (2026-12-18):** From homepage v2, "Shop" links to the shelf instead of featured books ([Spec 002](../specs/002-homepage-v2.md)).

## Open questions

1. Interface language: English-first, Albanian-first or bilingual?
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
