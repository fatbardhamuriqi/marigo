# Spec 004: Search in the header

- **Status:** **Approved; built in M005** (2026-12-19). Automated verification complete ([record](#verification-record-2026-12-19-m005)). D42 accepted by the owner (2026-12-20). Not yet Implemented: Safari, Firefox, real phones and screen readers (Spec 002, O-4) and Node.js 24 (O-5) are open.
- **Date:** 2026-12-19
- **Scope:** A search control in the site header on every page, opening a search over the sample catalogue. Author pages remain out of scope (owner, 2026-12-19: "leave the author pages for now"); so do commerce and any server-side search.
- **Implements:** the owner's interest in the 404 search (Spec 003, D28) as site search.
- **Depends on:** [Spec 002](002-homepage-v2.md) and [Spec 003](003-book-pages.md), whose rules still apply unless changed here; [design system v0.3](../design/design-system.md); [ADR 001](../architecture/decisions/001-tech-stack.md), [ADR 003](../architecture/decisions/003-motion-and-3d.md).
- **Requires:** amendments RC-1 and RC-2 below (approved), and reversing **X4** for Search only (D36, approved).
- **Reference implementation:** the 404 search (`src/components/notfound/CatalogSearch.tsx`) and `/lab/letters` ("Type it").

## Objective

Let a reader find a book from anywhere on the site, in a few keystrokes, with or without ë and ç on their keyboard. The search runs in the browser on the sample catalogue: nothing typed leaves the page, nothing is stored, nothing is logged. It must cost the pages almost nothing until it is opened.

## What changes

| Before | After |
|--------|-------|
| X4: Search and Bag kept out of the header until commerce exists | **Search** appears in the header (D36). **Bag stays out** |
| R-HP-10: no search, cart, account or language control | Search is allowed; cart, account and language selector are still not (RC-1) |
| Spec 002 AC2-03: no Search anywhere on the page | AC2-03 reads "no Bag", Search being allowed by RC-1 |
| The 404 has its own search | The 404 keeps its search, built on the same search core (D40) |

## The control

- **Desktop (≥ 900px):** a "Search" button at the right end of the header, with a small magnifier drawn in CSS (no icon library) and the text "Search". 44px tall.
- **Phones and tablets (< 900px):** a 44px "Search" button beside "Menu", icon with a visible label "Search" from 400px; below 400px icon only, with its accessible name.
- **Keyboard:** the button is in the tab order after the navigation. The `/` key opens search from anywhere on the page, unless focus is already in a text field (D38).

## The search panel

A full-screen modal `<dialog>` over the page, like the menu (native focus handling; Escape and "Close" close it; focus returns to the button that opened it).

1. **Field:** a large serif input labelled "Search the shelf" (*proposed*), with placeholder "A title, an author, a shelf" (*proposed*), `lang="sq"` hint for spelling, no autocomplete and no spellcheck. The ë, Ë, ç, Ç insert buttons beside it (from the 404), inserting at the caret.
2. **Before typing:** three suggestions to try (*proposed*: "endrrave", "Kadare", "poetry") and the line "You can leave the dots off: e finds ë, and c finds ç." Below them, browse by letter ([Spec 005](005-browse-by-letter.md), RD-1).
3. **Results, as you type** (no submit needed; Enter opens the first result):
   - **Books:** every word typed must appear in the title, author, form, literary context or curation names, ignoring accents and case. Each result shows a flat cover swatch in the book's colours, the title (with its `lang`), the author and the form. Choosing one opens its book page with the forward slide; the book does not fly (D42).
   - **Shelves:** curations whose name matches (e.g. "poetry", "Kosovo"), each opening the homepage shelf on that curation (`/?shelf=<id>#shelf`).
   - Up to 8 books shown, then "and *n* more"; at most 17 exist today.
4. **Keyboard in results:** ↓ and ↑ move through results from the field; Enter opens the highlighted one. Implemented as the ARIA combobox-with-listbox pattern only if it can be done fully (D39); otherwise the results are a plain list of links reached by Tab.
5. **Status:** the number of results is announced politely ("4 books, 1 shelf"). No results: "Nothing on our shelf matches “…” yet." (*proposed*).
6. **Privacy line:** "This searches our sample titles in your browser. Nothing you type leaves this page." (*existing, from the 404*).

The query is not kept in the address and not remembered between visits (D41).

## Data and code

- **Search core** (`src/components/search/`): `fold()` (lower case, accents removed), `match(query, entry)` and an index built from `catalog.ts` and `curations`. The 404 and the header use the same core (D40).
- **Loading:** the header renders only the button (server HTML plus a few hundred bytes in the existing `SiteNav` island). The panel, the index and the results load lazily: on hover or focus of the button, on `/`, or on first open. The catalogue data travels in that lazy chunk, not in every page's HTML.
- **No new dependencies**, no server, no analytics.

## Client Components

| Component | Status | Change |
|-----------|--------|--------|
| `SiteNav` (E-01) | Accepted, **amended** (RC-2) | Adds the Search button and the `/` shortcut; lazily loads the panel |
| `SearchPanel` (E-09, new) | Accepted (D36) | The dialog, field, insert buttons and results |
| `CatalogSearch` (E-06) | Accepted | Rebuilt on the shared search core; behaviour unchanged |

## Motion

- Panel: the menu's fade-in (`menu-in`); results appear without animation (they change on every keystroke).
- Choosing a book: the Spec 003 forward page slide; no book morph from a result (D42).
- Reduced motion: instant.

## Performance budget

Same conditions as Spec 002.

| Metric | Budget |
|--------|--------|
| Every page's own JS | at most +1 KB over the M004 build (the button only) |
| The lazy search chunk | at most 6 KB transferred (gzip) |
| INP: a keystroke with results | ≤ 100ms at 4× CPU |
| CLS | 0 (the panel is a top-layer dialog) |

## Acceptance criteria

| ID | Criterion | Traces |
|----|-----------|--------|
| AC4-01 | Every page shows a Search button in the header at all widths (with its name, 44px); Bag is still absent | D36, RC-1 |
| AC4-02 | The button and `/` (outside text fields) open the search panel; Escape and Close close it and return focus | D38 |
| AC4-03 | "endrrave" finds *Pallati i ëndrrave*; "malcis" finds *Lahuta e Malcís*; "kadare novel" finds the four Kadare novels; "poetry" finds the poetry books and the Poetry shelf | D37 |
| AC4-04 | Choosing a book opens its page with the forward slide (no flying book, D42); choosing a shelf opens that curation on the homepage | Spec 003, D42 |
| AC4-05 | Results and their count are announced; keyboard use as decided in D39 works end to end | D39 |
| AC4-06 | Insert buttons add ë, Ë, ç, Ç at the caret | Spec 003 AC3-19 |
| AC4-07 | No network request is made while typing; the query is not in the address or storage | D41 |
| AC4-08 | Budgets above met; no horizontal overflow at 360–1440px with the panel open; reduced motion: no running animations | — |
| AC4-09 | The 404 search behaves as before, on the shared core | D40 |
| AC4-10 | All Spec 002 and Spec 003 criteria still pass (AC2-03 as amended) | — |

## Verification record (2026-12-19, M005)

Production build on Node.js 22.6.0, headless Chrome, budget conditions as in Spec 002; dev server for console output.

| Criteria | Result | Evidence |
|----------|--------|----------|
| AC4-01 | Pass | Search on every page: 98×44px with its label at 900, 1024 and 1440px; 44×44px icon-only at 360 and 390px, named "Search". No Bag. No overflow at any width |
| AC4-02 | Pass | The button and `/` open the panel with focus in the field; the page behind stops scrolling. Escape closes it on the first press (even with text in the field) and returns focus to "Search" |
| AC4-03 | Pass | "endrrave" → *Pallati i ëndrrave*; "malcis" → *Lahuta e Malcís*; "kadare novel" → the four Kadare novels; "poetry" → 6 books and the Poetry shelf; "kosovo" → 3 books and the Kosovo shelf; "zzz" → the "nothing matches" line |
| AC4-04 | Pass (as amended by D42) | A book result opens its page (the page slides in, the panel closes in the same transition); **the book does not fly** from the result. A shelf result opens that curation, on the homepage directly and from a book page via `/?shelf=` |
| AC4-05 | Pass (keyboard) | The count is announced ("6 books, 1 shelf"). ↓ from the field focuses the first result, ↓/↑ move, ↑ from the first returns to the field, Enter opens. Implemented as focus moving through real links, not the ARIA combobox (D39 allowed this): link names are announced on focus without relying on `aria-activedescendant`. Screen-reader announcements not tested (O-4) |
| AC4-06 | Pass | ë/Ë/ç/Ç insert at the caret (shared hook, also used by the 404) |
| AC4-07 | Pass | Resource entries unchanged while typing "kadare" (28 before and after); results prefetch their page only on hover or focus. The query is never put in the address or storage |
| AC4-08 | Pass | Every page's own JS: +1.0 KB transferred (the button and shortcut). Lazy search chunk: **4.7 KB** (12.5 KB before the swatches replaced 3D thumbnails). INP while typing at 4× CPU: 32–48ms (136ms before results were deferred). CLS 0. Reduced motion: no running animations with the panel open. No contrast or target failures in the panel |
| AC4-09 | Pass | The 404 search finds *Lahuta e Malcís* from "malcis" on the shared core |
| AC4-10 | Pass (re-run subset) | All book transitions re-run: each names exactly one book, no warnings; no console errors on dev or production |

## Excluded

- Author pages and author results that link anywhere (owner, 2026-12-19). Authors are searchable, but a result is always a book or a shelf.
- Server or third-party search, analytics, query logging, search history, "trending" searches.
- Bag, cart, account, language selector.
- A search results page at its own address (D41).

## Requirement amendments (approved, D36)

| ID | Requirement | Change |
|----|-------------|--------|
| RC-1 | R-HP-10 | "There is no cart, account or language-selector control, working or otherwise. A search control may appear in the header (Spec 004)." |
| RC-2 | E-01 `SiteNav` | Also shows the Search button, handles `/`, and lazily loads the search panel (E-09) |

## Owner decisions (2026-12-19)

The owner approved all recommendations, and accepted D42 after M005 (2026-12-20).

| ID | Decision | Recommendation (approved) |
|----|----------|---------------------------|
| D36 | Reverse X4 for Search: a Search button in the header on every page. Bag stays out | **Approve** |
| D37 | What is searched: titles, authors, forms, literary context and curation names; results are books and shelves | **Approve** |
| D38 | The `/` key opens search (ignored while typing in a field) | **Approve.** Common on reading sites; harmless otherwise |
| D39 | Arrow keys move through results (ARIA combobox) | **Approve**, built only if it passes keyboard and screen-reader checks in the browser we have; otherwise plain links, and the owner is told |
| D40 | The 404 and the header share one search core | **Approve** |
| D41 | The query is not put in the address (no `/search?q=` page) and not remembered | **Approve** for the prototype; revisit with a real catalogue |
| D42 | Found in M005: The book cannot fly from a search result. Choosing a result removes the panel in the same transition as the navigation, and React does not pair a book removed that way with the one on the new page (tested twice, including naming the book a frame early). The book page links elsewhere work because Next.js hides the page they leave rather than removing it. Small 3D books in results also doubled the search chunk (12.5 KB) Results open their page with the forward slide, no flying book. Results show a flat cover swatch in the book's colours instead of a small 3D book. Amends "The search panel" step 3 and AC4-04 | **Accepted** (owner, 2026-12-20) |

## Changelog

- 2026-12-19: Drafted. Author pages left out at the owner's request. Awaiting D36–D41.
- 2026-12-19: **Approved** by the owner: D36–D41 accepted as recommended. X4 is reversed for Search only; Bag stays out.
- 2026-12-19: M005 built and verified. Beyond the draft: Escape closes even from a field with text; results render a beat behind the field (`useDeferredValue`); results prefetch on hover or focus only; the browser's blue clear button is hidden (here and on the 404); the 404 and the header share `src/components/search` (core, insert hook). D39 implemented as focus through real links. D42 proposed.
- 2026-12-20: **D42 accepted** by the owner. "The search panel" step 3, Motion and AC4-04 amended to match; AC4-04 now passes.
- 2026-12-20: Step 2 extended by [Spec 005](005-browse-by-letter.md) (RD-1): browse by letter below the suggestions. The search chunk grows to 5.6 KB, within the 6 KB budget.
- 2026-12-20: Spec 006 (M007): the panel's words come from the dictionaries in the page's language; search matches catalogue labels in both languages ("poetry" and "poezi").
