# Margo — prototype requirements

- **Status:** Approved for prototype implementation (M002, 2026-12-16). This is not approval of a production architecture or the final brand identity.
- **Date:** 2026-12-16
- **Scope:** **Homepage only**, for the discovery prototype. Requirements for catalog, search and book pages will be added in later revisions.
- **Related:** [Vision](vision.md) · [Design system v0.1](../design/design-system.md) · [Spec 001: Homepage](../specs/001-homepage.md)

## Goal

Replace the default scaffold with a polished, responsive, editorial homepage. In one visit it should tell readers what Margo is: an independent Albanian bookstore based in New York. It validates the visual direction and the content concept before any commerce work.

## Requirements

IDs are stable. Spec 001 refers to them.

### Brand and content

| ID | Requirement |
| -- | ----------- |
| R-HP-01 | The homepage presents the brand as **Margo**, with a text-only, uppercase, burgundy wordmark. |
| R-HP-02 | It includes these sections, in order: header, hero, featured books, about, collections, featured authors, journal, newsletter, footer. |
| R-HP-03 | Featured books shows the three supplied sample titles from typed static data. They are not presented as inventory: no prices, no availability and no purchase controls. |
| R-HP-04 | Collections shows six illustrative categories. They are not links. |
| R-HP-05 | Featured authors introduces the authors of the sample books, with no invented biographies or portraits. |
| R-HP-06 | The newsletter section says sign-up is coming soon and collects, sends or stores nothing. |
| R-HP-07 | The footer contains only the wordmark, brand positioning, implemented navigation and prototype notices. It has no invented social profiles, addresses or contact details. |
| R-HP-08 | Albanian text renders correctly (ë, ç) and is marked `lang="sq"`. The page language is English. |

### Navigation

| ID | Requirement |
| -- | ----------- |
| R-HP-09 | The header navigation is Shop, Authors, Journal and About. Every navigation link and call to action leads to a section on the homepage. |
| R-HP-10 | There is no search, cart, account or language-selector control, working or otherwise. |

### Experience

| ID | Requirement |
| -- | ----------- |
| R-HP-11 | It follows the provisional design system and the owner's visual reference: warm, editorial, minimal, with generous whitespace. |
| R-HP-12 | It is responsive from 360px wide upward with no horizontal overflow. A menu toggle is used on small screens. |
| R-HP-13 | The desktop hero uses the reference's two-column editorial proportions. The mobile hero stacks the text above the image. |

### Quality

| ID | Requirement |
| -- | ----------- |
| R-HP-14 | It meets WCAG 2.2 AA for contrast, keyboard access, visible focus, landmarks, heading structure and text alternatives. |
| R-HP-15 | Brand colours, typefaces, wordmark and imagery are provisional and can be changed in one place (central tokens, the content module and image slots). |
| R-HP-16 | The page is prerendered as static. Server Components are the default. Client Components are used only where interaction requires them. |
| R-HP-17 | No new npm dependencies, backend, API, database, authentication, commerce integration, CMS or internationalization library. |
| R-HP-18 | Margo-specific metadata and a provisional favicon replace all Next.js scaffold branding. |

## Out of scope

- Cart, checkout, prices, availability, accounts, inventory and any commerce behaviour
- Search, catalog, book detail, author, collection and journal pages or routes
- Newsletter collection and any other form that sends data
- A language selector or internationalization library
- Real cover artwork, photography and an official logo
- Dark mode, analytics and tracking

## Assumptions (unresolved)

- **A1:** The interface is English, with Albanian titles and phrases in their original form. The language-support decision is still open (ADR 001).
- **A2:** Real Albanian titles and authors may be used as sample data, provided they are clearly marked as samples and no cover artwork is reproduced.
- **A3:** The prototype is reviewed locally or by a small group, not promoted publicly.
- **A4:** The "Shop" label is acceptable even though nothing is for sale yet. Sample notices on the page reduce the risk of misleading visitors.
- **A5:** The supplied homepage copy and Design System v0.1 were not received with the M002 assignment. All copy apart from the strings given in the assignment is placeholder text (see Spec 001).

## Open questions

1. Final homepage copy: brand story, hero paragraph, collection descriptions, journal note and newsletter text.
2. Interface language: English-first, Albanian-first or bilingual?
3. Who reviews the Albanian strings (native-speaker check)?
4. When does the newsletter get a backend? This needs an ADR (data collection, privacy).
