# Spec 001: Homepage (prototype v1)

- **Status:** **Superseded** by [Spec 002](002-homepage-v2.md) on 2026-12-19, when M003 replaced this homepage. Kept for history; it no longer describes the live code. (Previously Implemented: M002 closed 2026-12-18, decisions D1–D8.)
- **Date:** 2026-12-16 (final M002 reconciliation, brand renamed to Marigo)
- **Implements:** R-HP-01 to R-HP-20 and exception E-01 from [requirements](../product/requirements.md)
- **Depends on:** [Design system v0.1](../design/design-system.md) · [ADR 001](../architecture/decisions/001-tech-stack.md)
- **Does not depend on:** ADR 002 (shadcn/ui, Proposed)

This spec *was* the authoritative source for homepage v1. For the current homepage, see Spec 002.

## Objective and scope

A polished, responsive, editorial homepage that introduces Marigo, presents sample books, collections, authors and a journal note, and is honest that the store is a prototype. It is built with the existing stack, with no commerce, no data collection and no new routes or dependencies.

## Content and section structure

All copy lives in `src/content/home.ts`. It is owner-supplied provisional copy, with D1 changes applied. Items marked *functional* are notices, labels and captions the owner approved under D5.

| # | Section | Anchor | Content | Band |
|---|---------|--------|---------|------|
| 1 | Header | n/a | Wordmark "MARIGO" (→ `/`). Navigation: Shop, Authors, Journal, About. Mobile: "Menu" / "Close" toggle *(functional)* | `background`, hairline divider |
| 2 | Hero | n/a | Eyebrow "Independent Albanian Bookstore · New York". H1 "Stories worth bringing home." Description as supplied. Buttons "Explore the collection" and "Our story". Media placeholder captioned "Prototype placeholder · Photography to come" *(functional)* | `background` |
| 3 | Featured books | `#featured-books` | Eyebrow "From our bookshelves". H2 "Stories to discover." Description as supplied. Three cards: *Pallati i ëndrrave* (Ismail Kadare, Novel), *Vargjet e lira* (Migjeni, Poetry), *Kronikë në gur* (Ismail Kadare, Novel). Notice: "Sample titles for our prototype — not yet available to order." *(functional)* | `surface-light` |
| 4 | About | `#about` | Eyebrow "The story behind Marigo". H2 "Home is sometimes found between the pages." Four supplied paragraphs (the name comes from Marigona); the first is shown as a serif lede | `background` |
| 5 | Collections | `#collections` | Eyebrow "Find your next story". H2 "A shelf for every reader." Six tiles with English labels and descriptions: Fiction, Poetry, Little readers, Albanian voices, History & culture, Translated literature. Not links. Notice: "Illustrative categories — collections are not yet browsable." *(functional)* | `surface-light` |
| 6 | Featured authors | `#authors` | Eyebrow "The voices behind the stories". H2 "Meet the voices on our shelves." Description as supplied. Cards for Ismail Kadare and Migjeni: decorative initials, "On our shelf" *(functional)* and their sample titles. Notice: "Author profiles are coming soon." *(functional)* | `background` |
| 7 | Journal | `#journal` | Eyebrow "The Marigo journal". H2 "On books, belonging and everything in between." Description as supplied. Note labelled "Reading note" *(functional)*: H3 "Reading as a way of coming home." plus the supplied paragraph | `surface-light` |
| 8 | Newsletter | `#newsletter` | H2 "Good stories travel far." Description as supplied. Supporting text "Be part of Marigo's next chapter." Status: "Newsletter coming soon." No form | `accent-strong` |
| 9 | Footer | n/a | Wordmark. Tagline "Rooted in Albanian stories. Open to the world." Positioning "Independent Albanian Bookstore · New York". Navigation. "© 2026 Marigo" *(functional)*. "Prototype — not yet open for orders." *(functional)* | `background`, hairline divider |

## Navigation destinations

| Control | Destination |
|---------|-------------|
| Wordmark (header, footer) | `/` |
| Shop (D3) | `#featured-books` |
| Authors | `#authors` |
| Journal | `#journal` |
| About | `#about` |
| Explore the collection | `#featured-books` |
| Our story | `#about` |
| Skip to content | `#main` |

There are no other links. Books, collections and authors are not linked.

## Responsive behaviour

| Width | Behaviour |
|-------|-----------|
| < 768px | Header: wordmark and menu toggle. Hero: text, then 4:3 media. Headline about 48–56px. Books and collections: 1 column (2 from 640px). Authors: stacked |
| 768–1023px | Header: inline navigation on the right. Hero: stacked. Books: 2 columns. Authors: 2 columns |
| ≥ 1024px | Header: wordmark, centred navigation, empty right column. Hero: 40/60 (`2fr`/`3fr`) with 1:1 media. Headline scales fluidly to about 80–96px at large desktop widths (about 93px at 1440). It is not forced to 80px at intermediate widths (D7). Books and collections: 3 columns. About and Journal: two columns |

## Component behaviour

- **Server-first.** `page.tsx` only composes the sections. Header and footer are rendered in `layout.tsx`.
- **`MobileNav` (exception E-01, Accepted, the only Client Component):**
  - a `button` with `aria-expanded` and `aria-controls`, labelled "Menu" or "Close"
  - the panel opens below the header
  - Escape closes it and returns focus to the button
  - choosing a link closes it
- **`Wordmark`**: a text link to `/`, sized to its content (it does not stretch inside the header grid).
- **`ButtonLink`**: an `<a>` styled as a pill. Every v1 action navigates.
- **`BookCover` / `BookCard`**:
  - fixed 2:3 frame
  - the typographic placeholder is `aria-hidden`, because the title and author appear as text
  - optional `image` renders licensed artwork with `object-contain`
- **`HeroMedia`**: `hero.image` set to `null` renders the labelled placeholder (`<figure>` + `<figcaption>`). `{ src, alt }` renders `next/image` (`object-cover`) in the same frame.
- **Sections:** each has an `id` and `aria-labelledby`. `scroll-margin-top` keeps the heading visible after a jump.
- **Data:** homepage-local typed static data (R-HP-19). It is not a catalog or commerce model. Real titles and author names are illustrative samples (D4).

## Accessibility requirements

- One `<h1>`, `<h2>` per section, `<h3>` for items. No skipped levels.
- Landmarks: `<header>`, `<nav aria-label="Main">`, `<main id="main">`, `<nav aria-label="Footer">`, `<footer>`.
- A "Skip to content" link is the first focusable element.
- Every interactive element can be reached by keyboard and shows a 2px accent `:focus-visible` outline.
- Text and background pairings are AA or better.
- Decorative graphics are `aria-hidden`; placeholder captions are real text.
- Albanian titles are wrapped in `lang="sq"`; the page is `lang="en"`.
- Smooth scrolling is off under `prefers-reduced-motion`.

## Acceptance criteria (authoritative)

The Traces column maps each criterion to its sources:

- **O-n:** the original 23 criteria in the pre-M002 draft
- **R-n:** the 15 criteria in the first M002 implementation report

### Content and brand

| ID | Criterion | Traces |
|----|-----------|--------|
| AC-01 | No visible Next.js scaffold branding, and no remaining "Margo" in page text or metadata. | R-1, O-7 |
| AC-02 | The text wordmark "MARIGO" (uppercase, burgundy, tracked) appears in header and footer and links to `/`. Design system v0.1 is applied consistently. | R-2, O-1 |
| AC-03 | All nine sections are present in order, with the copy listed in this spec. | R-3, O-3/4/5 |
| AC-04 | Exactly the three sample books with authors, labelled as samples. No prices, availability or purchase controls. | O-3, R-HP-03, D4 |
| AC-05 | Visible prototype honesty: a "not yet open for orders" notice in the footer, and sample notices for books and collections. | O-2 (amended), D3, D6 |
| AC-06 | Collections: six English-labelled tiles that are not links. Authors: no biographies or portraits. Newsletter: no form or input, with a "coming soon" status. | R-HP-04/05/06 |
| AC-07 | Albanian characters render correctly in the intended typeface. Albanian titles carry `lang="sq"`; the page is `lang="en"`. | R-9, O-6 |
| AC-08 | **Original content (R-HP-20):** none of the reference template's distinctive text (headlines, section headings, taglines, body copy), name, logo, photography or artwork is reproduced directly. All imagery is original, generated or licensed. Tone, layout and hierarchy may draw on the reference. | O-7, R-1, D1 |

### Navigation

| ID | Criterion | Traces |
|----|-----------|--------|
| AC-09 | Every link and call to action goes to `/` or an existing on-page anchor, as in the destinations table. No 404s or external links. | R-7, O-8 |
| AC-10 | After an anchor jump, the target section heading is visible in the viewport. | O-9 |
| AC-11 | Mobile menu behaves as specified: toggle state, Escape closes and returns focus, link selection closes it. | component behaviour |

### Visual and responsive

| ID | Criterion | Traces |
|----|-----------|--------|
| AC-12 | Components use semantic token utilities only. A search for raw colour values in `src/components`, `page.tsx` and `layout.tsx` finds nothing. | R-8, O-11 |
| AC-13 | Changing a token value in `globals.css` changes every usage without editing components. | O-12, R-HP-15 |
| AC-14 | Desktop hero: two columns at about 40/60, headline 80–96px at 1440px, with fluid sizing between breakpoints (D7). | R-4, R-HP-13 |
| AC-15 | Mobile hero: one column, text before media, headline 48–56px at 360–390px. | R-5, R-HP-13 |
| AC-16 | No horizontal overflow at 360, 390, 768, 1024 and 1440px. Layouts match the responsive table. | R-6, O-13 |
| AC-17 | Serif for headings, titles and names. Sans for body, navigation, eyebrows, wordmark and buttons. No serif text below 1.25rem. Pill buttons. | O-14 |
| AC-18 | Book imagery keeps its natural 2:3 proportions. | R-10 |
| AC-19 | The structure follows the visual reference: header with divider and centred navigation, split hero, lighter band with a 3-up book grid. | O-10 |

### Accessibility

| ID | Criterion | Traces |
|----|-----------|--------|
| AC-20 | One `<h1>`, no skipped heading levels, the specified landmarks, and the skip link as first focusable element. | R-12, O-15/16 |
| AC-21 | Keyboard operable, with a visible focus outline on every interactive element. | R-11, O-17 |
| AC-22 | Decorative graphics are `aria-hidden`. Titles and authors are present as text. | O-18 |
| AC-23 | All rendered text meets AA contrast. | O-19 |

### Technical

| ID | Criterion | Traces |
|----|-----------|--------|
| AC-24 | Marigo title and description metadata, plus a provisional favicon. | R-12 |
| AC-25 | `/` is prerendered as static. `MobileNav` (E-01) is the only Client Component. | O-20 (amended), R-HP-16, D2 |
| AC-26 | No new dependencies, routes, backend, API, database, authentication, commerce, CMS or internationalization library. | R-13, O-21 |
| AC-27 | `lint`, `typecheck` and `build` pass, the Node.js version used is reported, and the checks run under the declared runtime (Node 24.x). | R-14, O-22 |
| AC-28 | No browser console errors or warnings under `next start` or `next dev`. | O-23 |
| AC-29 | Documentation matches the implementation, and unresolved assumptions are listed. | R-15 |

### What changed from the earlier criteria

- **Dropped as obsolete** (superseded by owner instructions):
  - O-2's top preview bar (D6). The honesty requirement is kept as AC-05.
  - O-3/O-4 counts (4 books → 3; 3 collections → 6).
- **Omitted from the 15-item report and restored:**
  - O-9 → AC-10
  - O-12 → AC-13
  - O-14 → AC-17
  - O-18 → AC-22
  - O-19 → AC-23
  - O-23 → AC-28
  - O-13's 360px and 1024px widths → AC-16
  - O-10 → AC-19
  - O-7 → AC-08
- **Amended:**
  - O-20's "no Client Components" is replaced by AC-25 and E-01 (Accepted).
  - The earlier AC-08a/08b split is merged into AC-08. It now separates original, inspired-by copy (allowed) from direct reproduction of distinctive reference text (prohibited), per D1.

## Explicitly excluded

- Search, cart, account and language-selector controls, working or decorative
- Prices, availability, purchase actions, inventory claims
- Catalog, book, author, collection or journal routes
- Newsletter form, email collection, any data sent from the page
- Backend, API, database, authentication, Shopify or Stripe, CMS, internationalization library, shadcn/ui or other new dependencies
- Invented author biographies, portraits, social profiles, addresses or contact details
- Real cover artwork, photography, reproduction of the reference's text, branding or assets
- Dark mode, analytics

## Owner decisions

| ID | Decision | Resolution (2026-12-16) |
|----|----------|-------------------------|
| D1 | Reference wording | **Resolved.** "The current shelf" → "From our bookshelves". "Books to begin with." → "Stories to discover." "Stories worth bringing home." retained. Original-content rule clarified (R-HP-20, AC-08) |
| D2 | Client Component exception | **Accepted:** E-01 (`MobileNav`). Architecture stays server-first |
| D3 | "Shop" label | **Retained** for the prototype, linking to `#featured-books`, with not-open-for-orders notices kept |
| D4 | Real titles as sample data | **Approved** as illustrative samples, with no availability, price or inventory claims |
| D5 | Functional notices, accessibility labels, placeholder captions | **Approved** as implemented |
| D6 | Top preview bar | **Removal approved.** Section and footer notices retained |
| D7 | Intermediate-width headline sizing | **Current fluid sizing approved.** No forced 80px minimum where it would hurt wrapping or layout |
| D8 | Visual details (section background order, type scale, corner radii, softened book-cover shadow, burgundy newsletter section) | **Approved (2026-12-18)** as part of provisional design system v0.1. Subject to revision when official brand assets arrive |

### Required assets

| Asset | Where it goes | Dimensions / format |
|-------|---------------|---------------------|
| Hero photograph | `public/images/`, referenced from `hero.image` | Square master at least 2000 × 2000 px (1:1 on desktop, centre-cropped to 4:3 on mobile). JPEG or WebP, under about 400 KB |
| Cover art × 3 (rights-cleared) | `public/images/covers/`, passed to the `BookCover` `image` prop | 2:3, at least 800 × 1200 px |
| Brand icon | `src/app/icon.svg` (+ `apple-icon.png`) | Square SVG. PNG at 180 × 180 px |
| Logo | `Wordmark` | SVG lockup, legible at 18–24px tall |

## Verification record: 2026-12-16 (after the brand rename)

**Runtime:** Node v22.6.0 / npm 10.8.2. **Node 24 runtime verification is pending.** Node 24 is not installed on the development machine.

**Browser checks:** headless Chrome via a scratchpad script using the DevTools protocol, with no dependencies installed:

- the production server (`next start`) at 360, 390, 768, 1024 and 1440px
- the console check repeated under the owner's running `next dev` server, with page loads only
- not covered: a real screen reader and real devices

| AC | Result | Evidence |
|----|--------|----------|
| 01 | PASS | Page text has no scaffold terms, no "Margo", no reference headings; title "Marigo — Independent Albanian Bookstore" |
| 02 | PASS | Wordmark renders "MARIGO" in header and footer; screenshots |
| 03 | PASS | All 9 sections; H2s match the copy table |
| 04 | PASS | 3 cards; sample notice; no prices or buttons |
| 05 | PASS | Footer, book and collection notices |
| 06 | PASS | 6 non-link tiles; 0 `form` or `input` elements |
| 07 | PASS | 9 `lang="sq"` elements; platform font Cormorant Garamond |
| 08 | PASS | D1 headings replaced; only token-drawn placeholders; no external images |
| 09 | PASS | 17 links, 0 invalid, at every width |
| 10 | PASS | All 6 anchors show their heading in view, at 5 widths (reduced motion) |
| 11 | PASS | Enter opens; Escape closes and returns focus; link closes it and lands on `#journal` |
| 12 | PASS | Search finds no raw colour values |
| 13 | PASS | A runtime `--color-accent` override changed the wordmark, eyebrow and primary button |
| 14 | PASS | 1440px: 429px / 643px (40/60); headline 92.8px. 1024px: 76.2px, within the D7 allowance |
| 15 | PASS | 49.6px at 360, 50.8px at 390; stacked |
| 16 | PASS | Page width equals viewport width at all 5 widths |
| 17 | PASS | 0 serif text nodes under 20px; pill buttons |
| 18 | PASS | Cover aspect 0.667 at every width |
| 19 | PASS (visual judgement) | Screenshots |
| 20 | PASS | 1 `<h1>`; heading order h1 → h2 → h3; landmarks present; skip link first |
| 21 | PASS | 2px solid outline on every tab stop sampled. The wordmark's focus area now fits the word |
| 22 | PASS (code inspection) | `aria-hidden` on spines, covers, monograms and dot |
| 23 | PASS | Minimum ratio 4.68 across all rendered text |
| 24 | PASS | Title and description as specified; `/icon.svg` |
| 25 | PASS | Build: `/` static (○); only `MobileNav.tsx` has `"use client"` |
| 26 | PASS | Package renamed to `marigo` only; dependencies unchanged; routes: `/`, `/_not-found`, `/icon.svg` |
| 27 | PASS on Node 22.6.0. **Node 24: NOT VERIFIED** | lint, typecheck and build all exit 0 |
| 28 | PASS | 0 console errors or warnings under `next start` and `next dev` |
| 29 | PASS | Requirements, design system, spec, vision, README and AGENTS updated |

## Changelog

- 2026-12-16: Drafted, then aligned with the visual reference.
- 2026-12-16 (M002): Rewritten for the M002 sections and navigation, then implemented.
- 2026-12-16 (M002 review): Supplied copy and palette applied. 29 acceptance criteria consolidated, with traceability. E-01 recorded.
- 2026-12-16 (brand rename and final reconciliation):
  - **Margo → Marigo** throughout.
  - D1–D7 resolved: featured-books eyebrow and heading replaced, AC-08 restated, E-01 accepted.
  - The wordmark's link area no longer stretches across the header grid column.
  - D8 is pending.
- 2026-12-18: **D8 approved. M002 (brand rename and homepage reconciliation) closed.** No code or visual changes. The verification record above is kept as the evidence (Node 22.6.0). Node 24 runtime verification stays pending (AC-27).
- 2026-12-18 (owner decision X6, immersive exploration): `data-scroll-behavior="smooth"` added to `<html>` in the root layout. Next.js now skips smooth scrolling during route changes, which removes its console warning on client navigation. Smooth scrolling for same-page anchor links is unchanged. No visual change.
- 2026-12-19: Superseded by Spec 002 (M003).
