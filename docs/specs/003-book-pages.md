# Spec 003: Book pages

- **Status:** **Approved; built in M004** (2026-12-19). Automated verification is complete ([record](#verification-record-2026-12-19-m004)). The owner accepted the three findings from the build (D31–D33, [amendments](#amendments-from-m004-accepted)). The owner added Look inside on the shelf (D34, then D35: the book opens on the shelf itself). Not yet marked Implemented: the manual cross-browser and assistive-technology checks (O-4) and the Node.js 24 run (O-5) are still open.
- **Date:** 2026-12-19
- **Scope:** A page for every book in the sample catalogue (`/books/[slug]`), the ways in from the homepage, the shelf → book page transition, and a site 404 page. Author pages, search in the header, commerce and "look inside" are **out of scope** (see [Explicitly excluded](#explicitly-excluded)).
- **Implements:** Spec 002 D13 (book pages deferred to this spec); the immersive direction's shelf → page morph ([immersive direction](../design/explorations/immersive-direction.md), Level 3); ADR 003 decision 3 ("applies from Spec 003").
- **Depends on:**
  - [Spec 002](002-homepage-v2.md), whose homepage this extends. Every Spec 002 rule not changed here still applies
  - [Design system v0.2](../design/design-system.md), updated to v0.3 as part of implementation
  - [ADR 001](../architecture/decisions/001-tech-stack.md) and [ADR 003](../architecture/decisions/003-motion-and-3d.md), both Accepted
- **Requires:** the requirement amendments RB-1 to RB-4 below, approved (D22). They are recorded in [requirements](../product/requirements.md) and take effect as M004 implements them.
- **Reference implementation:** the lab's `/lab/books/[slug]` (book page and morph), `/lab/lost` (404) and `/lab/letters` (ë). **The lab is evidence, not the specification.** Where they differ, this spec wins; the main differences are listed under [Differences from the lab](#differences-from-the-lab).

## Objective

Give every book somewhere to go. Choosing a book on the shelf or in Featured opens its own page, and the book itself carries over from one page to the next as a single object. The page tells the truth about what we know (title, author, form, language, literary context, the curations it sits in) and nothing more: no invented descriptions, no prices, no purchase placeholder. Wrong addresses, which become possible once there are routes, land on a 404 page in the brand's voice.

## What stays from Spec 002

All of it, unless a row below says otherwise:

- honesty rules (sample notices, no commerce, no invented biographies, descriptions, quotations or contact details);
- language rules (`lang="en"`, titles carry their own `lang`);
- accessibility (one `<h1>`, landmarks, skip link, keyboard, visible focus, AA contrast, 44px targets);
- the motion system (tokens, levels, reduced motion, transform and opacity only, one Level 3 experience per page);
- static prerendering, server-first components, no new dependencies.

## Pages and routes

| Route | What | Rendering |
|-------|------|-----------|
| `/` | The homepage (Spec 002), with the entry points below | Static, unchanged |
| `/books/[slug]` | One page per catalogue book. `slug` is the catalogue's ASCII slug, e.g. `/books/pallati-i-endrrave` (D23) | Static: all 17 prerendered with `generateStaticParams`. An unknown slug calls `notFound()` |
| Any unknown address | The 404 page (D27) | `src/app/not-found.tsx`, inside the root layout (header and footer), HTTP status 404. *Since M007 (Spec 006): `src/app/[lang]/not-found.tsx`, in the address's language; status 200 with `noindex` (Spec 006, D56, accepted 2026-12-20; revisit with hosting)* |

**Confirmed** (Next.js 16 docs, `node_modules/next/dist/docs`):

- `generateStaticParams` prerenders the listed paths at build time;
- with Cache Components, `dynamicParams` is not available: paths not returned by `generateStaticParams` are rendered at request time, and the page calls `notFound()` for an unknown slug;
- `not-found.js` renders inside the root layout. The status is 404 when it is decided before the response starts streaming; once a prerendered shell has been sent, the status stays 200 and Next.js adds `<meta name="robots" content="noindex">`.

## The book page

Content comes only from `src/content/catalog.ts`. Copy marked *proposed* is new and needs the owner's approval (D24).

| # | Part | Content |
|---|------|---------|
| 1 | Header and footer | As on the homepage. Their section links become `/#…` so they work from any page (RB-2) |
| 2 | Back link | "← Back to the shelf" *(proposed)* → `/#shelf` |
| 3 | The book | `Book3D`, large, turned a little to show the spine, with `Tilt`. Decorative (`aria-hidden`) |
| 4 | Heading | Eyebrow: form · literary context (e.g. "Novel · Albania"). `<h1>`: the title, with its `lang`. Below it, the author as text (not a link; author pages are out of scope) |
| 5 | Facts | A description list: Author, Form, Original language, Literary context *(labels proposed)*. Values from data. *For a translation, "Translated by" follows Original language (D61, 2026-12-20)* |
| 6 | Curations | "On the shelf in" *(proposed)* and the curations that contain the book, each a link that opens that curation on the homepage shelf (D29) |
| 7 | Sample notice | "A sample title for our prototype — not yet available to order." *(proposed)* |
| 8 | About the book | **Only when the catalogue has an owner-supplied `description`.** None does today, so the section is absent (D24) |
| 9 | Beside it on the shelf *(proposed heading)* | Up to four other books: same author first, then the same curations. Each is a `Book3D` with title and author as text, linking to its page with the morph |

Page title: "Title — Author · Marigo". Meta description: "A sample title in the Marigo prototype." *(proposed)*. No structured data (JSON-LD) until the facts are verified (O-1).

### The ë in the title (D26)

On a title containing a lowercase ë, the two dots drop into place once as the page loads, the E3 technique (the font's own glyph, drawn twice and clipped):

- Level 2, at most `--dur-3`, staggered `--stagger-1` across several ë; never repeats;
- the `<h1>` stays real text. The moving copy of each ë is `aria-hidden` and not selectable, so screen readers and copy-paste get the title once;
- only lowercase ë: the split lines are measured for Cormorant Garamond (0.38em) and for lowercase only. Capitals and ç are not animated;
- reduced motion: the dots are simply in place;
- CSS only, no client code.

6 of the 17 sample titles contain ë (12 letters in all), all lowercase.

## Ways in

| From | Control | Notes |
|------|---------|-------|
| Shelf | "Open the book →" *(proposed)*, beside the selected book's details | A link, separate from the spine buttons, so taking a book down and opening its page stay distinct actions |
| Shelf, "View as list" | Each title becomes a link | |
| Featured books | Each book and its title link to its page | One link per book (the book and the text share it) |
| Book page | "Beside it on the shelf" books | |
| 404 search (D28) | Each result | |

Not linked: the books set into the hero headline (decorative), the index fans, the author index titles (Spec 002 keeps author rows non-interactive; revisit with author pages).

## The transition (Level 3)

The shelf → book page morph is the book page's one Level 3 experience.

- **Forward** (any link above): the chosen book flies from where it was to its place on the book page, as one object; the rest of the page slides in from the right and fades. React `<ViewTransition>` with a shared name, plus Next.js `transitionTypes` (`nav-forward`), per ADR 003. Duration `--dur-2`, `--ease-in-out`.
- **Back link** ("← Back to the shelf"): the page slides out to the right (`nav-back`). The book does not fly back to the shelf (D32).
- **Browser Back and Forward:** no animation. **Confirmed** (Next.js 16 view-transitions guide): history navigations never run view transitions, by design, to keep scroll restoration.
- **Returning to the homepage** (Back link or browser Back): the shelf shows the same curation and book, at the same scroll position. **Confirmed** in the Next.js docs: with Cache Components on (as in this project), the last three routes are kept with their state. To be verified in M004 (AC3-16).
- **Names:** a book can appear twice on one page (Featured and the shelf). A duplicate view-transition name makes the browser skip the morph (lab finding), so the shared name is set only on the element that was clicked.
- **Reduced motion:** no morph and no slide; the page changes instantly.
- **Without support** (older browsers): the page changes instantly; nothing breaks.

## Look inside on the shelf (D35, replacing D34)

The owner's request (2026-12-19), after a first version in a dialog (D34): "when I click the book on the shelf, the look inside [should] open immediately, and the other books in [the] shelf [should] be there, but a bit far from the opened book". D35 replaces D34's dialog.

- **Choosing a book opens it on the shelf.** A click or tap on a spine (or Enter/Space) takes the book down and opens it right there: the cover swings open to the first spread (inside cover and half title). The open book stands on the plank, centred on its place, a little forward.
- **The other books stay**, moved further aside: neighbours part with `translateX` to clear the whole open spread plus 2.5rem on each side.
- **Turning pages:** drag or click on the book, the arrow keys when the book has focus, or the page controls under the shelf ("Previous pages", "Next pages", the spread being shown). These are separate from the shelf's "Previous book" / "Next book" arrows, which keep a book open if one is.
- **Closing:** "Close the book" or Escape shuts the cover and puts the book back; focus returns to its spine. Choosing another book closes this one and opens that one. Changing curation closes it.
- **"Open the book →"** stays: it puts the book back on the shelf and flies it to its page.
- The pages are honest placeholders, as before (title page and catalogue details from data, grey lines for text, a note that excerpts would come from publishers, with permission); the note also shows under the shelf while a book is open.
- The open book's code loads lazily (when the pointer or focus reaches the shelf, or on the first open). The address never changes.
- Motion: part of the shelf's Level 3 experience; page turns use `--dur-3` + `--dur-1`. Reduced motion: instant.
- Book pages still have no Look inside (D25).

## The 404 page (D27, D28)

The E3 "lost letters" from `/lab/lost`, as the site's real 404:

- eyebrow "404 · Page not found", `<h1>` "This page isn't on our shelf." and the lead line *(all proposed)*;
- the ë has lost its dots and the ç its tail; they lie on the floor. A tap or Enter puts each back (a second tap makes it jump or swing). Reduced motion: they lie still and return instantly;
- "Browse the shelf" (`/#shelf`) and "Back to the homepage" (`/`);
- the accent-free search over the sample catalogue (e finds ë, c finds ç, every word must match title, author or form), with ë/ç insert buttons. Results link to book pages. It runs in the browser on the static catalogue; nothing typed leaves the page. This is **not** site search: there is still no search control in the header (R-HP-10).

## Data

- **Catalogue:** `src/content/catalog.ts` stays the source (RA-7). It is still not the final catalog model (ADR 001's open question); this spec adds no data source.
- **New optional fields**, rendered only when present:
  - `description`: owner-supplied or publisher-supplied text, with `descriptionSource` (who wrote it). Empty for all 17 books today;
  - nothing else. Publication years, publishers, translators and editions are facts that need verification (O-1) and are not added.
- **Curation links** use `/?shelf=<curation id>#shelf`. The shelf reads `shelf` from the address on the client after hydration, so `/` stays static. Without JavaScript, the link just scrolls to the shelf.

## Client Components

| Component | Status | Change |
|-----------|--------|--------|
| `SiteNav` (E-01), `Tilt` (E-02), `BookIndex` (E-04) | Accepted | `SiteNav` links become `/#…` (RB-2); otherwise unchanged |
| `Shelf` (E-03) | Accepted, **amended** (RB-3) | Adds the "Open the book →" link, list-view links, the clicked-element morph name, and reads `?shelf=` on load |
| `BookLink`, `MorphBook`, `MorphTarget` (E-07, new) | Accepted (D31) | Name only the book being opened, so the transition never sees two books with one name |
| `LostLetters` (E-05, new) | Accepted (D27) | The 404's tappable letters |
| `CatalogSearch` (E-06, new) | Accepted (D28) | The 404's search |
| `OpenBook` (E-08, new) | Accepted (D35) | The open book on the shelf, loaded lazily; the shelf (E-03) owns its page and controls |

The book page itself is a Server Component; its only client code is `Tilt`.

## Responsive behaviour

| Width | Book page |
|-------|-----------|
| < 768px | One column: back link, book (≈ 60vw, max 240px), heading, facts, curations, notice; related books two per row |
| ≥ 1024px | Two columns: the book sticks on the left (5fr) while the text scrolls on the right (6fr); related books four per row |
| All | No horizontal overflow from 360px up |

## Motion

| Element | Level | Tokens |
|---------|-------|--------|
| Shelf → page morph, directional slide | 3 | `--dur-2`, `--ease-in-out` |
| ë dots dropping in the title | 2 | `--dur-3`, `--ease-book`, `--stagger-1` |
| Heading and facts arriving | 2 | `--dur-2`, `--ease-out` (≤ 1.2s in total) |
| Tilt, links, buttons | 1 | `--dur-1` |
| 404 letters falling | 2 | `--dur-3`, `--ease-in-out` |

All Spec 002 motion rules apply. Reduced motion: no morph, no slide, no drop, no fall; everything renders in its final state.

## Performance budget

Same conditions as Spec 002 (production build, 390×844, DPR 2, 4× CPU, ~1.6 Mbps / 150ms):

| Metric | Budget |
|--------|--------|
| Book page LCP | ≤ 2.5s |
| CLS (book page, 404, homepage after the changes) | ≤ 0.1, target 0 |
| INP ("Open the book", 404 search keystroke) | ≤ 200ms |
| Homepage client JS | at most +5 KB over the M003 build |
| Book page client JS | no more than the homepage's |
| 404 client JS | at most +6 KB over the book page's |

## Acceptance criteria (draft)

Traces: RB-n (amendments below), D-n (decisions), S2 (carried from Spec 002, with its AC number).

### Routes and content

| ID | Criterion | Traces |
|----|-----------|--------|
| AC3-01 | `next build` prerenders `/books/[slug]` for all 17 catalogue books, as static pages. An unknown slug shows the 404 page | RB-1, D23 |
| AC3-02 | Each book page shows the parts listed in [The book page](#the-book-page), in order, from catalogue data only. The title carries its `lang`; the page is `lang="en"` | D24, S2 AC2-09 |
| AC3-03 | No prices, availability, purchase controls or placeholders for them, inventory claims, invented descriptions, years, quotations or biographies. The sample notice is present | D24, S2 AC2-03/05 |
| AC3-04 | "About the book" renders only for a book with a `description`, and shows its source. With today's data it renders on no page | D24 |
| AC3-05 | "Beside it on the shelf" shows up to four other books (same author first, then shared curations), each linking to its page | |
| AC3-06 | Every curation link on a book page opens the homepage shelf on that curation (with JavaScript) or scrolls to the shelf (without) | D29 |

### Navigation

| ID | Criterion | Traces |
|----|-----------|--------|
| AC3-07 | Header and footer links work from every page (`/#…`), including the 404 | RB-2 |
| AC3-08 | The shelf's "Open the book →", list-view titles and featured books link to the right book pages. Spines still only select | RB-3 |
| AC3-09 | Every link on every page goes to `/`, a homepage anchor, a book page or nowhere else. No link leads to a 404 | RB-1, S2 AC2-10 |
| AC3-10 | Unknown addresses show the 404 page inside the site header and footer, with `noindex`. The HTTP status is recorded for both an unknown address and an unknown book slug (404 expected; 200 with `noindex` is Next.js's documented behaviour once streaming has started) | D27 |

### Book and transition

| ID | Criterion | Traces |
|----|-----------|--------|
| AC3-11 | The book page uses the same `Book3D` as the homepage, from data alone | S2 AC2-14 |
| AC3-12 | Forward navigation from the shelf, featured and related books morphs the chosen book into its place on the book page, with no ghosting or second copy. Links from the 404 load the page without a morph (D33) | ADR 003, D33 |
| AC3-13 | No console warning about duplicate view-transition names on any page, including when a book is both featured and selected on the shelf | Lab finding |
| AC3-14 | Browser Back and Forward change pages without animation and without errors | Confirmed platform behaviour |
| AC3-15 | Reduced motion: no morph, slide, drop or fall; `document.getAnimations()` is empty after each page settles | S2 AC2-22 |
| AC3-16 | Returning to the homepage (Back link or browser Back) shows the shelf on the same curation and book, at the same scroll position | Cache Components |

### The ë and the 404

| ID | Criterion | Traces |
|----|-----------|--------|
| AC3-17 | On titles with a lowercase ë, the dots drop once on load. Screen readers and copy-paste get the title exactly once. Titles without ë are unchanged | D26 |
| AC3-18 | The 404's letters are buttons with names that say what they do; they work with Enter and Space and have 44px targets | D27 |
| AC3-19 | The 404 search finds books with or without ë/ç ("endrrave" → *Pallati i ëndrrave*), announces the number of results, links to book pages, and sends nothing anywhere | D28 |

### Look inside (D35)

| ID | Criterion | Traces |
|----|-----------|--------|
| AC3-29 | Choosing a spine (click, tap, Enter or Space) opens that book on the shelf at its first spread; the neighbours part to clear it; the address does not change; "Close the book" and Escape close it and return focus to its spine | D35 |
| AC3-30 | Pages turn by drag, click, the arrow keys on the book and the page controls; the spread is announced; every new control is 44px; the placeholder note is visible | D35, S2 AC2-32 |
| AC3-31 | The open book's code is not loaded with the homepage; the homepage's own JS stays within this spec's budget | D35 |
| AC3-32 | Page turns hold 60 fps at 390px with a 4× CPU slowdown; reduced motion opens and turns instantly with no running animations | D35, S2 AC2-22 |

### Quality

| ID | Criterion | Traces |
|----|-----------|--------|
| AC3-20 | One `<h1>` per page, no skipped levels, landmarks and skip link as on the homepage. After a navigation, the new page is announced (Next.js route announcer) | S2 AC2-31 |
| AC3-21 | Keyboard and focus as in S2 AC2-32 on every new control; AA contrast at rest | S2 AC2-32/33 |
| AC3-22 | No horizontal overflow at 360, 390, 768, 1024 and 1440px on a book page and the 404 | S2 AC2-27 |
| AC3-23 | Semantic tokens only; no raw colours in components | S2 AC2-26 |
| AC3-24 | Performance within the budget above | S2 AC2-35/36 |
| AC3-25 | Client Components are exactly E-01 to E-08 (E-07 by D31, E-08 by D35). No new dependencies, backend, API, database, authentication, commerce, CMS or internationalization library | RB-4, S2 AC2-37/38 |
| AC3-26 | `lint`, `typecheck` and `build` pass; no console errors or warnings under `next start` or `next dev` | S2 AC2-39/40 |
| AC3-27 | Design system v0.3 documents the book page, the transition, the ë drop and the 404; the requirements document has the RB amendments applied | S2 AC2-41 |
| AC3-28 | The homepage still meets every Spec 002 criterion after the changes | Spec 002 |

## Verification strategy

As in Spec 002: automated checks in headless Chrome over the DevTools protocol (no new dependencies), plus manual checks.

- **Automated:** the build's route list; the link table across all pages; overflow at five widths; heading and landmark audit; reduced motion; morph frames captured mid-transition from each entry point; the duplicate-name warning check; the shelf state after returning; vitals under budget conditions; console logs.
- **Manual (with O-4):** Safari, Firefox, a real iPhone and Android phone, VoiceOver and NVDA on a book page, the transition and the 404.

## Verification record (2026-12-19, M004)

Production build (`next build` + `next start`) on Node.js **22.6.0** (not the declared 24.x, see O-5), checked in headless Chrome over the DevTools protocol, plus the dev server for console output. Budget conditions as in Spec 002. Scripts and screenshots are in the session scratchpad and are not committed.

| Criteria | Result | Evidence |
|----------|--------|----------|
| AC3-01 | Pass | The build prerenders all 17 `/books/[slug]` pages as static. An unknown slug shows the 404 page, titled "Page not found · Marigo" |
| AC3-02 | Pass | Parts in order on *Pallati i ëndrrave*, *Kronikë në gur*, *Il paese dove non si muore mai* (`it`) and *Free* (`en`); titles carry their `lang`; the page is `lang="en"` |
| AC3-03 | Pass | No prices, purchase words or contact-like text on book pages; the sample notice is present |
| AC3-04 | Pass (inspection) | No book has a `description`, so the section renders nowhere; the code path with data is not exercised yet |
| AC3-05 | Pass | *Kronikë në gur*: three more by Kadare, then Agolli (shared curations); each links to its page |
| AC3-06 | Pass | `/?shelf=fiction#shelf` opens the Fiction tab (production and dev). Without JavaScript the link only scrolls (plain `href`, by inspection) |
| AC3-07, AC3-08, AC3-09 | Pass | Every link on `/`, three book pages and the 404, at five widths, collected and fetched: all return 200; none leads to a 404. Spines still only select |
| AC3-10 | Pass, with the documented exception | `/nowhere`: **404** with `noindex`. `/books/nope`: **200** with `noindex` and the 404 page, because the book page streams its shell first (Next.js behaviour with Cache Components) |
| AC3-11 | Pass | One `Book3D` everywhere |
| AC3-12 | Pass (amended, D33) | Featured, shelf ("Open the book →") and related books: the book flies into its page; mid-flight frames captured; every transition names exactly one book. **404 search results do not animate**: leaving a not-found page is a full page load in Next.js |
| AC3-13 | Pass | No warnings in dev across an eight-step flow (open, back, reopen the same book from featured and from the shelf, related, back, open). Two clashes found during the build were fixed (see changelog) |
| AC3-14 | Pass | `history.back()` returns without a transition and without errors |
| AC3-15 | Pass, one unexplained reading | Reduced motion: `getAnimations()` is empty on `/`, a book page and the 404 after settling and after a full scroll, and during and after a navigation (four runs). One earlier run reported two running animations mid-navigation; it did not recur and could not be identified |
| AC3-16 | Pass | After the Back link and after browser Back, the shelf shows the same curation and book, scrolled to the shelf |
| AC3-17 | Pass | *Kronikë në gur*: `textContent` and `innerText` read the title once; the dots drop; titles without ë are unchanged. Copy-paste checked by inspection only (the dots are generated content) |
| AC3-18 | Pass | Buttons named "Put the dots back on the ë" / "Make the dots of ë jump"; Enter works; targets 171×624px |
| AC3-19 | Pass | "endrrave" → *Pallati i ëndrrave*, announced "1 book found"; results link to book pages; the code makes no network requests (inspection) |
| AC3-20 | Pass | One `<h1>`, no skipped levels, landmarks, skip link first on every new page. The route announcer read "Vargjet e lira — Migjeni · Marigo" after a navigation |
| AC3-21 | Pass (automated) | No text below AA. Small targets are only the shelf spines (D18); the 404 suggestions were raised to 44px. Visible focus on the new links relies on the site-wide style and was not inspected visually, except the 404 letters (outline fixed to hug the glyph) |
| AC3-22 | Pass | No horizontal overflow at 360, 390, 768, 1024 and 1440px on `/`, three book pages and the 404 |
| AC3-23 | Pass | No raw colours in the new components; two raw delays in the 404 styles replaced with tokens |
| AC3-24 | Pass | 390px, budget conditions: LCP 1.31–1.34s (book pages), 1.64s (`/`), 0.50s (404); CLS 0 on all, including shelf selection; INP 72ms on shelf taps. JS (gzip, the page's own scripts): `/` 152.6 KB, +2.7 KB over the M003 build measured the same way (transferred: 155.0 vs 152.3 KB); book page 146.3 KB; 404 139.9 KB. The homepage also prefetches the book page's code (6.6 KB) after load, for instant navigation |
| AC3-25 | Pass (amended, D31) | Client code: E-01 to E-08: E-07 is the morph module (`BookLink`), E-08 Look inside (D35). Next.js loads the root 404's client code (E-05, E-06; about 1.8 KB) on every page |
| AC3-26 | Pass | `lint`, `typecheck` and `build` pass on Node 22.6.0; no console errors or warnings under `next start` or `next dev` on `/`, two book pages, an unknown slug, the 404 and two lab pages |
| AC3-27 | Pass | Design system v0.3; requirements amended (RB-1 to RB-4 applied, E-05 to E-07 recorded) |
| AC3-28 | Pass (re-run subset) | On `/`: overflow at five widths, headings and landmarks, contrast, language tags, targets, reduced motion, LCP, CLS, INP and JS re-run after the changes. Hero, index, story and letter criteria were not re-run: their code is unchanged |
| AC3-29 | Pass | Clicking the fourth spine opens *Lahuta e Malcís* at "2/6 Inside cover and half title" with its neighbours parted (screenshots at 1440 and 390px); the address stays `/`; Escape closes it and focus returns to the spine. "Open the book →" from an open book closes it, then the book flies to its page (one name, no errors) |
| AC3-30 | Pass | "Next pages" and the arrow keys on the focused book turn spreads; all new controls are 44px; the note shows while a book is open |
| AC3-31 | Pass | The homepage loads no open-book code (162.6 KB transferred, the same chunks as before, plus the book-page prefetch); the first open loads one ≈2.8 KB chunk |
| AC3-32 | Partial | 390px, 4× CPU, three page turns: **58 fps, 6 frames over 33 ms** (one long frame of 60–65 ms as a turn starts). The first version re-rendered the whole shelf on each turn (56–57 fps, 11–14 slow frames); the page now lives in a small store so only the book and its controls re-render. At normal CPU speed: 60 fps, 1 slow frame; at 1440px with 4× CPU: 59 fps, 3 slow frames. Reduced motion: no running animations |

**Not verified (open item O-4):** Safari and Firefox (view transitions and `content: … / ""` alternative text), real phones, VoiceOver and NVDA on a book page, the transition and the 404.

## Amendments from M004 (accepted)

Found while building and verifying, already reflected in the code. The owner accepted all three on 2026-12-19 ("Accept D31–D33").

| ID | Finding | Amendment | Outcome |
|----|---------|-----------|---------|
| D31 | Naming only the clicked book needs client code where books are server-rendered (featured, related books). The spec's list of client components did not include it | Add **E-07**: the morph module (`BookLink`, `MorphBook`, `MorphTarget`) | **Accepted** |
| D32 | The book cannot fly back to the shelf. Next.js keeps a visited page alive but hidden, and React allows only one element per transition name, hidden ones included; a book named on both pages for the way back breaks that rule | The Back link slides the page; the book only flies forward. Amends [The transition](#the-transition-level-3) ("the book flies back … if the shelf still shows it") | **Accepted** |
| D33 | Links from the 404 page do a full page load (how Next.js leaves a not-found page), so search results cannot morph. Next.js also loads the 404's client code on every page | 404 results are text only, without small 3D books, which keeps that shared code small (it fell from about 10 KB to 1.8 KB). Amends AC3-12 (no morph from 404 results) | **Accepted** |

## Implementation plan (milestone M004)

Each step ends with lint, typecheck, build and its criteria checked.

1. **Routes and data:** `/books/[slug]` with static params and metadata, `notFound()` for unknown slugs; optional `description` fields; header and footer links become `/#…`.
2. **The book page:** layout, facts, curations, notice, related books; the ë drop.
3. **Ways in:** shelf "Open the book →" and list links, featured links, `?shelf=` curation links.
4. **The transition:** shared names on the clicked element, directional slides, reduced motion; check state on return.
5. **The 404:** `not-found.tsx` with the lost letters and the search.
6. **Verification:** record, design system v0.3, requirements amendments applied.

## Differences from the lab

| Lab (`/lab/books/[slug]`) | This spec | Why |
|---------------------------|-----------|-----|
| A "Purchase panel — placeholder" box | Removed | No commerce, not even a placeholder (D24) |
| "About the book" with grey placeholder lines | Only with a real, sourced description | No invented or placeholder content (D24) |
| Morph name set on every instance | Set only on the clicked element | Duplicate names break the morph |
| Back link to `/lab/shelf` | `/#shelf`, returning to the preserved shelf | |
| No 404 | `not-found.tsx` from `/lab/lost` | Routes make wrong addresses possible |

## Explicitly excluded

- Commerce of any kind, including a purchase placeholder, prices or availability
- Author pages (exploration E2) and links from author names
- "Look inside" on book pages (D25). On the homepage shelf it is added by D35
- Search anywhere except the 404 page; no search control in the header
- Invented or placeholder descriptions, quotations, reviews, ratings, years, editions
- Structured data (JSON-LD) and Open Graph images
- Share buttons, wish lists, accounts, analytics
- Category or journal routes
- New dependencies, backend, API, database, CMS, internationalization library

## Requirement amendments (approved, D22)

The requirements document is homepage-only today. These amendments make book pages part of the prototype's scope.

| ID | Requirement | Change |
|----|-------------|--------|
| RB-1 | R-HP-17 (no routes) | Allow exactly two kinds of route: `/books/[slug]` for catalogue books, and the 404 page. Everything else in R-HP-17 stays |
| RB-2 | R-HP-09 (links lead to homepage sections) | Links may also lead to book pages. Section links are written `/#…` so they work from every page |
| RB-3 | E-03 `Shelf` | The shelf may link to book pages and read `?shelf=` on load (client side) |
| RB-4 | New R-BP-01 to R-BP-04 | **R-BP-01** every catalogue book has a static page with the content in this spec; **R-BP-02** book pages carry the honesty rules of R-HP-03 and R-HP-05; **R-BP-03** the shelf → page transition follows the motion system and reduced motion; **R-BP-04** unknown addresses get a 404 page in the site's design |

R-HP-10 (no search or cart controls) is unchanged: the 404 search (D28) is not a header control.

## Owner decisions (2026-12-19)

The owner approved all recommendations ("approve all").

| ID | Decision | Recommendation (approved) |
|----|----------|---------------------------|
| D22 | Approve amendments RB-1 to RB-4 | **Approve** |
| D23 | Book addresses: `/books/pallati-i-endrrave` (English path, ASCII slug from data) | **Approve.** An Albanian path (`/libra/…`) belongs with the open interface-language question |
| D24 | Book page content: data only; "About the book" only with real, sourced text; no purchase placeholder (unlike the lab); proposed copy as marked | **Approve.** The page is thin until descriptions exist, and honest |
| D25 | "Look inside" (E1, the open book) on book pages | **Defer.** We have no real excerpts, so it would show a title page and grey lines; and it would be a second Level 3 on a page whose Level 3 is the transition. *Still deferred on book pages; on the shelf, D35 adds it* |
| D26 | The ë dots drop in the title | **Include.** Cheap, CSS only, and it appears only where the letter is |
| D27 | The 404 page with the lost letters (E3) | **Include.** Routes make wrong addresses possible, and the default page is off-brand |
| D28 | The accent-free search on the 404 page | **Include.** Small client code (measured in M004 against the 404 budget); its results now have somewhere to go. Site-wide search stays for a later spec |
| D29 | Curation links on a book page open the homepage shelf on that curation (`/?shelf=…#shelf`) | **Approve** |
| D30 | The lab after M004 | **Keep it** (not linked, `noindex`); remove `/lab/books` once the real pages exist, since it would duplicate them |

## Open items

| ID | Item | Why it matters now |
|----|------|--------------------|
| O-1 | Verify the 17 titles and their origin tags (Spec 002). **Closed 2026-12-20** ([record](../product/catalog-verification.md)) | Book pages show "Literary context" as a fact on its own page. Must be done before book pages are shown beyond the review group |
| O-3 | Commissioned covers (Spec 002) | The book is the page's main image |
| O-6 | Book descriptions, with their source, from the owner or publishers | Until then "About the book" is absent |
| O-4, O-5 | Manual cross-browser and assistive-technology checks; Node 24 (Spec 002) | Extend to the new pages |

## Changelog

- 2026-12-19: Drafted from Spec 002 D13, ADR 003, the lab's book page, and explorations E1, E3 and E4. Awaiting D22–D30.
- 2026-12-19: **Approved** by the owner: D22–D30 accepted as recommended. Correction made at approval, before any code: the draft said unknown slugs would use `dynamicParams = false`, which Next.js 16 does not offer with Cache Components; unknown slugs call `notFound()` instead, and AC3-10 now records the HTTP status Next.js actually returns.
- 2026-12-19: M004 built (steps 1–6). Book pages, the ways in, the transition, the 404, docs. Beyond the draft:
  - the slug is read inside Suspense, as this Next.js version requires for instant navigation; all pages are still prerendered;
  - the ë dots are a CSS pseudo-element with empty alternative text: the first version, a second hidden letter, put "Kronikëë" into the page text;
  - two transition-name clashes fixed: a page kept alive by Cache Components drops its book's name while hidden, and a book gains or loses its name by remounting (React releases names only on unmount);
  - the 404 search sends only the fields it needs from the server and shows text results: its first version duplicated the catalogue and the 3D book code into every page (about 10 KB);
  - IDs on book pages carry the slug, because hidden kept-alive pages share the document;
  - `/lab/books` removed (D30); lab links open the real pages.
  Verification recorded. D31–D33 proposed.
- 2026-12-19: **D34** (owner): Look inside on the homepage shelf, in a full-screen dialog over the shelf, keeping "Open the book →" beside it. Built from exploration E1: the open book moved into `src/components/openbook` (lab-only parts removed, colours and durations mapped to tokens) and loads lazily. AC3-29 to AC3-32 added and verified. Book pages still have no Look inside (D25).
- 2026-12-19: **D35** (owner) replaces D34: choosing a book on the shelf opens it there, with its neighbours moved further aside; page controls under the shelf; no dialog (`LookInside` removed). AC3-29 to AC3-32 rewritten and verified; AC3-32 is a partial pass (58 fps at 4× CPU on a phone-sized screen).
- 2026-12-19: D31–D33 **accepted** by the owner: E-07 added to the client components, the book flies forward only (the transition section amended), and 404 links load without a morph (AC3-12 amended). AC3-12 and AC3-25 now pass as amended.
- 2026-12-20: Spec 006 (M007) moves book pages to `/{lang}/books/[slug]` and the 404 to `src/app/[lang]/not-found.tsx`; unknown addresses now return 200 with `noindex` (Spec 006, D56 proposed).
- 2026-12-20: Spec 006 D56 **accepted** by the owner: unknown addresses show the 404 in the address's language with status 200 and `noindex` until hosting adds a 404 rule.
- 2026-12-20: O-1 checked. "Original language" now comes from `writtenIn` when the title is a translation's (Kapllani: Greek); new form "Long poem" for *Bagëti e bujqësi*.
- 2026-12-20: D61 (O-1 record) accepted: a translated book's page credits its translator after Original language.
