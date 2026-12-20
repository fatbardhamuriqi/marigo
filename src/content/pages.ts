/**
 * Copy for book pages and the 404 page (Spec 003). All of it is proposed copy,
 * approved with the spec (D24, D27); the owner may replace it at any time.
 */

export const bookPage = {
  back: "Back to the shelf",
  facts: { author: "Author", form: "Form", language: "Original language", context: "Literary context" },
  onShelfIn: "On the shelf in",
  sampleNotice: "A sample title for our prototype — not yet available to order.",
  about: "About the book",
  /** Shown under an owner- or publisher-supplied description. */
  sourcePrefix: "Source:",
  beside: "Beside it on the shelf",
  metaDescription: "A sample title in the Marigo prototype.",
  /** The shelf's link to the chosen book's page. */
  open: "Open the book",
};

/** Look inside on the shelf (Spec 003, D35): the page controls. Proposed copy. */
export const lookInside = {
  group: "Pages",
  previous: "Previous pages",
  next: "Next pages",
  close: "Close the book",
  note: "A preview: the title page and catalogue details are ours; the text pages are placeholders. Excerpts would come from publishers, with permission.",
};

export const notFoundPage = {
  eyebrow: "404 · Page not found",
  heading: "This page isn't on our shelf.",
  lead: "Some things have gone missing here, the dots of the ë and the tail of the ç among them. Tap them back into place, or search for the book you came for.",
  browse: "Browse the shelf",
  home: "Back to the homepage",
  search: {
    label: "Search the shelf",
    placeholder: "A title or an author",
    suggestions: ["endrrave", "Kadare", "poetry"],
    hint: "You can leave the dots off: e finds ë, and c finds ç.",
    none: "Nothing on our shelf matches",
    noneEnd: "yet.",
    privacy: "This searches our sample titles in your browser. Nothing you type leaves this page.",
  },
};

/** Search in the header (Spec 004) and browse by letter (Spec 005). Proposed copy, except the privacy line (from the 404). */
export const searchCopy = {
  button: "Search",
  dialog: "Search",
  label: "Search the shelf",
  placeholder: "A title, an author, a shelf",
  close: "Close",
  suggestions: ["endrrave", "Kadare", "poetry"],
  hint: "You can leave the dots off: e finds ë, and c finds ç.",
  books: "Books",
  shelves: "Shelves",
  shelfCue: "Open this shelf",
  more: "and {n} more: add a word to narrow it down",
  none: "Nothing on our shelf matches",
  noneEnd: "yet.",
  privacy: "This searches our sample titles in your browser. Nothing you type leaves this page.",
  // Browse by letter (Spec 005). Proposed copy.
  browse: "Browse A to Zh",
  browseNote: "Filed the Albanian way: dh, gj, sh and the other paired letters are letters of their own.",
  browseBy: "Browse by",
  byTitle: "Titles",
  byAuthor: "Authors",
  chooseLetter: "Choose a letter",
};
