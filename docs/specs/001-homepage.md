# Spec 001: Homepage (prototype v1)

- **Status:** Implemented (2026-12-16). The scope was authorized by the M002 assignment. Copy and imagery are pending owner review.
- **Date:** 2026-12-16
- **Scope:** Replaces the scaffold page at `/`. Implements R-HP-01 to R-HP-18 from [requirements](../product/requirements.md). This is not approval of a production architecture or the final brand identity.
- **Depends on:** [Design system v0.1](../design/design-system.md) · [ADR 001](../architecture/decisions/001-tech-stack.md)
- **Does not depend on:** ADR 002 (shadcn/ui, Proposed)

## Objective

A polished, responsive, editorial homepage that introduces Margo, presents sample books, collections, authors and a journal note, and is honest that the store is a prototype. It is built with the existing stack, with no commerce and no data collection.

## Content and section structure

Copy comes from `src/content/home.ts`.

**Specified** strings come from the M002 assignment: navigation labels, hero eyebrow, heading and actions, book titles and authors, metadata.

**Placeholder** strings are prototype copy based on the vision. The "supplied homepage copy" was not received.

| # | Section | Anchor | Content | Band |
|---|---------|--------|---------|------|
| 1 | Header | n/a | Wordmark "MARGO" (→ `/`). Navigation: Shop, Authors, Journal, About | `surface`, hairline divider |
| 2 | Hero | n/a | **Specified:** eyebrow "Independent Albanian Bookstore · New York", H1 "Stories worth bringing home.", "Explore the collection" (primary), "Our story" (secondary). **Placeholder:** supporting paragraph. Media: labelled placeholder ("Prototype placeholder · Photography to come") | `surface` |
| 3 | Featured books | `#featured-books` | **Specified:** *Pallati i ëndrrave* (Ismail Kadare), *Vargjet e lira* (Migjeni), *Kronikë në gur* (Ismail Kadare), each with its literary form (Novel / Poetry). **Placeholder:** heading "Where to begin", intro, and the notice "Sample titles for our prototype — not yet available to order." | `background` |
| 4 | About Margo | `#about` | **Placeholder:** heading "A small bookstore with a long memory." and three paragraphs (the Marigona name origin, the audience, hand-picked curation), based on the vision | `surface` |
| 5 | Collections | `#collections` | **Placeholder:** six illustrative categories, each with an English title, Albanian title (`lang="sq"`) and one line: Albanian Classics, Contemporary Fiction, Poetry, Children & Young Readers, History & Culture, In Translation. Notice: "Illustrative categories — collections are not yet browsable." | `background` |
| 6 | Featured authors | `#authors` | Ismail Kadare and Migjeni, each with an initials monogram (decorative) and "On our shelf" listing their sample titles. Notice: "Author profiles are coming soon." No biographies, dates or portraits | `surface` |
| 7 | Journal | `#journal` | **Placeholder:** heading "Notes from the reading table", intro, and one complete reading note, "On reading *Kronikë në gur* slowly" (two short paragraphs). No "read more" link | `background` |
| 8 | Newsletter | `#newsletter` | **Placeholder:** heading "Letters from Margo" and a description. Status: "Newsletter sign-up is coming soon." No form or input | `accent-strong` |
| 9 | Footer | n/a | Wordmark, positioning ("An independent online Albanian bookstore, imagined in New York."), the same navigation, "© 2026 Margo", "Prototype — not yet open for orders." | `background`, hairline divider |

## Navigation destinations

| Control | Destination |
|---------|-------------|
| Wordmark (header, footer) | `/` |
| Shop | `#featured-books` |
| Authors | `#authors` |
| Journal | `#journal` |
| About | `#about` |
| Explore the collection | `#featured-books` |
| Our story | `#about` |
| Skip to content | `#main` |

There are no other links. Collections, authors and books are not linked.

## Responsive behaviour

| Width | Behaviour |
|-------|-----------|
| < 768px | Header: wordmark and a "Menu" toggle. Hero: one column, text then media (4:3). Books: 1 column (2 from 640px). Collections: 1 column (2 from 640px). Authors: stacked |
| 768–1023px | Header: wordmark on the left, inline navigation on the right. Hero: still stacked. Books: 2 columns. Authors: 2 columns |
| ≥ 1024px | Header: three columns (wordmark, centred navigation, empty). Hero: two columns at about 5:7, media 1:1. Books: 3 columns. Collections: 3 columns. About and Journal: 5:7 two-column layouts |

Verified with no horizontal overflow at 390, 768 and 1440px wide (see verification below).

## Component behaviour

- **`SiteHeader`** (Server Component): static header. Not sticky.
- **`MobileNav`** (the only Client Component), below `md`:
  - a `button` with `aria-expanded` and `aria-controls`, labelled "Menu" or "Close"
  - opens a panel below the header with large serif links
  - Escape closes it and returns focus to the button
  - choosing a link closes it
- **`ButtonLink`**: an `<a>` styled as a pill. There are no `<button>` actions, because every action in v1 navigates.
- **`BookCard` / `BookCover`**:
  - the cover is a typographic placeholder in a fixed 2:3 frame (tone by position: accent, ink, paper)
  - it is `aria-hidden`, because the title and author appear as real text below
  - an optional `image` renders licensed artwork with `object-contain`, keeping its natural proportions
- **`HeroMedia`**: `hero.image` set to `null` renders the labelled placeholder (`<figure>` + `<figcaption>`). Setting `{ src, alt }` renders `next/image` (`object-cover`, `priority`) in the same frame.
- **Sections:** each `<section>` has an `id` and `aria-labelledby` pointing at its heading. `scroll-margin-top` keeps headings visible after a jump.

## Accessibility requirements

- One `<h1>`, then `<h2>` per section and `<h3>` for items. No skipped levels.
- Landmarks: `<header>`, `<nav aria-label="Main">`, `<main id="main">`, `<nav aria-label="Footer">`, `<footer>`. A "Skip to content" link is the first focusable element.
- Every interactive element can be reached by keyboard and shows a 2px accent `:focus-visible` outline.
- Only AA-or-better colour pairings (see the design system).
- Decorative graphics (spine composition, cover placeholders, monograms, status dot) are `aria-hidden`. The placeholder caption is real text.
- Albanian strings are wrapped in `lang="sq"`. The page is `lang="en"`.
- Smooth scrolling only when the user hasn't asked for reduced motion.

## Implementation notes

| Path | Responsibility |
|------|----------------|
| `src/app/layout.tsx` | Fonts, metadata, skip link, header, `<main>`, footer |
| `src/app/page.tsx` | Composition of homepage sections only |
| `src/app/globals.css` | Design tokens (`@theme`) and base styles |
| `src/app/icon.svg` | Provisional favicon (burgundy "M" monogram) |
| `src/content/home.ts` | Typed homepage copy and sample data. Homepage-local, **not** a catalog or commerce model |
| `src/components/` | Shared: `Container`, `Section`, `SectionHeading`, `Eyebrow`, `ButtonLink`, `Wordmark`, `SiteHeader`, `MobileNav`, `SiteFooter` |
| `src/components/books/` | `BookCover`, `BookCard` (reusable for future catalog pages) |
| `src/components/home/` | `Hero`, `HeroMedia`, `FeaturedBooks`, `About`, `Collections`, `FeaturedAuthors`, `Journal`, `Newsletter` |

Removed: the scaffold page, `favicon.ico`, template SVGs in `public/`, the dark-mode block and the `body` Arial override. No dependencies were added.

## Acceptance criteria

| ID | Criterion |
|----|-----------|
| AC-01 | The homepage no longer contains visible Next.js scaffold branding. |
| AC-02 | The Margo wordmark and provisional design system are applied consistently. |
| AC-03 | The homepage implements all specified sections. |
| AC-04 | The desktop hero follows the editorial two-column design direction. |
| AC-05 | The mobile hero uses a readable single-column layout. |
| AC-06 | No horizontal overflow at representative mobile, tablet and desktop widths. |
| AC-07 | All active navigation links and calls to action lead to valid implemented destinations. |
| AC-08 | Shared components use centralized semantic design tokens. |
| AC-09 | Book titles and Albanian characters render correctly. |
| AC-10 | Book imagery preserves its natural proportions. |
| AC-11 | Interactive elements support keyboard navigation and visible focus states. |
| AC-12 | Meaningful metadata, semantic landmarks and logical heading structure. |
| AC-13 | No unapproved dependencies or commerce infrastructure. |
| AC-14 | Lint, typecheck and production build pass. |
| AC-15 | Documentation reflects the implemented behaviour, and unresolved assumptions remain explicitly identified. |

Results are recorded in the M002 implementation report.

## Explicitly excluded

- Search, cart, account and language-selector controls, working or decorative
- Prices, availability, purchase actions, inventory claims
- Catalog, book, author, collection or journal routes
- Newsletter form, email collection, any data sent from the page
- Backend, API, database, authentication, Shopify or Stripe, CMS, internationalization library
- Invented author biographies, portraits, social profiles, addresses or contact details
- Real cover artwork, photography, reuse of the reference's assets

## Unresolved assumptions and open questions

1. **Placeholder copy:** all non-specified copy (listed above) awaits the owner's supplied text.
2. **Albanian review:** collection titles ("Klasikët", "Letërsi bashkëkohore", "Poezi", "Për fëmijë", "Histori dhe kulturë", "Në përkthim") need a native-speaker check.
3. **"Shop" label:** acceptable while nothing is for sale? (Requirements A4)
4. **Real titles as samples:** acceptable? (Requirements A2)
5. **Hero photography and cover artwork:** see the required assets below.
6. **Node 24:** verification so far ran on Node 22.6.0 (see current-state and the M002 report).

### Required assets

| Asset | Where it goes | Dimensions / format |
|-------|---------------|---------------------|
| Hero photograph (bookshop or reading interior, warm natural light) | `public/images/`, referenced from `hero.image` | Square master at least 2000 × 2000 px (shown 1:1 on desktop, centre-cropped to 4:3 on mobile). JPEG or WebP, under about 400 KB after export |
| Cover art × 3 (rights-cleared) | `public/images/covers/`, passed to `BookCover` `image` | 2:3 portrait, at least 800 × 1200 px. JPEG or WebP |
| Brand icon | `src/app/icon.svg` (+ `apple-icon.png`) | Square SVG. PNG at 180 × 180 px |
| Logo / wordmark | `Wordmark` component | SVG, horizontal lockup, legible at 18–24px tall |

## Changelog

- 2026-12-16: Drafted, then aligned with the visual reference.
- 2026-12-16: Rewritten for M002 (navigation, sections, copy, DM Sans), then implemented.
