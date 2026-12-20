# Spec 005: Browse by letter

- **Status:** **Built in M006** (2026-12-20) at the owner's request ("add browse by letter"), with the owner choosing where it lives (D43) and what it files (D44). Automated verification complete ([record](#verification-record-2026-12-20-m006)). The owner accepted the two filing rules made while building (D45, D46, 2026-12-20). Not yet Implemented: Safari, Firefox, real phones and screen readers (Spec 002, O-4) and Node.js 24 (O-5) are open.
- **Date:** 2026-12-20
- **Scope:** An A to Zh index of the sample catalogue inside the header's search panel, filing titles and authors under the 36 letters of the Albanian alphabet. Author pages remain out of scope (owner, 2026-12-19).
- **Implements:** the lab's browse by letter (exploration E3, `/lab/letters`), which the owner liked (2026-12-19); ranked second of E3's uses in the [immersive direction](../design/explorations/immersive-direction.md#e3-result-two-dots-and-a-tail-labletters-2026-12-19).
- **Depends on:** [Spec 004](004-header-search.md), whose panel this extends and whose rules still apply (privacy, D41; keyboard, D39; no flying book, D42; budgets).
- **Amends:** Spec 004, "The search panel" step 2 (before typing): the panel also offers browse by letter (RD-1 below).

## Objective

Let a reader wander the shelf by letter, the Albanian way: Gj, Sh and the other digraphs are letters of their own, and Ë comes after E. It costs the pages nothing (it lives in the lazily loaded search chunk) and needs no new route.

## Behaviour

1. **Where (D43):** in the search panel, below the suggestions, under the heading "Browse A to Zh" (*proposed copy*), with the line "Filed the Albanian way: dh, gj, sh and the other paired letters are letters of their own." (*proposed*). It shows while the field is empty; typing hides it and shows search results; clearing the field brings it back as it was.
2. **Titles or authors (D44):** a two-button switch, "Titles" and "Authors" (`aria-pressed`). Titles is the default.
3. **The strip:** all 36 letters as 44px buttons in alphabetical order, in 6, 9, 12 or 18 columns by width so the alphabet always ends on a full row. Letters that file nothing stay in place, greyed and disabled. Each letter's name carries its count ("Gj, 1 title"; "K, 3 authors").
4. **Choosing a letter:** the letter is shown large in accent beside its list, and the count is announced ("V: 3 titles"). No letter is chosen when the panel opens. Switching between Titles and Authors keeps the letter if it files anything in the other view.
   - **Titles:** the books, in Albanian order, as the same result rows as search (flat cover swatch, title with its `lang`, author, form). Choosing one opens its book page (Spec 004, D42).
   - **Authors:** each author as "Surname, First name" in italic serif, followed by their books as result rows. Authors do not link anywhere (no author pages).
5. **Keyboard:** Tab reaches the switch and the enabled letters. ↓ from the field moves into the chosen letter's books; ↑/↓ move between them; ↑ from the first returns to the field (Spec 004, D39). Enter in the empty field does nothing.
6. **Not remembered:** the view and letter last only while the panel is open (D41).

## Filing (D45, D46)

- **Titles** file under their first letter as written. Albanian titles are read with their digraphs (*Gjenerali i ushtrisë së vdekur* under Gj, *Shkëlqimi dhe rënia e shokut Zylo* under Sh). Titles in other languages file under their first character (*A Short Border Handbook* under A, *Il paese dove non si muore mai* under I). Leading words are not skipped.
- **Authors** file under the first letter of their surname, taken as the last word of the name in the catalogue ("Kadare, Ismail" under K; "Frashëri, Naim" under F). A single name files as written (Migjeni under M).
- **Order** follows the Albanian alphabet from our own table (`src/components/search/letters.ts`): Vallja before Vargjet (ll before r), Gj after G, Ë after E. It does not use the browser's `Intl.Collator("sq")`.
- Today: 17 titles under 12 letters; 13 authors under 8 letters.

## Data and code

- `src/components/search/letters.ts`: `ALPHABET`, `fileUnder()`, `compareSq()`. Pure functions, shared with the lab (E3).
- `src/components/search/searchIndex.ts`: `browse` (titles and authors grouped by letter), built once in the lazy search chunk from `catalog.ts`.
- `src/components/search/SearchPanel.tsx`: the `Browse` component. Copy in `searchCopy` (`src/content/pages.ts`).
- No new dependencies, routes or Client Components (E-09 grows).

## Motion

- The large letter rises into place (`--dur-2`, `--ease-out`, transform and opacity). The list appears without animation, like search results.
- Letter and switch backgrounds fade (`--dur-1`).
- Reduced motion: none of it.

## Performance budget

Spec 004's budgets apply unchanged: every page's own JS +0 KB over M005; the lazy search chunk at most 6 KB transferred; INP ≤ 100ms at 4× CPU; CLS 0.

## Acceptance criteria

| ID | Criterion | Traces |
|----|-----------|--------|
| AC5-01 | With an empty field, the panel shows "Browse A to Zh", the Titles/Authors switch and 36 letters in alphabetical order; letters that file nothing are disabled | D43 |
| AC5-02 | Titles: every catalogue title appears under exactly one letter, Albanian titles read with digraphs | D44, D45 |
| AC5-03 | Authors: every author appears once, by surname, with all their books | D44, D45 |
| AC5-04 | Lists follow Albanian alphabetical order | D46 |
| AC5-05 | Choosing a letter announces its count; a book opens its page; typing hides browse and clearing restores it | — |
| AC5-06 | Keyboard: switch and letters by Tab; ↓/↑ through the books as in Spec 004 | D39 |
| AC5-07 | 44px targets; no horizontal overflow at 360–1440px; reduced motion: no running animations | — |
| AC5-08 | Budgets met; no network request while browsing; Spec 004 criteria still pass | — |

## Verification record (2026-12-20, M006)

Production build on Node.js 22.6.0 and the dev server, headless Chrome, Spec 002 budget conditions.

| Criteria | Result | Evidence |
|----------|--------|----------|
| AC5-01 | Pass | 36 letters; Titles enables A, B, F, Gj, I, J, K, L, O, P, Sh, V; Authors enables A, F, K, M, P, Q, V, Y |
| AC5-02 | Pass | 17 titles under 12 letters (1+1+1+1+2+1+1+2+1+2+1+3); *Gjenerali* under Gj, *Shkëlqimi* under Sh |
| AC5-03 | Pass | 13 authors; K: Kadare, Ismail (4 books), Kapllani, Gazmend, Kongoli, Fatos; M: Migjeni, Mjeda, Ndre |
| AC5-04 | Pass | V: *Vallja e yjeve*, *Vargjet e lira*, *Vdekja më vjen prej syve të tillë*; Kadare's four books in Albanian order |
| AC5-05 | Pass | Status "Gj: 1 title", "K: 3 authors". Typing "ypi" hides browse and finds *Free*; clearing restores the chosen Sh; Enter on a result opens its page and closes the panel |
| AC5-06 | Pass (keyboard) | ↓ from the field focuses the first book, ↑ returns to the field; Enter in the empty field does nothing. Screen readers not tested (O-4) |
| AC5-07 | Pass | Letters at least 46×44px (6 columns at 360px, 9 at 480, 12 at 640, 18 from 1024); no overflow at 360, 390, 480, 640, 1024, 1440px; reduced motion: no running animations |
| AC5-08 | Pass | Search chunk **5.6 KB** transferred (4.7 KB before; budget 6 KB). The alphabet is in no script the homepage or a book page loads. INP for letter and switch taps at 4× CPU: 32–48ms. No console errors. `/lab/letters` (now on the shared alphabet), the 404 search and book pages still work |

Fixed while verifying: the chosen letter vanished under the pointer (hover style beat the chosen style); the strip left Zh alone on a row at phone width.

## Requirement amendment

| ID | Requirement | Change |
|----|-------------|--------|
| RD-1 | Spec 004, "The search panel" step 2; E-09 | Before typing, the panel also offers browse by letter (this spec). **Applied** (M006) |

## Owner decisions

| ID | Decision | Status |
|----|----------|--------|
| D43 | Browse by letter lives in the search panel (rather than its own page or a homepage section) | **Chosen by the owner** (2026-12-20) |
| D44 | It files titles and authors, with a switch; authors list their books, with no author pages | **Chosen by the owner** (2026-12-20) |
| D45 | Filing rules: titles as written, leading words included; other languages by first character; authors by the last word of the name, single names as written | **Accepted** (owner, 2026-12-20); any wrong surname is corrected with O-1 |
| D46 | Albanian order from our own alphabet table, not the browser's `Intl.Collator("sq")`, so every browser sorts the same | **Accepted** (owner, 2026-12-20) |

## Excluded

- Author pages, and author entries that link anywhere.
- A browse page at its own address, a homepage section (D43).
- Remembering the view or letter.

## Changelog

- 2026-12-20: Drafted and built (M006) on the owner's request; D43 and D44 chosen by the owner; D45 and D46 proposed. RD-1 applied.
- 2026-12-20: **D45 and D46 accepted** by the owner.
