# Marigo documentation

This is the entry point for project documentation. It defines each document type: what it covers, how much authority it has, and how it changes over time. For day-to-day engineering guidance, see [`AGENTS.md`](../AGENTS.md).

## Document types

| Type | Location | Responsibility | Authority | Lifecycle |
| ---- | -------- | -------------- | --------- | --------- |
| Product vision | `product/vision.md` | Why Marigo exists, who it serves, phase scope | Sets product direction. The project owner owns it | Updated by the owner as discovery progresses |
| Requirements | `product/requirements.md` | Product-level requirements for the current phase | Binding once approved | *Not yet written* |
| Specifications | `specs/NNN-name.md` | Behaviour and acceptance criteria for one feature or change | Binding for implementation once `Approved` | `Draft` → `Approved` → `Implemented` (→ `Superseded`) |
| Architecture decision records (ADRs) | `architecture/decisions/NNN-name.md` | One significant architectural decision: context, choice, alternatives, consequences | Binding once `Accepted` | See [Decision statuses](#decision-statuses) |
| Design system | `design/design-system.md` | Visual language, tokens, components | Binding once approved | *Not yet written* |
| Baseline assessments | `architecture/current-state.md` | A dated snapshot of the repository's technical state | Descriptive only. It records findings and decides nothing | Written at a point in time and not kept in sync with code. Replace it with a new dated assessment when needed |
| Agent guidance | `../AGENTS.md`, `../CLAUDE.md` | How contributors and agents work in this repository | Applies to everyone working here | Updated when the process changes |

**Executable configuration is the source of truth for current facts.** That means `package.json`, `.nvmrc`, `next.config.ts`, `tsconfig.json` and `eslint.config.mjs`. Docs link to these files instead of copying versions or settings from them.

**Conflicts.** A mismatch between an approved document and the implementation is a defect. Raise it with the project owner. Do not quietly change either side to match the other.

## When a spec is required

You need a spec for:

- a new user-facing feature or page
- a change to existing behaviour, content structure or data shape
- anything with acceptance criteria someone would want to review

You don't need one for:

- refactors with no behaviour change
- dependency-free tooling tweaks
- copy or typo fixes
- bug fixes that restore already-specified behaviour
- documentation-only changes

## When an ADR is required

You need an ADR for a decision that is significant and hard to reverse, for example:

- adding a runtime dependency
- choosing data storage or a data source
- hosting and deployment
- the rendering or caching strategy
- internationalization
- authentication, payments or commerce integration
- changes to the core stack

You don't need one for choices local to a feature, component structure or styling details. Record those in the spec.

## Decision statuses

| Status | Meaning |
| ------ | ------- |
| **Proposed** | Drafted and awaiting the owner's decision. Not binding |
| **Accepted** | Approved and binding within its stated scope |
| **Rejected** | Considered and declined. Kept for the record |
| **Deferred** | Deliberately postponed. Out of scope until revisited. Do not implement |
| **Superseded** | Replaced by a later ADR, which it links to. Kept for history |

A deferred item can be recorded as a row in an existing ADR. It only needs its own ADR file when someone takes it up.

## Changing approved documents

Approved specs and accepted ADRs are not edited silently during implementation.

- **Specs.** Propose an amendment. Once the owner approves it, update the spec and add a dated line to its *Changelog* section.
- **ADRs.** The decision itself is never rewritten. To change it, write a new ADR that supersedes it, and update the old ADR's status and link. Fixing typos and adding links are allowed.

## Conventions

- **File names:** three-digit, sequential, kebab-case (`001-homepage.md`). Numbers are never reused.
- **Header:** each spec and ADR starts with **Status**, **Date** and **Scope**.
- **Labels:** mark statements as **Confirmed** (checked in code, by a command, or by the owner), **Assumption** (not yet checked) or **Proposal** (awaiting approval).
