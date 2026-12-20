# Marigo design system: v0.1 (provisional)

- **Status:** Provisional. **v0.3** is in use (M004, [Spec 003](../specs/003-book-pages.md)): v0.1 plus the [v0.2 additions](#v02-additions-draft-m003) for the homepage and the [v0.3 additions](#v03-additions-m004) for book pages, the page transition and the 404 page.
- **Date:** 2026-12-16 (reconciled in the M002 review); v0.2 draft started 2026-12-18
- **Scope:** The visual direction for the prototype. It will be replaced or revised when official designer assets (logo, typefaces, palette, photography) arrive.
- **Implementation:** colour values are mirrored in `src/app/globals.css` (the code is the source of truth; this table records the owner-approved values). Other sizes, spacing and radii live only in `globals.css`. Fonts are in `src/app/layout.tsx`.

> **Provisional.** All values are placeholders until official designer assets arrive. Token **names** are the stable contract. Token **values** can change without touching components.

## Decision status

| Item | Status | Source |
| ---- | ------ | ------ |
| Direction: warm, sophisticated, editorial independent bookstore. Generous whitespace, pill buttons, subtle borders, no heavy shadows, consistent light theme | **Confirmed** (direction) | Owner, M002 review |
| Colour values (below) | **Provisional**, owner-specified | Owner, M002 review |
| Typefaces: Cormorant Garamond (headings), DM Sans (body and navigation) | **Provisional**, owner-specified | Owner, M002 |
| Wordmark: "MARIGO", uppercase, burgundy, generous letter spacing, text only | **Provisional**, owner-specified | Owner, M002 |
| Hero: about 40% text / 60% imagery. Fluid headline, about 80–96px at large desktop widths and 48–56px on mobile, with no forced minimum at intermediate widths | **Confirmed** | Owner, M002 review; D7 |
| Visual reference (third-party template screenshot) | **Confirmed** as inspiration only | Owner |
| Imagery: token-coloured placeholders | **Placeholder** | M002 |
| Section background order (band rhythm), type scale, spacing, corner radii, softened book-cover shadow, burgundy newsletter band | **Provisional**, accepted into v0.1 (D8). Subject to revision when official brand assets arrive | Owner, 2026-12-18 |

## Visual reference

**Taken from it:**

- **Header:** wordmark on the left, centred sans navigation, a hairline divider.
- **Hero:** split layout with a burgundy eyebrow, a very large serif headline over several lines, a muted intro, primary and outlined pill buttons, and a large near-square media panel.
- **Section rhythm:** ivory bands alternating with lighter bands.
- **Section headers and grid:** an eyebrow above a serif H2, and books three across.

**Not taken from it:** its name, logo, distinctive copy, photography, artwork, the search and cart icons, and exact pixel values.

**Boundary (R-HP-20):** the reference may inspire tone, layout and hierarchy. Marigo's copy must be original. Directly reproducing the reference's distinctive text, branding or imagery is prohibited. Two section headings that matched the reference word for word were replaced (D1). "Stories worth bringing home." is retained as Marigo's own headline, by owner decision.

## Principles

1. **Editorial, not e-commerce.** Books and words lead, and the interface stays quiet.
2. **Whitespace and alternating backgrounds** separate sections, before borders or boxes do.
3. **One accent.** Burgundy is for the wordmark, eyebrows, primary actions and the closing newsletter band.
4. **No heavy shadows.** Hairline borders and one subtle shadow, used only on book covers.
5. **Albanian is first-class.** Fonts must cover ë and ç, and layouts must leave room for longer strings.

## Colour tokens

Components use only these names (`bg-*`, `text-*`, `border-*`). Tailwind's default palette is disabled, so a non-token colour does not compile into the CSS.

| Token | Value | Role | Use |
| ----- | ----- | ---- | --- |
| `background` | `#F4F0EA` | Background | Header, hero, ivory bands, footer |
| `surface` | `#EEE8DF` | Surface | Panels: book-cover panels, collection tiles, journal note |
| `surface-light` | `#FAF8F4` | Light surface | Lighter alternating bands, author cards, placeholder caption |
| `accent` | `#8C2F39` | Primary accent | Wordmark, eyebrows, primary buttons, focus ring |
| `accent-strong` | `#6F222C` | Primary hover | Primary button hover, newsletter band |
| `foreground` | `#1D1917` | Foreground | Headings, body, outline-button borders |
| `muted` | `#6E655E` | Muted foreground | Intros, metadata, notices |
| `border` | `#D8CEC2` | Decorative border | Hairlines, placeholder backdrop |
| `on-accent` | `#FFFFFF` | On primary | Text on `accent` / `accent-strong` |

### Band rhythm (applied)

| Order | Bands |
| ----- | ----- |
| 1–3 | Header and hero: `background` · Featured books: `surface-light` · About: `background` |
| 4–6 | Collections: `surface-light` · Authors: `background` · Journal: `surface-light` |
| 7–8 | Newsletter: `accent-strong` · Footer: `background` |

### Contrast (Confirmed by calculation, and in the browser on 2026-12-16)

| Pairing | Ratio | Result |
| ------- | ----- | ------ |
| `foreground` on `surface-light` / `background` / `surface` | 16.5 / 15.4 / 14.3 | AAA |
| `muted` on `surface-light` / `background` / `surface` | 5.4 / 5.0 / 4.7 | AA |
| `accent` on `surface-light` / `background` / `surface` | 7.7 / 7.2 / 6.7 | AAA / AA |
| `on-accent` on `accent` / `accent-strong` | 8.1 / 10.8 | AAA |
| `border` on `background` | 1.4 | Decorative only |

Rules:

- `border` is for decoration only. Control outlines use `foreground`.
- Never put `muted` text on `border` fills (3.7:1).

## Typography

| Role | Family | Token |
| ---- | ------ | ----- |
| Headlines, section headings, book and author names, ledes, footer tagline | Cormorant Garamond (400/500/600, plus italic) | `font-serif` |
| Body, navigation, buttons, eyebrows, wordmark, metadata | DM Sans (variable) | `font-sans` |

- **Loading:** through the built-in `next/font/google` (no extra dependency), self-hosted at build time, subsets `latin` and `latin-ext`.
- **Fallbacks:** Georgia / Times New Roman / serif, and system-ui / Helvetica / Arial / sans-serif.
- **Albanian support (Confirmed):** the Latin face covers U+0000–00FF (ë U+00EB, ç U+00E7). In headless Chrome, Albanian titles render in Cormorant Garamond.
- **Rule:** no serif text below **1.25rem**. Cormorant is delicate at small sizes; smaller text uses the sans.

| Token | Use |
| ----- | --- |
| `text-display` | Hero H1. Fluid: about 50px at 390px wide, about 93px at 1440px, capped at 96px |
| `text-heading` | Section H2 |
| `text-title` | H3: book, collection and author names |
| `text-lead` | Intros and longer copy |
| `text-eyebrow` | Uppercase labels with wide tracking (copy is stored in normal case and uppercased by CSS) |
| `tracking-wordmark` | Wordmark letter spacing |

## Layout, shape and elevation

| Token / convention | Use |
| ------------------ | --- |
| `max-w-page` (via `Container`) | Content width, with 16 / 24 / 32px gutters |
| `max-w-wide` (via `Container width="wide"`) | Header |
| `py-section` (via `Section`) | Vertical rhythm between bands |
| Hero | The Typeset hero (v0.2, M003 step 3) replaced the 40/60 grid; see [v0.2 components](#components-1) |
| `rounded-full` | Pill buttons |
| `rounded-media` / `rounded-cover` | Panels and media / book covers |

## Components

| Component | Behaviour |
| --------- | --------- |
| `Wordmark` | "MARIGO" in uppercase bold sans, burgundy, wide tracking. Links to `/` |
| `ButtonLink` | Pill link, at least 48px tall. `primary` is accent fill with white text (hover `accent-strong`). `secondary` is a `foreground` outline |
| `Eyebrow` | Uppercase accent label, balanced wrapping. `inverse` variant for accent bands |
| `SectionHeading` | Optional eyebrow + serif H2 + optional intro |
| `Container` | Centred page container with the shared gutters (`Section` was removed in M003 step 7; each v0.2 section owns its band) |
| `BookCover` / `BookCard` | Replaced by `Book3D` in M003 step 4 and removed |
| `SiteNav` | Replaced `MobileNav` in M003 step 2; see [v0.2 components](#components-1) |
| Focus | 2px `accent` outline with 3px offset on `:focus-visible` |

## Imagery and motion

- **Imagery:** placeholders only, labelled where a photo is expected. No stock photos, hotlinked covers or reference assets.
- **Motion:** colour transitions of at most 200ms, the menu-icon transform, and smooth anchor scrolling, which is off when `prefers-reduced-motion` is set.

## v0.2 additions (draft, M003)

Source: the immersive direction approved by the owner (X1–X6) and [Spec 002](../specs/002-homepage-v2.md). These items are added in M003 step 1. Items marked *later step* are written up as their M003 step lands.

### Motion System v0.1 (approved, X2)

Tokens are plain custom properties in `globals.css` (`:root`), not `@theme`, so Tailwind's own `ease-*` utilities are unchanged.

| Token | Value | Use |
| ----- | ----- | --- |
| `--dur-1` | 180ms | Level 1: hover, focus, buttons, links, tilt settle (520ms inside pointer regions) |
| `--dur-2` | 700ms | Level 2: reveals, masks, entrances |
| `--dur-3` | 900ms | Level 3: book pull-out and shelf poses |
| `--dur-settle` | 520ms | A book following the pointer settles (tilt regions, index fan) |
| `--stagger-1` / `--stagger-2` | 40 / 90ms | Spines and fans / editorial lines |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Arrivals |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | State-to-state changes |
| `--ease-book` | `cubic-bezier(.2,.9,.25,1.06)` | Physical objects: a slight settle |

**Rules** (authoritative text in Spec 002):
- Animate transform and opacity only (ADR 003).
- Nothing loops or animates off screen.
- One Level 3 experience per page: the shelf.
- Scroll-linked effects use CSS scroll-driven animation behind `@supports`, with a static fallback.
- Under reduced motion, positional animation, tilt, parallax and smooth scrolling are off, and content renders in its final state.

### Book paper

| Token | Value | Use |
| ----- | ----- | --- |
| `--paper-edge` | `#f6f1e7` | Page edges of the physical book |
| `--paper-line` | `#e2d8c6` | Page lines on those edges |
| `--book-shade` / `--book-glint` | `#000` / `#fff` | Light on physical objects (hosts can also fade a book's shadow with `--book-shadow`, 0–1), always used translucent through `color-mix`, so components hold no raw colour values (AC2-26) |

**Anchors:** `html` has `scroll-padding-top: 4.5rem`, so a jump to a section clears the sticky header.

Cover colours are **content**, not tokens: they live with each book in `src/content/catalog.ts`, like photography.

### Components

| Component | Behaviour |
| --------- | --------- |
| `Book3D` (`src/components/books`) | A physical book from catalogue data: six faces in CSS 3D, a generated or image cover, a spine with the surname and a fitted title (minimum sizes scale with books narrower than the shelf's), a hinge crease, a pointer sheen and a soft shadow. Pose is set with CSS variables. It is decorative (`aria-hidden`) and server-safe. Styles are in a CSS Module |
| `Tilt` (`src/components/books`) | Client island (exception E-02). Pointer and focus write `--tilt-x`, `--tilt-y`, `--tx`, `--ty` and `--lift`. Mouse and pen only, never touch; off under reduced motion |
| `SiteNav` (`src/components`) | Client island (exception E-01, amended). Sticky header with wordmark, links centred from 900px, and a "Menu" button below that. Always visible while scrolling (D16). Transparent at the top; a frosted `surface-light` (92%) background with a hairline fades in over the first 6rem of scroll, linked to the scroll position (fallback: a `--dur-2` fade after 40px; instant under reduced motion). It never moves or resizes. The menu is a full-screen `accent-strong` modal `<dialog>` with large serif links; links rise in with `--stagger-2`. Transform and opacity only |
| `SiteFooter` | The `accent` band: serif tagline, grouped navigation ("Explore", "Marigo"), an oversized decorative "MARIGO" mark (`aria-hidden`, ≈21.5vw, capped at 19.5rem), then positioning, prototype notice and copyright. No customer-care or contact content |
| Typeset hero (`src/components/home/Hero`) | `surface-light`, tucked under the transparent header. Serif headline at `clamp(3rem, 0.4rem + 10.6vw, 10.5rem)` (16.5vw in four lines below 640px), line height 0.9, tracking −0.025em; "bringing" in italic `accent`; middle line indented 1.15em; last line right-aligned from 1024px. *Pallati i ëndrrave* stands after "Stories" (0.74em wide) and two books lie stacked before "home." (0.92em). Entrance ≤ 1.2s: lines rise over `--dur-2`, books drop with `--ease-book`; books drift on scroll where supported. Pointer tilt through `Tilt`. The visual headline is `aria-hidden`; a visually hidden copy carries the text |
| Featured books (`src/components/home/FeaturedBooks`) | `background` band. Large serif heading (`clamp(2.75rem, 1.6rem + 4.4vw, 6rem)`), then the three supplied books as `Book3D` with tilt. Phones: one book per row beside its form, title and author. From 768px: three columns at three heights (0, 7rem and 2.5rem down), each book standing above its left-aligned label. Hovering a book washes the whole band with 16% of its cover colour (`--dur-2`). Content reveals with scroll where supported. Since v0.3 each book and its label are one link to the book page (`BookLink`); the title turns `accent` on hover |
| `Shelf` (`src/components/shelf`) | Client island (E-03), the page's one Level 3 experience. A `surface-light` band that tints toward the chosen cover (10% `color-mix`, cross-faded opacity layers over `--dur-3`). Curation tabs with counts (2px `accent` underline), a "View as list" pill toggle, then books standing spine-out on a plank (`clamp(132px, 13vw, 184px)` wide, 3px apart). The chosen book comes forward, turns 16° to show its cover and lifts, with its shadow; neighbours part with `translateX`; all poses use `--dur-3` and `--ease-book`. Below: form · origin · curation, the serif title and the author in a polite live region, a counter (hidden below 400px) and 48px round arrows. The list view shows title (serif), author and form in rows divided by `border` hairlines. Spines enter with `--stagger-1`. Since v0.3: an underlined "Open the book →" link under the chosen book's details (its arrow nudges on hover), list-view titles link to book pages, and `/?shelf=<id>` opens a curation |
| `BookIndex` (`src/components/index`) | Client island (E-04): a typographic index used twice. Rows are numbered (`01`), with a serif label, a count and, for authors, sample titles in italic serif. **Ink** tone (the page's one ink band, X3): `foreground` background, labels `clamp(3rem, 1rem + 7.2vw, 8.5rem)`, hairlines at 16% `background`, the active label italic in a pale rose (`accent` 45% into `background`); eyebrow in the same rose family (35%). **Paper** tone (authors): `surface-light`, labels `clamp(2.25rem, 1rem + 3.4vw, 4.5rem)`, active label `accent`, titles in their own column from 1024px. From 1024px on hover devices, other rows dim (0.42 ink, 0.55 paper, so they stay above 3:1) and a fan of up to three `Book3D`s follows the pointer; keyboard focus anchors it left of the count. Below 1024px or on touch: the row crossing the middle of the screen is emphasised and its books show inline in reserved space (category rows: four 64px books beneath; author rows: three 40px books beside the name). On phones the count moves under the label |
| Our story (`src/components/home/About`) | `background` band, quiet. Serif heading up to 6rem, then the decorative name moment, *Marigo* in large italic `accent` with a muted *na* (`aria-hidden`), then the four paragraphs in serif (1.375–1.875rem, the first at 1.25em), set right on wide screens. Words ink in from 16% opacity as they reach the reading line, and the *na* fades, both scroll-linked |
| Journal (`src/components/home/Journal`) | `surface-light`. Entries come from data with a `feature`, `standard` or `note` layout; a single entry is shown alone as a feature (art 7 columns, text 5 from 900px). Art is a cover motif and palette without title or author (decorative). It settles from scale 1.15 with scroll |
| Newsletter letter (`src/components/home/Newsletter`) | `accent-strong` band: a `surface-light` letter tilted −2.5° (straightening on hover) with a generated-cover stamp and a "New York" postmark (both decorative), the italic serif heading, the supplied text and status, no form. It rises out of an `accent` envelope pocket that flows into the footer, scroll-linked (translate and rotate) |

## v0.3 additions (M004)

Added by [Spec 003](../specs/003-book-pages.md). Tokens are unchanged; everything below uses the v0.2 motion and colour tokens.

### Page transition (Level 3)

- **Forward** (any book link): the chosen book flies into its place on the book page (`.book-morph`, `--dur-2`, `--ease-in-out`; only the destination snapshot flies, so there is no ghosting) while the page slides 48px and cross-fades (`.nav-forward`: out over `--dur-1`, in after `--dur-1`, slide over `--dur-2`).
- **Back link**: the page slides the other way (`.nav-back`). The book does not fly back to the shelf (Spec 003, D32, accepted).
- The header holds still (`view-transition-name: site-header`).
- Browser back and forward, and reduced motion: instant.
- CSS in `globals.css`; pages wrap their content in `<ViewTransition {...pageTransition}>` (`src/components/book/transitions.ts`).

### Components

| Component | Behaviour |
| --------- | --------- |
| Book page (`src/app/books/[slug]`) | A stage washed with 16% of the cover colour fading into `background`. From 1024px two columns (5fr / 6fr): the book sticks on the left (`Book3D` at `clamp(176px, 22vw, 280px)`, turned −24°, with `Tilt`) while the text scrolls; one column below. Back link, eyebrow (form · literary context), serif title `clamp(2.75rem, 1.8rem + 3.6vw, 5.5rem)`, author in serif 1.75rem, a two-column facts list with `border` hairlines, curation chips (44px pills, filled `foreground` on hover), the sample notice, and "Beside it on the shelf" on `surface-light` (two or four columns of `Book3D` with titles). The heading rises in over `--dur-2` with `--stagger-2` |
| `BookTitle` (`src/components/book`) | The `<h1>`. Each lowercase ë drops its dots in `accent` once (Level 2, `--dur-3`, `--ease-book`, staggered `--stagger-1`). The dots are a CSS pseudo-element with empty alternative text, so the title is page text exactly once. Split line 0.38em (Cormorant Garamond); words with an ë never wrap inside |
| `BookLink`, `MorphBook`, `MorphTarget` (`src/components/book`) | Client code for the morph. Only the clicked book carries its view-transition name; arming one disarms every other; a page kept hidden by Cache Components drops its names |
| Look inside (`src/components/openbook`, in the shelf) | D35: choosing a spine opens the book on the plank, centred on its place and 2.5rem forward (the standing copy hides). Its page width is the book's own width, so it reads as the same book opening; it stands upright (tilted back 8°, then 4° when open) rather than lying on a table. Neighbours part to clear the spread plus 2.5rem each side (`--dur-3`, `--ease-book`). Under the shelf: 44px round ← → page buttons, the spread in `muted` tabular figures, a "Close the book" pill, then "Open the book →" and the preview note. Paper in `--paper-edge`, page shading `foreground` at low strength; turns over `--dur-3` + `--dur-1`; instant under reduced motion |
| Search (`SiteNav`, `src/components/search`) | Spec 004. In the header at every width: a CSS magnifier (ring and handle) with "Search" (icon only below 400px), 44px. The panel: a full-screen `surface-light` dialog (the menu's fade) with an `accent` small-caps label, a Close pill, a large serif field on a 2px `foreground` underline, the four round ë/Ë/ç/Ç keys, italic serif suggestions, then results under small-caps group labels (Books, Shelves) in `border`-ruled rows: a flat cover swatch (paper, accent band, ink frame from catalogue data), the serif title, the author in `muted` and the form in `accent` small caps; shelves show their name and count. Results change without animation |
| Browse by letter (`SearchPanel`) | Spec 005. In the search panel while the field is empty, under a `foreground` rule: a small-caps "Browse A to Zh" label, a Titles/Authors pill switch (chosen pill in `foreground`), a `muted` note, then the 36 letters as 44px serif keys in 6/9/12/18 columns (chosen key in `foreground`; empty letters greyed and disabled). The chosen letter stands large in `accent` serif beside its list, which uses the search result rows; authors appear as italic serif "Surname, First name" over their books. The large letter rises in (`--dur-2`); the list does not animate |
| Language switch (`LanguageSwitch`) | Spec 006. The other language in its own name ("Shqip" / "English"), as a 44px text link: in the header after Search from 900px, as an outlined pill in the menu's footer row below 900px, and in the footer as a "Language" group listing both, the current one in semibold and underlined. Switching cross-fades the page (`nav-lang`, `--dur-1`) |
| 404 page (`src/app/not-found.tsx`) | The lost letters: ë and ç at `clamp(9rem, 30vw, 26rem)`, their dots and tail fallen on the floor in `accent` (they fall after `--dur-settle`); a tap or Enter puts each back (`--dur-3`, `--ease-book`), another makes them jump or swing. Buttons hug the 1em glyph box. Below, on `background`: the search field (pill), four 48px round ë/Ë/ç/Ç keys, italic serif suggestions (44px targets), and text-only results (title in serif, author, form in `accent` small caps) |

## Updating the system

1. Change token values in `globals.css`, and fonts in `layout.tsx`.
2. Replace the `Wordmark` contents and `src/app/icon.svg` with the official assets.
3. Pass licensed cover art as `coverImage` in `src/content/catalog.ts` (the hero has no photograph since v0.2).
4. Update this document and its changelog.

## Changelog

- 2026-12-16: v1 draft, aligned with the visual reference.
- 2026-12-16 (M002): Renamed v0.1. Cormorant Garamond and DM Sans. Implemented.
- 2026-12-16 (M002 review):
  - Owner palette applied: added `surface-light`; `on-accent` changed to `#FFFFFF`.
  - 40/60 hero and 80–96 / 48–56px headline targets applied.
  - Band rhythm moved to `background` / `surface-light`; cover shadow softened.
  - **Correction:** the M002 version had silently lowered the minimum serif size from 1.25rem to 1.125rem. That is reverted to 1.25rem, and the implementation now complies.
- 2026-12-16 (brand rename): **Margo → Marigo**. The wordmark is now "MARIGO". Colours, typography, layout and direction are unchanged. The reproduction boundary is clarified (D1), and fluid headline sizing is confirmed (D7). D8 is still pending.
- 2026-12-18: **D8 resolved.** The owner accepted the section background order, type scale, corner radii, softened book-cover shadow and burgundy newsletter section as part of provisional v0.1. No visual changes; values stay revisable when official brand assets arrive.
- 2026-12-18 (immersive exploration): the owner approved a B-led direction, Motion System v0.1 and one ink band per page (X1–X3, see [explorations/immersive-direction.md](explorations/immersive-direction.md)). These join this document as v0.2 through Spec 002; no values change yet.
- 2026-12-18 (M003 step 1): v0.2 draft started. Motion tokens and book-paper tokens added to `globals.css`; `Book3D` and `Tilt` added. The live homepage still uses v0.1 only.
- 2026-12-19 (M003 step 2): `SiteNav` and the accent footer added; `MobileNav` removed. Shade and glint tokens added; the book's styles now use tokens only. Keyframes `menu-in` and `rise` added to `@theme`.
- 2026-12-19 (M003 step 3): Typeset hero added; `HeroMedia` and the 40/60 hero grid removed. Spine-text minimums now scale with small books.
- 2026-12-19 (D16): the header stays visible while scrolling; scroll-linked frosted fade replaces hide-on-scroll.
- 2026-12-19 (M003 step 4): featured books rebuilt with `Book3D`; `BookCover`, `BookCard` and the cover shadow convention removed.
- 2026-12-19 (M003 step 5): `Shelf` added. Spine titles get a 1.15 line height so glyphs never clip.
- 2026-12-19 (M003 step 6): `BookIndex` (ink and paper tones) added; `Eyebrow` gains an `ink` tone. The old collection tiles and author cards are removed.
- 2026-12-19 (M003 step 7): Our story, Journal and the letter added; `Section` removed. Fixed the "moon" cover motif, whose crescent rendered with no area.
- 2026-12-19 (M003 step 8): v0.2 in use by the live homepage. `--dur-settle` token added.
- 2026-12-19 (M004, Spec 003): v0.3. Book pages, `BookTitle` (the ë drop), the page transition and morph, and the 404 page with the lost letters and search. Featured books and the shelf link to book pages. No new tokens.
- 2026-12-19 (D34): Look inside added to the shelf; the open book from E1 joins the system with token colours.
- 2026-12-19 (D35): Look inside moves into the shelf itself; the dialog is removed.
- 2026-12-19 (M005, Spec 004): Search in the header and its panel; cover swatches for search results.
- 2026-12-20 (M006, Spec 005): Browse by letter in the search panel.
- 2026-12-20 (M007, Spec 006): Language switch; every component's text now comes from the dictionaries.
