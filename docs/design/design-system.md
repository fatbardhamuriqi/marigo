# Marigo design system: v0.1 (provisional)

- **Status:** Provisional. In use by the prototype homepage (M002).
- **Date:** 2026-12-16 (reconciled in the M002 review)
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
| Hero grid | `2fr / 3fr` columns from `lg` (1024px), which is 40% / 60% |
| `rounded-full` | Pill buttons |
| `rounded-media` / `rounded-cover` | Panels and media / book covers |
| `shadow-lg shadow-foreground/10` | Book covers only (subtle) |

## Components

| Component | Behaviour |
| --------- | --------- |
| `Wordmark` | "MARIGO" in uppercase bold sans, burgundy, wide tracking. Links to `/` |
| `ButtonLink` | Pill link, at least 48px tall. `primary` is accent fill with white text (hover `accent-strong`). `secondary` is a `foreground` outline |
| `Eyebrow` | Uppercase accent label, balanced wrapping. `inverse` variant for accent bands |
| `SectionHeading` | Optional eyebrow + serif H2 + optional intro |
| `Section` / `Container` | Band (`background`, `surface`, `light` or `accent`) with shared rhythm and gutters |
| `BookCover` / `BookCard` | 2:3 cover (typographic placeholder, or real artwork with `object-contain`) on a 4:5 `surface` panel, then title, author and form |
| `HeroMedia` | 4:3 on mobile, 1:1 from `lg`. A photograph, or a labelled bookshelf placeholder |
| `MobileNav` | Client-side menu toggle below 768px (exception E-01) |
| Focus | 2px `accent` outline with 3px offset on `:focus-visible` |

## Imagery and motion

- **Imagery:** placeholders only, labelled where a photo is expected. No stock photos, hotlinked covers or reference assets.
- **Motion:** colour transitions of at most 200ms, the menu-icon transform, and smooth anchor scrolling, which is off when `prefers-reduced-motion` is set.

## Updating the system

1. Change token values in `globals.css`, and fonts in `layout.tsx`.
2. Replace the `Wordmark` contents and `src/app/icon.svg` with the official assets.
3. Set `hero.image` in `src/content/home.ts`, and pass `image` to `BookCover`.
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
