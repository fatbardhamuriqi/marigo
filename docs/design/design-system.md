# Margo design system: v0.1 (provisional)

- **Status:** Provisional. In use by the prototype homepage (M002).
- **Date:** 2026-12-16
- **Scope:** The visual direction for the prototype. It will be replaced or revised when official brand assets (logo, typefaces, palette, photography) arrive.
- **Implementation:** tokens are in `src/app/globals.css` and fonts in `src/app/layout.tsx`. Those files hold the exact values. This document defines intent, names and rules.

> **Provisional.** Brand colours, typefaces and imagery are placeholders. Token **names** are the stable contract. Token **values** can change without touching components.

## Decision status

| Item | Status | Source |
| ---- | ------ | ------ |
| Mood: literary, warm, curated, premium, calm, modern-editorial | **Confirmed** (direction) | Project owner |
| Layout character: generous whitespace, clean layout, rounded buttons, understated borders, soft neutral backgrounds | **Confirmed** (direction) | Project owner |
| Visual reference (a third-party bookstore template screenshot) | **Confirmed** as inspiration only | Project owner |
| Colour palette | **Provisional**, specified by the owner | Project owner |
| Typefaces: Cormorant Garamond (headings), DM Sans (body) | **Provisional**, specified by the owner (M002) | Project owner |
| Wordmark: text only, "MARGO", uppercase, burgundy | **Provisional**, specified by the owner | Project owner |
| Imagery: token-coloured placeholders | **Placeholder** until photography and cover art exist | M002 |
| Light mode only | **Proposal**, applied in v0.1 | Not requested. Keeps v0.1 small |
| Type scale, spacing and radii | **Proposal**, applied in v0.1 | Tunable in `globals.css` |

## Visual reference

**Taken from it:**

- **Header:** wordmark on the left, centred sans navigation, a hairline divider.
- **Hero:** two columns, about 5:7. A burgundy eyebrow, a very large serif headline wrapping over several lines, a muted intro, then a primary pill button and an outlined pill button. On the right, a large, nearly square media panel with small corner radii.
- **Section rhythm:** neutral bands that alternate between darker and lighter.
- **Section header:** burgundy eyebrow above a serif H2.
- **Book grid:** three across on desktop.

**Not taken from it:**

- its name, copy, photography or artwork
- the search and cart icons
- exact pixel values

## Principles

1. **Editorial, not e-commerce.** Books and words lead, and the interface stays quiet.
2. **Whitespace and alternating backgrounds** separate sections, before borders or boxes do.
3. **One accent.** Burgundy is for the wordmark, eyebrows, primary actions and one closing band.
4. **Quiet surfaces.** Hairline borders, no gradients, and one soft shadow, used only on book covers.
5. **Albanian is first-class.** Fonts must cover ë and ç, and layouts must leave room for longer strings.

## Colour tokens

Components use only these names (`bg-*`, `text-*`, `border-*`). Tailwind's default palette is disabled, so a non-token colour does not compile into the CSS.

| Token | Value | Name | Use |
| ----- | ----- | ---- | --- |
| `background` | `#F4F0EA` | Warm Ivory | Default page and lighter section bands |
| `surface` | `#EEE8DF` | Soft Cream | Header and hero, alternate bands, panels |
| `accent` | `#8C2F39` | Burgundy | Wordmark, eyebrows, primary buttons, focus ring |
| `accent-strong` | `#6F222C` | Burgundy Dark | Button hover, newsletter band |
| `foreground` | `#1D1917` | Deep Charcoal | Headings, body text, outline-button borders |
| `muted` | `#6E655E` | Warm Gray | Intros, metadata, notices |
| `border` | `#D8CEC2` | Soft Taupe | Decorative hairlines, placeholder backdrop |
| `on-accent` | `#F4F0EA` | Warm Ivory | Text on `accent` / `accent-strong` |

### Contrast (Confirmed by calculation, WCAG 2.x)

| Pairing | Ratio | Result |
| ------- | ----- | ------ |
| `foreground` on `background` / `surface` | 15.4 / 14.3 | AAA |
| `muted` on `background` / `surface` | 5.0 / 4.7 | AA |
| `accent` on `background` / `surface` | 7.2 / 6.7 | AAA / AA |
| `on-accent` on `accent` / `accent-strong` | 7.2 / 9.5 | AAA |
| `border` on `background` | 1.4 | Decorative only |

Rules:

- `border` is for decoration only. Control outlines use `foreground`.
- Never put `muted` text on `border` fills.

## Typography

| Role | Family | Token |
| ---- | ------ | ----- |
| Headlines, section headings, book and author names, editorial ledes | Cormorant Garamond (400/500/600, plus italic) | `font-serif` |
| Body, navigation, buttons, eyebrows, wordmark, metadata | DM Sans (variable) | `font-sans` |

- **Loading:** through the built-in `next/font/google` (no extra dependency), self-hosted at build time, subsets `latin` and `latin-ext`.
- **Fallbacks:** Georgia / Times New Roman / serif, and system-ui / Helvetica / Arial / sans-serif.
- **Albanian support (Confirmed, 2026-12-16):** the built font CSS declares the Latin face for U+0000–00FF, which includes ë U+00EB and ç U+00E7. In headless Chrome, Albanian titles rendered in Cormorant Garamond, not a fallback font.
- **Constraint:** Cormorant is delicate at small sizes. Use it at about 1.125rem and above. Keep smaller text in the sans.

### Type tokens

| Token | Use |
| ----- | --- |
| `text-display` | Hero H1. Fluid size, tight leading |
| `text-heading` | Section H2. Fluid size |
| `text-title` | H3: book, collection and author names |
| `text-lead` | Hero intro, section intros, longer copy |
| `text-eyebrow` | Uppercase labels, with wide tracking |
| `tracking-wordmark` | Wordmark letter spacing |

## Layout and spacing

| Token / convention | Use |
| ------------------ | --- |
| `max-w-page` (via `Container`) | Content width, with 16 / 24 / 32px gutters at mobile / tablet / desktop |
| `max-w-wide` (via `Container width="wide"`) | Header, so the wordmark sits near the edge |
| `py-section` (via `Section`) | Fluid vertical rhythm between bands |
| Tailwind's default 4px scale | Everything else |
| Breakpoints | Tailwind defaults. Header menu toggle below `md` (768px), two-column layouts from `lg` (1024px) |

## Shape and elevation

| Token | Use |
| ----- | --- |
| `rounded-full` | Buttons (pills) |
| `rounded-media` | Hero media, panels, cards |
| `rounded-cover` | Book covers |
| `shadow-xl shadow-foreground/15` | Book covers only |

## Components

| Component | Behaviour |
| --------- | --------- |
| `Wordmark` | "MARGO" in uppercase bold sans, burgundy, wide tracking. Links to `/`. Swap its contents for the logo later |
| `ButtonLink` | Pill link, at least 48px tall. `primary` is accent fill (hover `accent-strong`). `secondary` is a `foreground` outline (hover `background` fill) |
| `Eyebrow` | Uppercase accent label, balanced wrapping. `inverse` variant for accent bands |
| `SectionHeading` | Eyebrow + serif H2 + optional muted intro |
| `Section` / `Container` | Background band (`background`, `surface` or `accent`) with shared rhythm and gutters |
| `BookCover` | Fixed 2:3 frame. Typographic placeholder (tones: accent, ink, paper), or real artwork letterboxed with `object-contain` |
| `BookCard` | Cover on a 4:5 `surface` panel, then title, author and form |
| `HeroMedia` | Aspect ratio 4:3 on mobile and 1:1 from `lg`. Shows a photograph (`object-cover`) or a labelled token-coloured bookshelf placeholder |
| Focus | Every interactive element: 2px `accent` outline, 3px offset, on `:focus-visible` |

## Imagery

- **Now:** token-coloured placeholders, labelled as placeholders where a photo is expected. No stock photos, no hotlinked covers, nothing from the reference.
- **Brand phase:** warm, natural-light photography of books and reading spaces, plus licensed cover artwork.

## Motion

Colour transitions of at most 200ms, the menu-icon transform, and smooth anchor scrolling. Smooth scrolling is turned off when `prefers-reduced-motion` is set.

## Updating the system

1. Change token values in `src/app/globals.css` and fonts in `src/app/layout.tsx`.
2. Replace the `Wordmark` contents with the logo, and `src/app/icon.svg` with the brand icon.
3. Set `hero.image` in `src/content/home.ts`, and pass `image` to `BookCover` when artwork exists.
4. Update this document and its changelog.

## Open items

1. Official logo, typefaces, palette and photography.
2. Dark mode: out of scope.
3. Component library: [ADR 002](../architecture/decisions/002-ui-components-shadcn.md) is still Proposed. v0.1 uses none.

## Changelog

- 2026-12-16: v1 draft, aligned with the visual reference.
- 2026-12-16: Renamed v0.1 for M002. Typefaces set to Cormorant Garamond and DM Sans as specified by the owner. Implemented in code. Exact values moved to `globals.css` as the source of truth.
