/**
 * English interface text (Spec 006, D52).
 *
 * FOR THE CONTENT WRITER: this file holds every English word on the site except
 * book titles, author names and catalogue labels (those are in
 * src/content/catalog.ts). Replace any text between quotes; keep the names on the
 * left and the {placeholders}. The Albanian file (sq.ts) has exactly the same
 * names: the build stops if one is missing in either language.
 *
 * Status: provisional. Most of this is the owner's provisional copy (Spec 001) or
 * copy proposed in Specs 002–006; about 90% will be replaced (owner, 2026-12-20).
 *
 * Plurals are written as { one, other }, with {n} for the number.
 */
export const en = {
  meta: {
    siteTitle: "Marigo — Independent Albanian Bookstore",
    siteDescription:
      "Discover Albanian literature, culture and stories that bring you closer to home. Marigo is an independent online bookstore imagined in New York.",
    /** Page titles: "{page} · Marigo". */
    titleTemplate: "{page} · Marigo",
    notFoundTitle: "Page not found",
  },

  common: {
    skipToContent: "Skip to content",
    nav: { shop: "Shop", authors: "Authors", journal: "Journal", about: "About" },
    mainNav: "Main",
    footerNav: "Footer",
    menu: "Menu",
    close: "Close",
    search: "Search",
    /** The language switch's group name (D49). */
    language: "Language",
    tagline: "Rooted in Albanian stories. Open to the world.",
    positioning: "Independent Albanian Bookstore · New York",
    prototypeNotice: "Prototype — not yet open for orders.",
    copyright: "© 2026 Marigo",
    footerGroups: { explore: "Explore", marigo: "Marigo" },
  },

  home: {
    hero: {
      eyebrow: "Independent Albanian Bookstore · New York",
      /** Four words set the books into the headline; any other length shows as plain type. */
      heading: "Stories worth bringing home.",
      body: "A carefully curated collection of Albanian literature, stories and voices that bring us closer to our language, our roots and each other.",
      primaryAction: "Explore the collection",
      secondaryAction: "Our story",
    },
    featured: {
      eyebrow: "From our bookshelves",
      heading: "Stories to discover.",
      intro: "From timeless classics to unforgettable voices, discover stories that deserve a place on your bookshelf.",
      sampleNotice: "Sample titles for our prototype — not yet available to order.",
      browseShelf: "Browse the shelf",
    },
    shelf: {
      eyebrow: "The Marigo Shelf",
      heading: "Browse by spine.",
      intro: "Swipe, drag or use the arrow keys. Choose a spine to take the book down.",
      viewAsList: "View as list",
      sampleNotice: "Sample titles with covers generated for our prototype — not yet available to order.",
      curations: "Curations",
      previousBook: "Previous book",
      nextBook: "Next book",
      /** Each tab's book count, read aloud ("Poetry, 6 books"). */
      count: { one: "{n} book", other: "{n} books" },
    },
    collections: {
      eyebrow: "Find your next story",
      heading: "A shelf for every reader.",
      notice: "Categories open the matching shelf.",
      count: { one: "{n} title", other: "{n} titles" },
    },
    authors: {
      eyebrow: "The voices behind the stories",
      heading: "Meet the voices on our shelves.",
      intro: "Discover the writers behind our featured books, beginning with Ismail Kadare and Migjeni.",
      profileNotice: "Author profiles are coming soon.",
      count: { one: "{n} book", other: "{n} books" },
    },
    about: {
      eyebrow: "The story behind Marigo",
      heading: "Home is sometimes found between the pages.",
      paragraphs: [
        "Marigo began with a simple idea: Albanian stories should never feel far away.",
        "Named after Marigona, Marigo is an independent online bookstore rooted in Albanian culture and imagined in New York City.",
        "We believe that books carry more than words. They carry memories, identities, languages and pieces of the places we call home.",
        "Our ambition is to make those stories easier to discover, share and pass on.",
      ],
    },
    journal: {
      eyebrow: "The Marigo journal",
      heading: "On books, belonging and everything in between.",
      intro: "Notes on reading, language, culture and the quiet ways literature connects us.",
      /** One entry per journal entry in src/content/home.ts, by its id. */
      entries: {
        "reading-as-a-way-of-coming-home": {
          label: "Reading note",
          title: "Reading as a way of coming home.",
          paragraphs: [
            "Sometimes a familiar word, a sentence or a story can bring us closer to a place we haven't visited in years. Reading in our own language is one way to keep that connection alive.",
          ],
        },
      },
    },
    newsletter: {
      heading: "Good stories travel far.",
      body: "A little literature from home, wherever life takes you.",
      supporting: "Be part of Marigo's next chapter.",
      status: "Newsletter coming soon.",
      postmark: "New York",
    },
  },

  book: {
    back: "Back to the shelf",
    facts: { author: "Author", form: "Form", language: "Original language", translator: "Translated by", context: "Literary context" },
    onShelfIn: "On the shelf in",
    sampleNotice: "A sample title for our prototype — not yet available to order.",
    about: "About the book",
    sourcePrefix: "Source:",
    /** Under a description that exists in one language only, by that language. */
    onlyIn: { sq: "Available in Albanian only.", en: "Available in English only." },
    beside: "Beside it on the shelf",
    metaDescription: "A sample title in the Marigo prototype.",
    open: "Open the book",
  },

  lookInside: {
    group: "Pages",
    previous: "Previous pages",
    next: "Next pages",
    close: "Close the book",
    note: "A preview: the title page and catalogue details are ours; the text pages are placeholders. Excerpts would come from publishers, with permission.",
    /** Announced as pages turn; one per spread, in order. */
    spreads: [
      "Closed. Front cover",
      "Inside cover and half title",
      "Note and title page",
      "Catalogue details and chapter opening",
      "Text pages (placeholder)",
      "End of the sample",
    ],
    openBook: "{title} by {author}, open. Arrow keys turn the pages; Escape closes it.",
    /** What screen readers call the open book. */
    roleBook: "book",
    pages: {
      caps: "Marigo · Look inside",
      placeholders: "These pages are placeholders. Excerpts would come from the publisher, with permission.",
      fromCatalogue: "From the Marigo catalogue",
      title: "Title",
      language: "Language",
      author: "Author",
      form: "Form",
      shelf: "Shelf",
      sampleData: "Sample data, pending verification.",
      end: "The sample ends here.",
      endHint: "Close the book, or turn back.",
    },
  },

  search: {
    dialog: "Search",
    label: "Search the shelf",
    placeholder: "A title, an author, a shelf",
    insertGroup: "Insert a letter",
    insert: "Insert {letter}",
    try: "Try",
    or: "or",
    suggestions: ["endrrave", "Kadare", "poetry"],
    hint: "You can leave the dots off: e finds ë, and c finds ç.",
    books: "Books",
    shelves: "Shelves",
    shelfCue: "Open this shelf",
    more: "and {n} more: add a word to narrow it down",
    none: "Nothing on our shelf matches “{query}” yet.",
    privacy: "This searches our sample titles in your browser. Nothing you type leaves this page.",
    count: {
      books: { one: "{n} book", other: "{n} books" },
      shelves: { one: "{n} shelf", other: "{n} shelves" },
    },
  },

  browse: {
    heading: "Browse A to Zh",
    note: "Filed the Albanian way: dh, gj, sh and the other paired letters are letters of their own.",
    by: "Browse by",
    titles: "Titles",
    authors: "Authors",
    chooseLetter: "Choose a letter",
    count: {
      titles: { one: "{n} title", other: "{n} titles" },
      authors: { one: "{n} author", other: "{n} authors" },
    },
    noTitles: "no titles",
    noAuthors: "no authors",
  },

  notFound: {
    eyebrow: "404 · Page not found",
    heading: "This page isn't on our shelf.",
    lead: "Some things have gone missing here, the dots of the ë and the tail of the ç among them. Tap them back into place, or search for the book you came for.",
    browse: "Browse the shelf",
    home: "Back to the homepage",
    letters: {
      putDots: "Put the dots back on the ë",
      playDots: "Make the dots of ë jump",
      putTail: "Put the tail back on the ç",
      playTail: "Make the tail of ç swing",
    },
    search: {
      label: "Search the shelf",
      placeholder: "A title or an author",
    },
  },
};

export type Dictionary = typeof en;
