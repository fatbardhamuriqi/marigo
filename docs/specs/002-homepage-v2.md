# Spec 002: Homepage v2 (immersive direction)

- **Status:** **Approved; built in M003** (2026-12-19). It has replaced [Spec 001](001-homepage.md), which is now **Superseded**. Automated verification is complete ([record](#verification-record-2026-12-19-m003)). It is **not yet marked Implemented**: the manual cross-browser and assistive-technology checks (O-4) and the Node.js 24 run (O-5) are still open. The owner has said D10, D11 and D14 will be revisited; see [Open items](#open-items-to-revisit).
- **Date:** 2026-12-18
- **Scope:** The homepage (`/`) and the site chrome (header, footer). Book pages, author pages and the shelf → book page transition are **out of scope**; they are deferred to Spec 003 (D13).
- **Implements:** owner decisions X1–X6 ([immersive direction](../design/explorations/immersive-direction.md)) and the brief "Marigo — Immersive Bookstore Experience" (§§ 5, 6, 8, 11).
- **Depends on:**
  - [Design system v0.1](../design/design-system.md), updated to v0.2 as part of implementation
  - [ADR 001](../architecture/decisions/001-tech-stack.md)
  - [ADR 003](../architecture/decisions/003-motion-and-3d.md), Accepted (D15)
- **Requires:** the requirement amendments RA-1 to RA-9 below, approved (D9). They are recorded in [requirements](../product/requirements.md#approved-amendments-take-effect-with-m003) and take effect as M003 implements them; until then R-HP-01 to R-HP-20 describe the live homepage.
- **Reference implementation:** the prototype lab, `/lab/journey` in particular. **The lab is evidence, not the specification.** Where they differ, this spec wins.

This spec is the **single authoritative source** for homepage v2 acceptance criteria and exclusions.

## Objective

Turn the approved homepage into the approved immersive direction. Typography leads, every book behaves like a physical object, and the Marigo Shelf is the one signature experience. All of this happens without commerce, without data collection, without new dependencies, and without weakening Spec 001's accessibility or honesty standards. The page must stay fast on a low-powered phone.

## What stays from Spec 001

Every rule below carries over unchanged:

- **Honesty:**
  - visible prototype notices;
  - no prices, availability, purchase controls or inventory claims;
  - no email collection;
  - no invented biographies, portraits, contact details or social profiles.
- **Language:** the page is `lang="en"`, and titles carry their own language (`sq`, `it`, …).
- **Original content and imagery (R-HP-20):** all cover art is generated for the prototype or licensed.
- **Accessibility:** one `<h1>`, landmarks, a skip link first, keyboard operation with visible focus, AA contrast.
- **Stack:** static prerender and server-first rendering. No backend, routes, API, database, authentication, CMS or internationalization library.
- **Tokens:** semantic tokens only. Tailwind's default palette stays disabled.

## Content and section structure

Copy comes from `src/content/home.ts`. Rows marked *proposed* are new copy, approved provisionally (D11) and open to revision by the owner; everything else is existing owner-supplied copy. Motion levels are defined under [Motion system](#motion-system-v01).

| # | Section | Anchor | Content | Band | Motion |
|---|---------|--------|---------|------|--------|
| 1 | Header (`SiteNav`) | n/a | Wordmark "MARIGO" → `/`. Navigation: Shop, Authors, Journal, About. Mobile: "Menu" opens a full-screen menu | Transparent over the hero, frosted `surface-light` after it | L1 |
| 2 | Hero, "Typeset" | n/a | Eyebrow "Independent Albanian Bookstore · New York". H1 "Stories worth bringing home." with books set inline: *Pallati i ëndrrave* standing after "Stories", and *Vargjet e lira* and *Kronikë në gur* stacked before "home.". Description as supplied. Buttons "Explore the collection" and "Our story" | `surface-light` | L2 + L1 |
| 3 | Featured books | `#featured-books` | Eyebrow "From our bookshelves". H2 "Stories to discover." Description as supplied. The three supplied sample books at three heights, each with form, title and author as text. "Browse the shelf →" link *(proposed)*. Notice: "Sample titles for our prototype — not yet available to order." | `background`, with a cover-colour wash | L2 + L1 |
| 4 | The Marigo Shelf | `#shelf` | Eyebrow "The Marigo Shelf" *(proposed)*. H2 "Browse by spine." *(proposed)*. Intro: "Swipe, drag or use the arrow keys. Choose a spine to take the book down." *(proposed)*. Curation tabs, the shelf, the selected book's details, previous and next controls, "View as list" *(proposed)*, the curation note *(proposed, per curation)*, and the sample notice | `surface-light`, tinted by the selected cover | **L3** |
| 5 | Explore literature | `#collections` | Eyebrow "Find your next story". H2 "A shelf for every reader." (both existing). Typographic index of categories with title counts; each one opens its shelf curation. Notice: "Categories open the matching shelf." *(proposed, replacing the "not yet browsable" notice)* | **Ink** (`foreground`), the one ink band (X3) | L2 |
| 6 | Authors | `#authors` | Eyebrow, H2 and description as supplied. Author index generated from the sample data: each name with its book count and sample titles **as visible text**. Notice: "Author profiles are coming soon." | `surface-light` | L2 |
| 7 | Our story | `#about` | Eyebrow, H2 and the four paragraphs as supplied. The "Marigo/na" name moment, which is decorative and `aria-hidden`. Words ink in as they reach the reading line | `background` | L2 |
| 8 | Journal | `#journal` | Eyebrow, H2 and description as supplied. Entries rendered from data. v2 ships **one** entry, the existing "Reading note", as a feature layout. No placeholder entries in production | `surface-light` | L2 |
| 9 | Newsletter | `#newsletter` | The letter: H2 "Good stories travel far.", description and supporting text as supplied, status "Newsletter coming soon.", a stamp and a "New York" postmark (decorative). No form | `accent-strong`, with an `accent` envelope | L2 |
| 10 | Footer | n/a | Tagline "Rooted in Albanian stories. Open to the world." Footer navigation, positioning line, prototype notice, "© 2026 Marigo", and an oversized "MARIGO" mark (decorative, `aria-hidden`; the accessible wordmark stays in the header). No customer-care, contact or social content | `accent` | L2 |

Rhythm: loud (2) → warm (3) → signature (4) → expressive (5) → quiet (6, 7) → editorial (8) → intimate (9) → closing (10).

## Navigation destinations

| Control | Destination | Note |
|---------|-------------|------|
| Wordmark | `/` | |
| Shop | `#shelf` | Changed from `#featured-books` (D12) |
| Authors | `#authors` | |
| Journal | `#journal` | |
| About | `#about` | |
| Explore the collection | `#shelf` | |
| Our story | `#about` | |
| Browse the shelf (featured) | `#shelf` | |
| Category in the index | `#shelf`, then selects that curation | Without JavaScript it just scrolls to the shelf |
| Footer links | Same anchors as the header | |
| Skip to content | `#main` | |

There are no other links. Books and authors are not linked in v2 (D13). Search and Bag are not shown (X4, R-HP-10).

## Data

- **Copy:** `src/content/home.ts`, as in Spec 001.
- **Sample catalogue:** a new typed static module, `src/content/catalog.ts` (RA-7). It is not the final catalog model; ADR 001's open question still stands. Each book has:
  - **required:** `slug`, `title`, `titleLang`, `author`, `form`;
  - **editorial tags:** `origin` (`albania` / `kosovo` / `diaspora`) and `era`;
  - **cover:** `cover` (paper, ink and accent colours plus a motif), and optional `coverImage` and `spineImage`;
  - **optional physical data:** `trim` and `pages`. When absent, proportions are generated from the slug (stable, plausible, and never displayed as fact).
- **Curations and categories** are data, defined as lists of slugs or filters. Every category in the index maps to a curation of the same id.
- **Sample list:** the 17 titles used in the lab. Approved for development (D10). Their bibliographic facts and origin tags must still be verified before the homepage is shown beyond the review group (O-1).

## Responsive behaviour

| Width | Behaviour |
|-------|-----------|
| < 640px | **Hero:** four lines at ≈16.5vw. **Featured:** one column. **Shelf:** books ≈132px wide; the counter is hidden below 400px. **Index:** the row crossing the middle of the screen is emphasised and shows its books inline, with space reserved (no layout shift). **Menu:** full-screen |
| 640–899px | **Hero:** three lines, indented middle line. **Featured:** three columns from 768px. **Navigation:** menu button |
| ≥ 900px | **Navigation:** inline links, centred |
| ≥ 1024px | **Hero:** the last line is right-aligned, so the headline steps diagonally. **Index:** a fan of books follows the pointer on hover devices, and keyboard focus anchors the fan to the focused row |
| All | No horizontal page overflow from 360px up. The shelf scrolls horizontally inside its own container |

## Component behaviour

**Server-first.** `page.tsx` composes sections. Client Components are limited to the islands below; each needs an accepted exception.

| Component | Kind | Behaviour |
|-----------|------|-----------|
| `Book3D` | Server-safe | See [Physical book](#physical-book) |
| `Tilt` | Client, E-02 | On pointer move (mouse and pen only, never touch) or focus within, writes `--tilt-x`, `--tilt-y`, `--tx`, `--ty` and `--lift` as CSS variables. Never sets React state per frame. Does nothing under reduced motion |
| `Shelf` | Client, E-03 | See [The Marigo Shelf](#the-marigo-shelf) |
| `BookIndex` | Client, E-04 | Used for categories and authors. Pointer fan on hover-capable devices; scroll emphasis on touch via CSS. Category rows are links. Author rows are not interactive |
| `SiteNav` | Client, E-01 amended | Replaces `MobileNav`. Stays visible while the page scrolls (D16); its frosted background fades in over the first 6rem of scroll. The mobile menu is a native modal `<dialog>`: focus moves into it, Escape and "Close" close it, choosing a link closes it, and focus returns to the "Menu" button |
| Hero, Featured, Story, Journal, Letter, Footer | Server | CSS-only motion |

### Physical book

- **Geometry:**
  - six faces in one `preserve-3d` group: front, back, spine, fore-edge, head and tail;
  - width is any CSS length; height comes from the trim ratio and thickness from the page count (generated when absent).
- **Covers:**
  - with `coverImage`, the front uses the image; the spine stretches the image's outer edge and overlays title and author from data in the cover ink; the back uses the image, dimmed;
  - without `coverImage`, a generated typographic cover with the book's motif.
- **Spine text:**
  - the surname only, and the title fitted to both the spine's thickness and its length (`cqw`/`cqh`);
  - the book resets inherited typography (letter-spacing, style, transform).
- **Light and shadow:**
  - a hinge crease and edge light on the cover;
  - a pointer-driven sheen;
  - a soft shadow plane that follows the pose but not the lift.
- **Pose and accessibility:**
  - pose is set by CSS variables (`--x --y --z --rx --ry --rz --lift`), with one transform function list so any two poses interpolate;
  - the book is decorative (`aria-hidden`); title and author always appear as real text nearby.

### The Marigo Shelf

- **Structure:**
  - curations are a `tablist`: ←/→ move between tabs and select them; Tab moves on to the shelf;
  - spines are a list of toggle buttons (`aria-pressed`) named "Title, Author", with roving `tabindex`: ←/→/Home/End move focus, Enter or Space takes the book down.
- **Selection:**
  - the selected book comes forward, turns to show its cover (spine still visible) and lifts;
  - neighbours part using `translateX` only, so the layout never changes;
  - the shelf background tints toward the cover colour.
- **Announcing:** the details region (`aria-live="polite"`) shows form · origin · curation, the title (with `lang`) and the author.
- **Scrolling:**
  - native horizontal scrolling (touch, trackpad, Shift+wheel); vertical wheel and touch scrolling are never captured;
  - mouse drag scrolls the shelf, and a drag never also selects a book;
  - selecting a book centres it, smoothly unless reduced motion is on.
- **"View as list":** a toggle that shows the current curation as a plain list (title, author, form). It is the efficient-browsing alternative from the brief (§ 6.3). **New**: specified here, not prototyped.
- **No book links.** "Open the book" is omitted until Spec 003.
- **Without JavaScript:** spines are visible and the details show the first book; the tabs and the list are not interactive.

## Motion system v0.1

Approved by the owner (X2). It moves into the design system as v0.2 during implementation, with tokens in `globals.css`.

**Principles:**
- Motion explains: an arrival, a choice or a continuation.
- Books obey physics: they lift, cast shadows and settle.
- Nothing loops, nothing animates off screen, and no animation affects layout.
- Content is never gated: all text is in the server HTML.

| Token | Value | Use |
|-------|-------|-----|
| `--dur-1` | 180ms | Level 1: hover, focus, buttons, links, tilt settle (520ms in pointer regions) |
| `--dur-2` | 700ms | Level 2: reveals, masks, entrances |
| `--dur-3` | 900ms | Level 3: book pull-out and shelf poses |
| `--stagger-1` / `--stagger-2` | 40 / 90ms | Spines and fans / editorial lines |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Arrivals |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | State-to-state changes |
| `--ease-book` | `cubic-bezier(.2,.9,.25,1.06)` | Physical objects |

**Rules:**
- **One Level 3 experience per page:** the shelf.
- **Hero entrance:** at most 1.2s in total, and it never blocks interaction.
- **Scroll-linked effects:** CSS scroll-driven animation only, behind `@supports (animation-timeline: view())`, with a static fallback.
- **Reduced motion:**
  - all positional animation is off and nothing runs;
  - tilt and parallax are disabled;
  - smooth scrolling is off;
  - content renders in its final state.

## Accessibility requirements

Everything from Spec 001, plus:

- **Shelf, tabs and dialog** follow the patterns above, with focus visible on every spine (6px offset).
- **Dimmed index rows** keep large-text contrast of at least 3:1. The rose label on ink meets AA for large text.
- **Information is never hover-only:** author titles are visible text, and the category index shows counts.
- **Inline headline books** are `aria-hidden`, so the H1 reads as plain text.
- **Touch targets** are at least 44×44px: shelf arrows, menu and close buttons, tabs.

## Performance budget

Measured on the production build, headless Chrome, 390×844, 4× CPU throttle, ~1.6 Mbps / 150ms network:

| Metric | Budget | Lab evidence (`/lab/journey`) |
|--------|--------|-------------------------------|
| LCP | ≤ 2.5s | 1.60s |
| CLS | ≤ 0.1 (target 0) | 0 |
| INP (shelf tap) | ≤ 200ms | 32ms |
| Client JS vs Spec 001 baseline | ≤ +15 KB transferred | +6 KB |

## Acceptance criteria (authoritative)

Traces: R-HP-n (requirements, amended by RA-n), X-n (owner decisions), B§n (brief section), S1 (carried from Spec 001, with its AC number).

### Content and honesty

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-01 | All ten sections are present in order, with the copy listed in this spec. Proposed copy is used as approved under D11, or as the owner later replaces it | RA-1, D11 |
| AC2-02 | Featured shows exactly the three supplied sample books, with form, title and author as text and the sample notice | R-HP-03, S1 AC-04 |
| AC2-03 | No prices, availability, purchase controls, inventory claims, Search or Bag anywhere on the page | R-HP-10, X4, S1 AC-04 |
| AC2-04 | Prototype notices are present: the featured sample notice, a shelf sample notice and the footer "not yet open for orders" | S1 AC-05 |
| AC2-05 | No biographies, portraits, invented contact details or social profiles. Authors show only names, counts and sample titles | R-HP-05/07 |
| AC2-06 | The newsletter has no form or input and shows "Newsletter coming soon." | R-HP-06 |
| AC2-07 | Journal entries render from data; with one entry, the layout shows it alone as a feature. No placeholder entries ship | B§6.7, RA-6 |
| AC2-08 | All cover art is generated or licensed, and generated covers are not presented as publisher covers (D14). R-HP-20 is met | R-HP-20, X5 |
| AC2-09 | Titles carry their `lang` everywhere they appear as text; the page is `lang="en"` | R-HP-08, S1 AC-07 |

### Navigation and structure

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-10 | Every link goes to `/` or an anchor in the destinations table. No 404s and no external links | R-HP-09, S1 AC-09 |
| AC2-11 | Choosing a category scrolls to `#shelf` and selects the matching curation. Without JavaScript it scrolls to `#shelf` | RA-4 |
| AC2-12 | The header stays visible at the top while the page scrolls, in both directions. Its frosted background fades in with scroll over the first 6rem (scroll-linked where supported; otherwise a `--dur-2` fade after 40px; instant under reduced motion). It never moves or resizes | D16 (amends B§6.1) |
| AC2-13 | The mobile menu is a modal dialog: focus inside, Escape and Close close it, a chosen link closes it, and focus returns to "Menu" | B§6.1, S1 AC-11 |

### Physical book and shelf

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-14 | One `Book3D` component renders every book in every context (hero, featured, shelf, index) from data alone. No per-book code or assets | B§5, B§10 |
| AC2-15 | A book with only a front-cover image shows a spine (stretched edge plus data text) and a back. A book without an image shows a generated cover | B§5 |
| AC2-16 | Spine titles and surnames are legible and not clipped at every size used on the page (checked at 132px and 184px book widths) | B§5 |
| AC2-17 | The shelf renders any number of books (tested with 3, 10 and 17) without layout changes on selection; neighbours move with transforms only | B§6.4, B§10 |
| AC2-18 | Shelf keyboard: tabs (←/→), spines (←/→/Home/End), Enter or Space selects, the selection is announced, and focus is visible | B§6.4, R-HP-14 |
| AC2-19 | Touch swipe and mouse drag scroll the shelf horizontally; a drag never selects; vertical page scrolling is never captured | B§6.4, B§11 |
| AC2-20 | "View as list" shows the current curation as a plain list of title, author and form, and toggles back | B§6.3 |

### Motion

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-21 | Motion uses only the motion tokens. Only the shelf uses Level 3 | X2 |
| AC2-22 | With `prefers-reduced-motion: reduce`, `document.getAnimations()` is empty after the page settles and after a full scroll, and no element is left translucent or offset | B§8, B§11 |
| AC2-23 | Without scroll-driven animation support, every section renders complete and static | B§11 |
| AC2-24 | No animation changes layout properties (width, height, margin, top, left). CLS is 0 during a full scroll at 390px | B§11 |
| AC2-25 | Tilt responds to mouse and pen only, never to touch; under reduced motion it does nothing | B§5 |

### Visual and responsive

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-26 | Semantic tokens only in components; cover colours live only in catalogue data. A search for raw colour values in `src/components`, `page.tsx` and `layout.tsx` finds nothing | R-HP-15, S1 AC-12 |
| AC2-27 | No horizontal page overflow at 360, 390, 768, 1024 and 1440px | R-HP-12, S1 AC-16 |
| AC2-28 | Hero: four lines below 640px; a diagonal step from 1024px; the headline reads as plain text to assistive technology | RA-2 |
| AC2-29 | Exactly one ink band on the page | X3 |
| AC2-30 | Serif for headings, titles and names; no serif text below 1.25rem, except decorative cover and spine art (`aria-hidden`) | S1 AC-17 |

### Accessibility

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-31 | One `<h1>`, no skipped levels, landmarks as in Spec 001, and the skip link first | S1 AC-20 |
| AC2-32 | Every interactive element works by keyboard, shows a visible focus outline and has a touch target of at least 44×44px. **Exception (D18):** shelf spines may be narrower, because they are spines; the 48px ← → arrows and the keyboard offer the same selection (an equivalent control, as in WCAG 2.5.8) | R-HP-14, D18 |
| AC2-33 | All text meets AA at rest; dimmed index labels meet 3:1 as large text. **Note (D20):** in Our story, words below the reading line are faint by design while scrolling, and they meet AA once read, at rest and under reduced motion | R-HP-14, D20 |
| AC2-34 | No information is available only on hover | B§6.5, B§6.6 |

### Performance and technical

| ID | Criterion | Traces |
|----|-----------|--------|
| AC2-35 | LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms under the budget conditions | B§11 |
| AC2-36 | Client JS is at most +15 KB transferred over the Spec 001 baseline | ADR 003 |
| AC2-37 | `/` is prerendered as static. The Client Components are exactly `SiteNav`, `Tilt`, `Shelf` and `BookIndex` (E-01 amended, E-02, E-03, E-04) | R-HP-16 |
| AC2-38 | No new dependencies, routes, backend, API, database, authentication, commerce, CMS or internationalization library | R-HP-17, ADR 003 |
| AC2-39 | `lint`, `typecheck` and `build` pass under the declared runtime (Node 24.x), and the Node version used is reported | S1 AC-27 |
| AC2-40 | No console errors or warnings under `next start` or `next dev`, including during scroll and shelf use | S1 AC-28 |
| AC2-41 | Design system v0.2 documents the motion system, the ink band, the physical book and the shelf; the docs match the implementation | X2, S1 AC-29 |

## Verification strategy

- **Automated** (headless Chrome over CDP, no dependencies, as in Spec 001):
  - overflow at five widths;
  - heading and landmark audit;
  - the link table;
  - keyboard scripts for the shelf, tabs and menu;
  - `getAnimations()` under reduced motion;
  - vitals under the budget conditions;
  - client JS transfer;
  - a console log;
  - screenshots of every section at 390 and 1440px.
- **Manual** (owner or tester, recorded in the verification record):
  - Safari (macOS and iOS);
  - Firefox;
  - Android Chrome on a mid-range device;
  - VoiceOver and NVDA passes over the shelf, tabs and menu.

  These could not be done in the lab and are required before this spec is marked Implemented.
- **Evidence:** a dated verification record in this spec, like Spec 001's.

## Verification record (2026-12-19, M003)

Production build (`next build` + `next start`) on Node.js **22.6.0** (not the declared 24.x, see O-5), checked in headless Chrome through the DevTools protocol. Budget conditions: 390×844 at DPR 2, 4× CPU throttle, about 1.6 Mbps down and 150ms latency. The dev server was also checked for console output. Scripts and screenshots live in the session scratchpad and are not committed.

| Criteria | Result | Evidence |
|----------|--------|----------|
| AC2-01 | Pass | Sections in order: hero, featured, shelf, collections, authors, about, journal, newsletter, then the footer; copy from `home.ts`/`catalog.ts` |
| AC2-02 | Pass | Exactly 3 supplied books, with form, title, author and sample notice |
| AC2-03 | Pass | No price, cart, Search, Bag, checkout or account text or controls |
| AC2-04 | Pass | Featured, shelf and footer notices present |
| AC2-05 | Pass | No contact details, social handles or biographies; authors show names, counts and titles only |
| AC2-06 | Pass | Newsletter has no form, input or button; "Newsletter coming soon." |
| AC2-07 | Pass | One real journal entry, as a feature; no placeholders |
| AC2-08 | Pass | Covers generated (provenance noted in `public/covers/*.svg`); the shelf notice names them as generated |
| AC2-09 | Pass | Every visible occurrence of every catalogue title carries the right `lang`; `<html lang="en">` |
| AC2-10 | Pass | All links go to `/` or an existing anchor; no external links |
| AC2-11 | Pass | Click, tap and Enter on a category scroll to `#shelf` and select that curation |
| AC2-12 | Pass (as amended by D16) | Header stays at the top while scrolling in both directions; frosted background fades in over the first 6rem |
| AC2-13 | Pass | Menu dialog: focus moves in; Escape, Close and choosing a link close it; focus returns to Menu |
| AC2-14 | Pass | One `Book3D` renders every book (hero, featured, shelf, index fan and inline) |
| AC2-15 | Pass | Image-cover books (Lum Lumi, Vallja e yjeve) show a derived spine and back |
| AC2-16 | Pass | Spine text unclipped at 132px and 184px widths (minimum 7px) |
| AC2-17 | Pass | No layout change on selection with 3, 10 and 17 books (17 on `/lab/parity`) |
| AC2-18 | Pass | Tabs ←/→; spines ←/→/Home/End; Enter selects; live region announces; 6px focus offset |
| AC2-19 | Pass | Mouse drag scrolls without selecting; touch swipe scrolls the shelf only; vertical swipe scrolls the page |
| AC2-20 | Pass | "View as list" shows the curation as title, author and form, and toggles back |
| AC2-21 | Pass | All durations are motion tokens (`--dur-settle` added for the 520ms settle the motion table names); only the shelf uses Level 3 |
| AC2-22 | Pass | Reduced motion: `getAnimations()` is empty after settling, after a full scroll, and after shelf, tab and menu use; nothing left translucent or offset (fixed in this step: book transitions now fully off) |
| AC2-23 | Pass (by inspection) | Every `animation-timeline` rule sits inside `@supports`; base styles are the final state. Not run in a browser without support |
| AC2-24 | Pass | Keyframes animate only opacity, transform, translate, rotate and scale; no layout-property transitions. CLS 0 during a full scroll at 390px |
| AC2-25 | Pass | A touch swipe over a tilt region leaves `--tilt-y` unset; tilt is off under reduced motion |
| AC2-26 | Pass | No raw colour values in `src/components`, `page.tsx` or `layout.tsx` |
| AC2-27 | Pass | No horizontal overflow at 360, 390, 768, 1024 and 1440px |
| AC2-28 | Pass | Four lines below 640px; last line right-aligned from 1024px; accessible name "Stories worth bringing home." |
| AC2-29 | Pass | Exactly one ink band |
| AC2-30 | Pass | No visible serif text below 1.25rem outside `aria-hidden` art |
| AC2-31 | Pass | One `h1`, no skipped levels, header/nav/main/footer landmarks, skip link first |
| AC2-32 | Pass (with D18) | All targets at least 44×44px except shelf spines (17–40px wide), covered by the D18 exception. Fixed in this step: wordmark (was 18px tall) and short nav links (were 36–38px wide) |
| AC2-33 | Pass (with D20) | At rest, all visible text measured at AA (approximate checker over effective backgrounds); dimmed index labels measured at 3.7:1 (ink) and 3.8:1 (paper). Fixed in this step: index rows dimmed small text below AA, so now only the large labels dim |
| AC2-34 | Pass | Counts and titles are visible text; the fan is decorative |
| AC2-35 | Pass | 390px: LCP 1.34s, CLS 0, INP 96ms. 1440px with 4× CPU and the same network: LCP 1.30s, CLS 0.0042 from the brand-font swap in the hero headline (accepted, D19) |
| AC2-36 | Pass | 152 KB JS transferred vs the Spec 001 baseline of 145 KB (+7 KB; cap +15 KB) |
| AC2-37 | Pass | `/` prerendered static; Client Components are exactly `SiteNav`, `Tilt`, `Shelf` and `BookIndex` |
| AC2-38 | Pass | `package.json` and `package-lock.json` unchanged since the Spec 001 baseline (`f56ecdb`) |
| AC2-39 | **Partial** | `lint`, `typecheck` and `build` pass on Node.js 22.6.0. **Not run on Node.js 24.x** (O-5) |
| AC2-40 | Pass | No console errors or warnings under `next start` or `next dev`, including during scrolling, shelf use and the menu |
| AC2-41 | Pass | Design system v0.2 documents the motion system, ink band, physical book, shelf and every v2 section |

**Not verified (open item O-4):** Safari and Firefox; a real iPhone and a real Android phone; VoiceOver and NVDA passes over the shelf, tabs and menu. Spec 002 is marked Implemented only after these.

## Implementation plan (milestone M003)

Each step ends with lint, typecheck, build and that step's criteria checked before the next step starts.

1. **Foundation:**
   - motion tokens in `globals.css`;
   - `Book3D` and `Tilt` in `src/components/books`;
   - `src/content/catalog.ts`;
   - design system v0.2 draft.
2. **Chrome:** `SiteNav` (replacing `MobileNav`) and the new footer in `layout.tsx`.
3. **Hero.**
4. **Featured.**
5. **Shelf,** including "View as list".
6. **Index:** categories, then authors.
7. **Story,** then **Journal,** then **Newsletter.**
8. **Full-page verification,** the verification record, and supersession of Spec 001.

The lab (`/lab`) stays as the reference during M003. Its removal or retention is decided at the end of the milestone.

## Explicitly excluded

- Book, author, category or journal routes; the shelf → page transition (Spec 003)
- Search, Bag, cart, account and language selector, working or decorative
- Prices, availability, purchase actions, inventory claims
- Newsletter form, email collection, any data sent from the page
- New dependencies of any kind (ADR 003)
- Backend, API, database, authentication, commerce, CMS, internationalization library
- Invented biographies, portraits, quotations, contact details or social profiles
- Placeholder journal entries in production
- Dark mode, analytics, smooth-scroll libraries, scroll hijacking
- Real cover artwork and photography (until X5 is delivered)

## Requirement amendments (approved, D9)

| ID | Requirement | Change |
|----|-------------|-----------------|
| RA-1 | R-HP-02 sections | The ten sections and order in this spec |
| RA-2 | R-HP-13 hero | Replace the 40/60 split and media panel with the Typeset hero: fluid headline (≈16.5vw on phones, ≈10.6vw + 0.4rem on desktop, capped at 10.5rem) with inline books |
| RA-3 | R-HP-03 featured books | Add: books may be shown as 3D objects; further sample titles may appear in the shelf and indexes (D10) |
| RA-4 | R-HP-04 collections | Categories become an index whose items are links that open the matching shelf curation on the page |
| RA-5 | R-HP-05 authors | Add an author index generated from sample data, with visible sample titles; still no biographies or portraits |
| RA-6 | R-HP-07 footer | Add the oversized decorative mark and grouped footer navigation; content rules unchanged |
| RA-7 | R-HP-19 data | Add `src/content/catalog.ts`: typed static sample catalogue, still not the final catalog model |
| RA-8 | R-HP-16 and E-01 | Client Components: E-01 amended (`SiteNav`), plus E-02 `Tilt`, E-03 `Shelf` and E-04 `BookIndex` |
| RA-9 | New, R-HP-21 | Motion and performance: Motion System v0.1, reduced-motion behaviour, no scroll hijacking, and the performance budget in this spec |

R-HP-10 (no Search or cart controls), R-HP-17 (no dependencies or routes) and R-HP-20 (original content) stay as they are.

## Owner decisions (2026-12-18)

The owner accepted all recommendations on 2026-12-18, noting that these are decisions to come back to.

| ID | Decision | Outcome |
|----|----------|---------|
| D9 | Requirement amendments RA-1 to RA-9 | **Approved** |
| D10 | The 17-title sample list | **Approved for development.** Verification is still outstanding (O-1) |
| D11 | Proposed copy: shelf eyebrow, heading, intro and curation notes; "Browse the shelf →"; "View as list"; the index notice | **Approved provisionally**; the owner may replace it (O-2) |
| D12 | "Shop" goes to the shelf (`#shelf`) instead of featured books | **Approved** (supersedes D3's destination) |
| D13 | Defer book pages and the shelf → page transition to Spec 003; no book links in v2 | **Approved** |
| D14 | Ship v2 with generated covers, labelled as sample covers, until commissioned art arrives (X5) | **Approved**; revisit when X5 art is delivered (O-3) |
| D15 | Accept ADR 003 (native motion and 3D, no animation libraries) | **Accepted** |
| D16 | (2026-12-19, owner request) The header stays visible while scrolling instead of hiding on downward scroll; the frosted background fades in with scroll | **Approved**: amends AC2-12 and the `SiteNav` behaviour |
| D17 | (2026-12-19) Which categories the Explore literature index shows | **Shelf curations**: Classics, Fiction, Poetry, Kosovo, Contemporary, Diaspora, each opening its curation. The owner-supplied list (Fiction, Poetry, Little readers, Albanian voices, History & culture, Translated literature) stays in `home.ts` as `collections.supplied`, not shown; three of those have no sample books yet. Revisit when the catalogue grows |
| D18 | (2026-12-19) Shelf spines are narrower than 44px | **Accepted as an exception** to AC2-32: the 48px arrows and the keyboard are equivalent controls |
| D19 | (2026-12-19) Brand-font swap moves the hero headline slightly on slow connections (CLS 0.0042) | **Accepted**: keep `font-display: swap`; within budget |
| D20 | (2026-12-19) Ink-in words in Our story are faint until read | **Keep as designed**; noted under AC2-33 |
| D21 | (2026-12-19) The prototype lab after M003 | **Keep** `/lab` (not linked, `noindex`) as the reference and for explorations E2–E4; decide again at Spec 003 |

### Open items to revisit

| ID | Item | When |
|----|------|------|
| O-1 | Verify the 17 titles' bibliographic facts and origin tags against reliable sources: in particular the "Kosovo" tag for Rexhep Qosja, and the language and edition of the diaspora titles. Correct `catalog.ts` with the results. **Checked 2026-12-20** ([record](../product/catalog-verification.md)): two corrections applied; D58–D61 accepted and applied. **Closed** | Before the homepage is shown beyond the review group (assumption A3) |
| O-2 | Owner review of the proposed copy (D11) | Any time; copy lives in data, so changes need no spec amendment beyond a changelog line |
| O-3 | Replace generated covers with commissioned art (X5) | When the art is delivered |
| O-4 | Manual verification: Safari, Firefox, a real iPhone and Android phone, VoiceOver and NVDA over the shelf, tabs and menu | Before Spec 002 is marked Implemented |
| O-5 | Run `npm ci`, `lint`, `typecheck` and `build` on Node.js 24.x (the declared runtime) | Before Spec 002 is marked Implemented |

## Changelog

- 2026-12-18: Drafted from the approved immersive direction (X1–X6) and the lab evidence. Awaiting D9–D15.
- 2026-12-18: **Approved** by the owner: D9–D15 accepted as recommended, with D10, D11 and D14 to be revisited (open items O-1 to O-3). ADR 003 accepted.
- 2026-12-18: M003 step 1 (foundation) done: motion and book-paper tokens in `globals.css`, `Book3D` and `Tilt` in `src/components/books`, `src/content/catalog.ts`, generated covers in `public/covers`, design system v0.2 draft. The live homepage is unchanged. New proposed copy: the "Fiction" curation note (needed because every category must map to a curation), under D11 and O-2.
- 2026-12-19: M003 step 2 (chrome) done: `SiteNav` replaces `MobileNav`, and the accent footer is in place. "Shop" keeps pointing to `#featured-books` until the shelf exists (step 5), so no link targets a missing section; it switches to `#shelf` (D12) in step 5. The lab's menu `clip-path` reveal and wordmark `letter-spacing` entrance were not carried over (transform and opacity only, ADR 003). New proposed copy: footer group labels "Explore" and "Marigo" (D11, O-2).
- 2026-12-19: M003 step 3 (hero) done: the Typeset hero replaces the 40/60 hero and `HeroMedia`. The entrance was shortened from the lab's ≈2s to ≤1.15s to meet the 1.2s rule. The stack holds the two books this spec names (the lab used three). "Explore the collection" keeps `#featured-books` until the shelf lands (step 5).
- 2026-12-19: D16 (owner): the header no longer hides on downward scroll; it stays visible, and its frosted background fades in with scroll (scroll-driven CSS, with a fallback). AC2-12 and the `SiteNav` row amended.
- 2026-12-19: M003 step 4 (featured) done: the three supplied books as `Book3D` at three heights with the cover-colour wash; `BookCard` and `BookCover` removed. On phones each book sits beside its label so the section stays about a screen tall (still one column). "Browse the shelf →" is added in step 5 with the shelf it points to.
- 2026-12-19: M003 step 5 (shelf) done: the Marigo Shelf with "View as list", no book links (D13). Shop, "Explore the collection" and the new "Browse the shelf →" now lead to `#shelf` (D12). The shelf listens for a curation request from the category index (step 6, AC2-11). Unlike the lab, the cover tint cross-fades opacity layers instead of animating `background-color` (ADR 003). AC2-17 was also checked with all 17 books on `/lab/parity`. New proposed copy: the shelf sample notice "Sample titles with covers generated for our prototype — not yet available to order." (D11, D14, O-2).
- 2026-12-19: Shelf fix (owner report: clicking a spine sometimes opened a book two places along). The flat box of each 3D book and the shelf slots overlapped neighbouring spines. Books are now never pointer targets, and only spine buttons are. Checked: 90 points per state across three shelf states hit the right spine, and real clicks select the aimed book.
- 2026-12-19: M003 step 6 (indexes) done. The ink-band category index (D17) opens shelf curations (AC2-11), and the author index lists all 14 sample authors with counts and titles as text. Sections now follow this spec's order (shelf, collections, authors, story). Beyond the lab: the keyboard fan anchors left of the count so it never covers it; on phones the count sits under the label; author rows show their books beside the name instead of beneath it (the list is about 2,200px tall rather than 5,700px), and on wide screens titles get their own column. Dimmed rows were measured at 3.7:1 (ink) and 3.8:1 (paper); the rose eyebrow on ink is about 9:1. New proposed copy: the notice "Categories open the matching shelf." (listed in this spec).
- 2026-12-19: M003 step 7 (story, journal, newsletter) done, so all ten sections are in place. Unlike the lab: the name-fade uses opacity, not `filter: blur`, and the journal art reveal uses scale and opacity, not `clip-path` (ADR 003). The journal shows only the real entry (AC2-07), and the status line is plain text rather than `role="status"`, so it is not announced on load. Fixed the "moon" cover motif, whose crescent rendered with no area (inner arc radius); this also fixed the lab copy.
- 2026-12-19: M003 step 8 done. Full verification recorded: 39 criteria pass (three with the D16/D18/D20 amendments or notes), AC2-23 passes by inspection, AC2-39 is partial (no Node.js 24). Fixed during verification: raw durations → tokens (`--dur-settle`), wordmark and short-link touch targets, index dimming of small text, and book transitions under reduced motion. D18–D21 recorded. Spec 001 superseded. Not marked Implemented until O-4 and O-5 are done.
- 2026-12-19: Changes from [Spec 003](003-book-pages.md) (approved, D22): header and footer links are written `/#…` (RB-2); featured books, the shelf's "Open the book →" and its list titles link to book pages, superseding D13 (no book links) for those controls (RB-3); the homepage takes part in the page transition. AC2-10 and AC2-37 are read together with Spec 003 (RB-1, RB-2, AC3-25). The homepage was re-verified in M004 ([Spec 003 record](003-book-pages.md#verification-record-2026-12-19-m004)).
- 2026-12-19: [Spec 004](004-header-search.md) (approved, D36) reverses X4 for Search: a Search button joins the header. AC2-03 now reads "no Bag" for that control; prices, purchase controls and Bag stay excluded.
- 2026-12-20: O-1 checked ([record](../product/catalog-verification.md)). Kapllani's original language corrected to Greek and *Bagëti e bujqësi* to a long poem; tag and title decisions D58–D61 proposed.
- 2026-12-20: D58–D61 accepted. "Contemporary" now means first published after 1990 (D58): *Oh*, *Vdekja më vjen prej syve të tillë* and *Lum Lumi* moved to the Classics shelf. O-1 closed.
