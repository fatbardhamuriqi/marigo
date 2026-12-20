# Immersive direction: exploration and prototypes

- **Status:** **Direction approved** (owner, 2026-12-18; decisions X1–X6 below). The prototypes stay non-binding. Spec 002 is now approved; the live homepage (Spec 001) and Design System v0.1 stay as they are until M003 implements it.
- **Date:** 2026-12-18
- **Scope:** Phases 1–3 of the "Immersive Bookstore Experience" brief: audit, research, three concepts, a recommendation and working prototypes. Phase 4 (spec and ADR) starts only after the owner chooses a direction.
- **Research:** [references.md](references.md) covers 20 sites plus browser-support and bundle-size facts, with sources.

## Experience it

```bash
npm run build && npx next start -p 3100   # morphs need production (prefetching is production-only)
```

| Route | What it proves |
| ----- | -------------- |
| `/lab` | Overview: three concepts, recommendation, decision labels |
| `/lab/journey` | **Recommended direction** composed as a full homepage, with immersive navigation |
| `/lab/book` | Physical book: poses, stack, turntable, 17-book catalogue, image-only cover |
| `/lab/shelf` | The Marigo Shelf: spines, pull-out, curations, keyboard, drag and swipe |
| `/lab/hero` | Hero B "Typeset" (recommended) vs hero A "Reading table" |
| `/lab/discover` | Typographic category index: pointer-following fan on desktop, scroll focus on touch |
| `/lab/editorial` | Ink-reveal story, journal mask reveals, letter newsletter, oversized footer |
| ~~`/lab/books/[slug]`~~ | Removed in M004 (Spec 003, D30): the real book pages (`/books/[slug]`) replaced it; lab links now open them |

The lab is isolated in `src/app/lab/`, `src/lab/` and `public/lab/`. It is marked `noindex` and nothing links to it from the site. Deleting those three folders removes it completely.

## 1. Audit (Confirmed)

- **Stack:** Next.js 16.5 (App Router, Cache Components, Partial Prefetching), React 19.3, Tailwind 4 tokens, one Client Component (`MobileNav`, E-01).
- **Reusable as-is:**
  - colour and type tokens and the fonts;
  - the owner copy in `src/content/home.ts`;
  - the Section/Container rhythm.
- **Constraints that shaped the work:**
  - no new dependencies without an ADR;
  - no commerce, data collection or invented biographies;
  - server-first rendering;
  - WCAG 2.2 AA.
- **Discovered:** React 19.3 ships `<ViewTransition>` and Next 16 `<Link transitionTypes>`, so shared-element page transitions need **no library**. Scroll-driven CSS animations are Baseline across Chrome 115, Safari 26 and Firefox 159 (see references, Part 3).

## 2. What the references teach (adapted, not copied)

| Reference | Why it's memorable | Principle taken for Marigo |
| --------- | ------------------ | -------------------------- |
| Stripe Press | Books are objects you take off a shelf, with a plain-HTML twin for accessibility | Physical books everywhere, and **always a DOM and keyboard equivalent** |
| Sternberg Press | A 3D book is just a textured box; the colour comes from the cover | No modelled 3D files: **generate the book from cover, spine and proportions** |
| Aardvark | Handwriting, inertia and a scroll-revealed book give it personality | Personality comes from a few crafted moments, not effects everywhere |
| Assouline | Merchandising through curated edits, not motion | Curations as the primary browsing unit (shelf tabs) |
| UNESCO museum | A 3D overview resolves into an editorial 2D page | Shelf → book page as **one continuous object** (shared-element morph) |
| Whole Earth Index, European Review of Books | Rigorous typographic indexes | The category and author **index as typography** |
| Joyce Tower | A literary museum told through artefacts, with native View Transitions | Use the platform's transitions; progressive enhancement |

## 3. Concepts and recommendation

- **A, The Living Bookstore:** warm still lifes and objects to pick up.
  - Strength: instantly tactile.
  - Weakness: needs real photography to reach its ceiling.
- **B, The Literary Gallery:** oversized serif and asymmetric editorial layouts.
  - Strength: the most ownable, and it survives placeholder imagery.
  - Weakness: sensitive to the final typeface.
- **C, The Digital Literary World:** shelves, pull-outs and continuous transitions.
  - Strength: the most memorable and shareable.
  - Weakness: tiring if everything is Level 3.

**Recommendation (Proposal): B as the frame, A as the material, C as the one big moment.**
- Typography leads, books are physical everywhere, and the shelf is the only Level 3 experience on the homepage.
- Homepage rhythm: loud hero → warm featured → signature shelf → expressive index (ink band) → quiet authors and story → editorial journal → intimate letter → closing footer.

## 4. Technical evaluation

| Option | Size (min+gz) | Verdict |
| ------ | ------------- | ------- |
| CSS 3D transforms | 0 | **Use.** Convincing books from data, composited, works everywhere |
| CSS scroll-driven animations | 0 | **Use** for reveals and parallax. Static fallback via `@supports` |
| React `<ViewTransition>` + `transitionTypes` | 0 (in React 19.3 / Next 16) | **Use** for the shelf → page morph and directional slides |
| Motion (`motion/react`) | ~5 KB (`m` + LazyMotion) to ~33 KB | **Not needed now.** Revisit only for spring physics or gesture inertia on the shelf |
| GSAP + ScrollTrigger | ~46 KB | **Not needed.** Native scroll timelines cover our cases. Free licence since 2025 |
| Lenis | ~6 KB | **Reject.** Smooth-scroll hijacking conflicts with the "no scroll hijacking" requirement |
| three + React Three Fiber (+ drei) | ~186 KB + ~58 KB + assets | **Reject for now.** CSS 3D already meets the bar; revisit only for page-turning or reading spreads |

**Result:** the whole prototype adds **0 dependencies**. Measured client JS on `/lab/journey` is 151 KB transferred against 145 KB for the approved homepage, so +6 KB for every interactive island.

## 5. Motion System v0.1 (Proposal)

**Principles:**
- Motion explains: something is arriving, being chosen or being continued.
- Objects obey physics: books lift, cast shadows, settle.
- Choreographed, not constant: nothing loops, and nothing animates offscreen.
- Content is never gated: text is in the HTML and readable with motion off.

| Token | Value | Use |
| ----- | ----- | --- |
| `--dur-1` | 180 ms | Level 1: hover, focus, buttons, links |
| `--dur-2` | 700 ms | Level 2: reveals, masks, section entrances |
| `--dur-3` | 900 ms | Level 3: book pull-out, page morph (~640 ms) |
| `--stagger-1` / `--stagger-2` | 40 / 90 ms | Lists (spines, fans) / editorial lines |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | Arrivals |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | State-to-state moves |
| `--ease-book` | `cubic-bezier(.2,.9,.25,1.06)` | Physical objects: a slight settle |

**Levels:**
- **Level 1, microinteraction:** pointer tilt and lift, underline draws, arrow nudges.
- **Level 2, editorial:** line rises, ink-reveal reading, image masks, letter rising from its envelope, footer mark.
- **Level 3, signature:** the shelf, and the shelf → page morph. **Only one Level 3 experience per page.**

**Reduced motion:**
- All positional animation is off, and view transitions become instant.
- Tilt and parallax are disabled; content renders at its final state.
- Verified: zero running animations on `/lab/journey` with `prefers-reduced-motion: reduce`.

## 6. Component architecture (Proposal)

| Component | Kind | Contract |
| --------- | ---- | -------- |
| `Book3D` | Server-safe, no hooks | `book` + `width` (any CSS length). Pose through CSS variables (`--x --y --z --rx --ry --rz`, `--lift`). Resets inherited typography |
| `Tilt` | Client island | Writes `--tilt-*`, `--tx/--ty` and `--lift` on pointer move or focus. Never sets React state per frame |
| `Shelf` | Client island | Any list of curations. Native horizontal scroll plus mouse drag; roving focus; `aria-pressed` and a live region |
| `Discover` | Client island | Any `{id,label,slugs}` list (categories **and** the author index use it). Pointer fan on hover devices, scroll focus on touch |
| Hero, Featured, Story, Journal, Letter, Footer | Server | CSS-only motion. Journal layout is chosen per entry (`feature`, `standard`, `note`) |
| `LabNav` | Client island | Hides on scroll down, frosted after the hero; native `<dialog>` full-screen menu |

**Catalogue data the design needs:**
- **Required:** title, title language, author.
- **Optional:** cover image and spine image.
- **Wanted:** trim size, page count, two cover colours (paper and ink).

Cover colours could be extracted at ingest instead of supplied. Missing data degrades gracefully: without a spine image, the cover edge is stretched into a spine with text from data; without dimensions, stable generated proportions are used.

## 7. Accessibility and performance: measured

Production build (`next start`), headless Chrome, 2026-12-18, **Node 22.6.0** (the Node 24 runtime is still unverified, see Spec 001).

| Check | Result |
| ----- | ------ |
| `/lab/journey` at 390px, CPU 4×, ~1.6 Mbps / 150 ms | LCP 1.60 s · CLS 0 · INP 32 ms (shelf tap) |
| `/lab/journey` at 1440px, CPU 4× | LCP 1.51 s · CLS 0 · INP 24 ms |
| `/lab/shelf` at 390px, CPU 4× | LCP 1.16 s · CLS 0 · INP 32 ms |
| Approved `/` at 390px, CPU 4× (baseline) | LCP 0.76 s · CLS 0.0001 |
| Horizontal overflow | None on 9 pages × 5 widths (360–1440) |
| Shelf keyboard | Tabs (←/→), spines (←/→/Home/End), Enter selects, live announcement, visible focus |
| Mobile menu | Modal `<dialog>`; Escape closes it; focus returns to the Menu button |
| Shelf → book page morph | Observed frame by frame in production |
| Console | No errors in production |

- **Fixed during testing:** an early mobile index animated row height on scroll, which gave CLS 0.086. It now animates transform and opacity in reserved space.
- **Not yet verified:**
  - Safari and Firefox rendering;
  - real touch devices and low-end Android;
  - screen-reader passes (VoiceOver, NVDA);
  - Lighthouse field data.

## 8. Phased plan (after approval)

1. **Spec 002** (homepage v2) and **ADR 003** (motion and 3D: native only, no libraries). The owner approves both.
2. Promote the `Book3D`, `Tilt` and motion tokens into `src/components` and `globals.css`; update the design system to v0.2.
3. Rebuild the homepage section by section behind the approved spec, verifying each section before integration: hero → featured → shelf → index → story → journal → letter → footer → navigation.
4. Book page and the shelf → page transition once a catalogue data source exists (ADR 001 open question).
5. Cross-browser, device and screen-reader verification; Node 24 verification.

## 9. Draft acceptance criteria (for Spec 002)

- **Core Web Vitals:** LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms at 390px with a 4× CPU throttle on the production build.
- **No dependencies:** no new runtime dependency without an accepted ADR.
- **Client islands:** client JS for the homepage stays within +15 KB of the v1 baseline, and only `Shelf`, `Tilt`, `Discover` and the navigation are Client Components.
- **Content and access:**
  - all text content is present in the server HTML;
  - the page is fully usable with JS disabled, except the shelf's pull-out and the pointer effects;
  - every interactive element works by keyboard with visible focus.
- **Motion rules:**
  - with reduced motion: no positional animation and no running animations;
  - no scroll hijacking: wheel and touch scroll stay native;
  - no layout-affecting animation.
- **Shelf data:** the shelf renders any number of books from data; each curation is a tab; selection is announced.
- **Placeholders:** generated covers and placeholders are labelled until licensed artwork exists.

## 10. Owner decisions

The owner accepted every recommendation on 2026-12-18.

| # | Decision | Outcome |
| - | -------- | ------- |
| X1 | Direction | **Approved: hybrid, B-led.** Typography is the frame, physical books everywhere, the shelf is the single Level 3 experience |
| X2 | Motion System v0.1 | **Approved** as the motion basis. It enters the design system (v0.2) through Spec 002, not before |
| X3 | Ink band (foreground background) for the typographic index | **Approved**, at most one per page |
| X4 | Search and Bag in the navigation | **Kept out** of v2 until commerce exists. R-HP-10 stands. *Reversed for Search by Spec 004, D36 (2026-12-19); Bag stays out* |
| X5 | Real cover art and photography | **Approved, owner action:** to be commissioned or licensed. Generated covers remain labelled placeholders until then |
| X6 | `scroll-behavior` warning from the root layout | **Fixed:** `data-scroll-behavior="smooth"` added to `<html>` in `src/app/layout.tsx`, as the Next.js docs specify |

**Next step:** [Spec 002](../../specs/002-homepage-v2.md) and [ADR 003](../../architecture/decisions/003-motion-and-3d.md) drafted and approved 2026-12-18 (D9–D15), and built in milestone M003 (completed 2026-12-19). The lab stays as the reference (D21).

## 11. Exploration backlog (owner-requested, 2026-12-18)

The owner asked to keep exploring in the lab in parallel with Spec 002. These are lab-only prototypes with no commitment to ship.

| # | Exploration | Question it answers | Likely technique |
|---|-------------|---------------------|------------------|
| E1 | **Open the book:** a book that opens to a two-page spread, with pages you can turn. **Prototyped** (see below) | Can "look inside" feel physical without WebGL, and where does CSS 3D stop? (ADR 003 revisit trigger) | CSS 3D page leaves; compare a WebGL spike only if CSS falls short |
| E2 | **An author as a horizontal long-read:** one writer's works and context told sideways | Does horizontal storytelling work for authors without hijacking scroll? | Sticky container plus native horizontal scroll, or a scroll-driven translate |
| E3 | **The ë and ç moment:** a typographic piece about Albanian letters. **Prototyped** (see below) | Can the language itself become a signature visual? | Variable-font axes if the final typeface has them; SVG or CSS letterforms |
| E4 | **Print grain and halftone:** a printed-paper treatment for imagery. **Prototyped** (see below) | Does a print texture add warmth to generated or stock imagery without hurting performance? | SVG filters or CSS blend; measure the paint cost |

Content rules still apply: no invented biographies, quotations or cultural claims. E2 uses only verifiable facts supplied or approved by the owner.

### E4 result: Printed matter (`/lab/print`, 2026-12-19)

**Status:** prototyped. **Owner decision (2026-12-19): keep it in the lab as a reference; nothing ships now.** Revisit grain only if the generated covers feel too flat; halftone only once licensed photography exists.

- **What it does:** one switch sets the treatment for every image on the page (Plain, Grain, Halftone); another sets a paper texture for the page (none, printed into the background, or a fixed overlay). Subjects:
  - a tonal still life drawn for the lab (`public/lab/still-life.svg`), standing in for photography, which the site does not have;
  - a tone scale from black to white;
  - a generated cover image and three homepage books;
  - a large, coarse halftone in the house colour.
- **Technique** (all CSS, no dependency, nothing animated except a cross-fade when switching):
  - *grain:* a 180px tile of greyscale `feTurbulence` noise as a data-URI background, rasterised once and repeated, blended with `overlay` at 55% so mid-tones stay put;
  - *halftone:* a second copy of the subject, greyscale and blurred (`contrast(0.9) brightness(0.53)`), plus a 45° grid of radial dots added with `plus-lighter`, thresholded by `contrast(18)`. Two blend layers colour it: `multiply` with the paper colour, `lighten` with the ink. The tone curve was calibrated by eye on the tone scale;
  - *paper:* either noise as dark specks on transparency in the section background (no blend mode), or a fixed full-screen layer blended with `multiply`;
  - forced colours (Windows high contrast) show the plain image only.
- **Measured** (production build, Node 22.6.0, headless Chrome, CPU slowed 4×; desktop 1440×900 and phone 390×844 at 2×):

  | Setting | Paint when switched on | Scrolling the whole page |
  |---------|------------------------|--------------------------|
  | Plain | 0 ms | 60 fps |
  | Grain | ≈ 10–12 ms | 60 fps |
  | Halftone | ≈ 39–43 ms (next frame after 32–33 ms) | 60 fps |
  | Paper in the background | ≈ 5–7 ms | 60 fps |
  | Paper as a fixed overlay | ≈ 3–4 ms | 60 fps on desktop; 2 frames over 33 ms on the phone |

  Page load on the slow phone profile (4× CPU, slow network): LCP 1.35 s (text), CLS 0.
- **Bug found on the way:** the turned dot screen did not reach the corners of wide frames, which then printed solid black. The screen is now a square three times the frame's width.
- **Limits:**
  - halftone destroys cover colour and small type, so never on product covers or anything a reader must read;
  - each halftone image is in the DOM twice (the copy is `aria-hidden`), and its first paint costs ≈ 40 ms on a slowed CPU: fine for one image a page, not for a grid;
  - tone is approximate (CSS filter arithmetic); exact tones would need an SVG filter or rendering at build time, which needs an image library (a new dependency, not done);
  - not measured: GPU cost on low-end phones (filters run on the GPU, which a slowed CPU does not slow); Safari and Firefox not tested, and the screen relies on `plus-lighter`;
  - the fixed overlay also lays texture over text; if paper texture is adopted, text contrast must be re-checked.
- **Where it could go:**
  1. Grain, lightly, on generated covers and art: the most useful and the cheapest;
  2. Halftone as an editorial device, one per page: a journal opener, an author page with licensed photography, the About image;
  3. Paper texture printed into a section background (the ink band, the letter), not as a fixed overlay.

### E3 result: Two dots and a tail (`/lab/letters`, 2026-12-19)

**Status:** prototyped. Lab only, no commitment to ship.

- **What it does:** giant ë and ç whose dots and cedilla move apart from their letters. The dots lean toward the pointer and jump on a tap; the cedilla swings. Below them sit the alphabet as 36 tiles (ë and ç in accent), the sample titles with every ë and ç highlighted (counts derived from the catalogue: 6 of 17 titles; ë 12 times; no ç yet), and a type tester with ë, Ë, ç and Ç insert buttons (nothing typed leaves the page).
- **Technique:** each letter is the real glyph drawn twice with `clip-path`. One copy keeps the body; the other keeps only the diacritic, above 0.38em for ë and below 0.835em for ç at `line-height: 1`. These values were measured for Cormorant Garamond with a calibration page. The diacritic copy moves with transforms (pointer through CSS variables, taps through keyframes); the clip itself is never animated.
- **Limits:**
  - the split values are font-specific and must be re-measured for the final typeface;
  - capitals need their own split values (not done);
  - the alphabet list is general knowledge but should be checked by the owner before production use.
- **Added the same day, the nine digraphs** (dh, gj, ll, nj, rr, sh, th, xh, zh: one letter written with two characters):
  - *Nine letters written with two:* a tile per digraph with an everyday word and gloss (to be checked by the owner). As a tile scrolls into view, the two halves close up and a tie draws under them (CSS scroll-driven, transform and opacity only; joined and still without support or with reduced motion);
  - *Browse by letter:* the Albanian titles filed under all 36 letters, sorted with `Intl.Collator("sq")`, so Gjenerali files under Gj and Shkëlqimi under Sh, not under G and S. Letters without titles stay in place, disabled;
  - the type tester counts letters the Albanian way ("Pallati i ëndrrave": 16 characters, 14 letters) and ties each digraph in the preview;
  - letters are found greedily (a matching pair is one letter). Right for almost every word; a pair meeting inside a compound would be miscounted. Albanian sorting relies on the browser's collation data; here it runs at build time, so only Node's is tested.
- **Where to use it, in order of value:**
  1. Search, when it exists: the ë/ç insert buttons, plus matching that treats e as ë and c as ç ("endrrave" still finds *Pallati i ëndrrave*);
  2. A browse-by-letter index on a future catalogue or authors page, filed the Albanian way. **Shipped 2026-12-20 in the search panel** ([Spec 005](../../specs/005-browse-by-letter.md)), titles and authors, sorted by our own alphabet table rather than `Intl.Collator("sq")`;
  3. Book pages (Spec 003): on a title with ë, the dots drop once as the page opens;
  4. A 404 or empty result, with the hero pair as its picture.

  Kept rare on purpose: a signature that appears everywhere stops being one.
- **404 prototype (`/lab/lost`, 2026-12-19):** the owner liked the search, browse-by-letter and the moving marks, and asked to see the 404 idea.
  - The ë's dots and the ç's tail fall off as the page opens and lie on the floor. A tap puts each back (a second tap makes it jump or swing). With reduced motion they simply lie there and return instantly.
  - Under it, a working search over the 17 sample titles, in the browser only: every word must appear in the title, author or form; accents are ignored, so "endrrave" finds *Pallati i ëndrrave* and "malcis" finds *Lahuta e Malcís*. It has the ë/ç insert buttons and three suggestions to try.
  - Links: "Browse the shelf" (`/#shelf`) and "Back to the homepage".
  - It is a normal lab page that looks like a 404; the real one would be `src/app/not-found.tsx`, a production change that needs the owner's approval (and a spec line, since Spec 002 does not cover it). Copy is proposed.
  - Fixed on the way: the ë/ç buttons inserted at the end even when the caret was elsewhere (a button click takes focus first in Chrome). The caret is now remembered as the user types and on blur.

### E1 result: Open the book (`/lab/open`, 2026-12-18)

**Status:** prototyped; **shipped on the homepage shelf as Look inside**: the chosen book opens on the shelf itself (Spec 003, D35, 2026-12-19). The lab version stays as the reference.

- **What it does:** a book lies on the table, its cover opens as a rigid board, and paper pages curl as they turn. Pages turn by dragging (a flick completes the turn; a short drag springs back), by clicking either side, or with the arrow keys and Home/End. Turn shadows, gutter shading and page-block edges follow the turn.
- **Pages:** half title, title page and catalogue details come from sample data. Body text is *greeked* (grey lines). No excerpt is invented or copied; a note on the page says excerpts would come from publishers, with permission.
- **Technique:**
  - each paper leaf is a chain of seven nested strips hinged on vertical edges; bending each joint a few degrees reads as a curl;
  - at rest a leaf swaps to one flat plane, so no seams show;
  - two registered custom properties (`--ob-p` per leaf, `--ob-open` for the book) drive every transform, with no React state per frame.
- **Measured** (production build, Node 22.6.0, headless Chrome with a 4× CPU throttle):

  | Check | Result |
  |-------|--------|
  | Page turn, desktop 1440px and mobile 390px | 60 fps, no frame over 33 ms |
  | Cover opening | 60 fps after a fix (it was 46 fps); one slow first frame |
  | CLS | 0 after a fix (it was 0.04) |
  | INP | ≤ 56 ms |
  | Client JS for the island | ≈ 5.6 KB gzip |
  | Reduced motion | turns are instant; no running animations |

  The two fixes:
  - `--ob-open` no longer inherits, so the cover animation stops restyling every page each frame;
  - the shadow now unfolds with `scaleX` instead of animating `left`, a layout property that ADR 003 forbids.
- **Where CSS 3D stops:**
  1. **Only a cylindrical curl.** A corner-led, diagonal curl needs a twisted surface. Rigid strips can't form one: the tried twist tore the strips apart, so it was removed.
  2. **Lighting is painted, not computed.** Shading is a gradient per strip.
  3. **Facets show at strong curl** on large screens. "Show how it works" reveals the strips.
  4. **Main-thread work.** Registered-property animations restyle on the main thread (not on the compositor), and each page's content is rendered eight times (seven strips plus the flat plane). That is fine for a handful of sample spreads, but not for a full reader.
  5. **Browser support (not verified here):** `@property` and CSS trigonometric functions need Safari 16.4+ and Firefox 128+. Without them, turns are instant.
- **Design finding (phones):** at 390px each page of the spread is about 175px wide, so page text is too small to read. A real "look inside" on phones should zoom to one page at a time.
- **Verdict:** CSS 3D is enough for a "look inside" with a few sample spreads, so ADR 003 holds. A reading experience with many pages, corner curls or real lighting would meet ADR 003's revisit trigger (WebGL).

## Known limitations

- **Duplicate morph names:** a book shown twice on one page (for example in featured and as the selected shelf book) gets a duplicate `view-transition-name`. The browser then skips the morph and navigates without animation. The fix is to name the element only on click.
- **Root chrome hidden in the lab:** `/lab/journey` hides the root header and footer with `body:has(.immersive)`, a lab-only device. Production would give the homepage its own layout.
- **Morph needs a prefetch:** the morph plays only when the destination was prefetched (production).

## Changelog

- 2026-12-18: Exploration, prototypes and measurements recorded. Status: Proposal.
- 2026-12-18: Owner approved X1–X6. X6 applied to the root layout. Shelf controls fixed at 360px: they no longer wrap, and the page no longer overflows.
- 2026-12-18: Spec 002 and ADR 003 drafted. Exploration backlog E1–E4 recorded at the owner's request.
- 2026-12-18: Spec 002 approved and ADR 003 accepted (D9–D15).
- 2026-12-18: E1 (open the book) prototyped at `/lab/open`, measured, and the findings recorded.
- 2026-12-19: M003 complete; the approved direction is live on the homepage. The lab is kept (D21).
- 2026-12-19: E3 (two dots and a tail) prototyped at `/lab/letters`; digraphs, browse by letter and Albanian letter counting added; uses ranked; 404 prototype with search at `/lab/lost`.
- 2026-12-19: E4 (printed matter) prototyped at `/lab/print`, with paint and scroll costs measured. Owner: keep in the lab, ship nothing now.
- 2026-12-19: E1 shipped as Look inside on the shelf (Spec 003, D34, then D35: opened in place on the shelf).
- 2026-12-20: E3 browse by letter shipped in the header search panel (Spec 005, M006): titles and authors.
