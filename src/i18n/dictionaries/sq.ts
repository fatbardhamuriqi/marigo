import type { Dictionary } from "./en";

/**
 * Albanian interface text (Spec 006, D52).
 *
 * PLACEHOLDER TRANSLATION by Claude (D51), written to prove the system and check
 * lengths and layouts. Not for publication: the content writer or the owner
 * replaces it before the site is shown in Albanian beyond the review group (O-7).
 * Register is mixed on purpose for review: controls use the short form ("Zgjidh"),
 * prose addresses the reader as "ju".
 *
 * Same names as en.ts; the build stops if one is missing or extra.
 */
export const sq: Dictionary = {
  meta: {
    siteTitle: "Marigo — Librari e pavarur shqiptare",
    siteDescription:
      "Zbuloni letërsinë, kulturën dhe rrëfimet shqiptare që ju afrojnë me shtëpinë. Marigo është një librari e pavarur në internet, e menduar në Nju Jork.",
    titleTemplate: "{page} · Marigo",
    notFoundTitle: "Faqja nuk u gjet",
  },

  common: {
    skipToContent: "Kalo te përmbajtja",
    nav: { shop: "Dyqani", authors: "Autorët", journal: "Shënime", about: "Rreth nesh" },
    mainNav: "Kryesore",
    footerNav: "Fundi i faqes",
    menu: "Menyja",
    close: "Mbyll",
    search: "Kërko",
    language: "Gjuha",
    tagline: "Me rrënjë në rrëfimet shqiptare. E hapur për botën.",
    positioning: "Librari e pavarur shqiptare · Nju Jork",
    prototypeNotice: "Prototip — ende jo e hapur për porosi.",
    copyright: "© 2026 Marigo",
    footerGroups: { explore: "Eksploro", marigo: "Marigo" },
  },

  home: {
    hero: {
      eyebrow: "Librari e pavarur shqiptare · Nju Jork",
      heading: "Histori që sjellin shtëpinë.",
      body: "Një koleksion i përzgjedhur me kujdes i letërsisë shqiptare, rrëfimeve dhe zërave që na afrojnë me gjuhën, me rrënjët tona dhe me njëri-tjetrin.",
      primaryAction: "Eksploro koleksionin",
      secondaryAction: "Historia jonë",
    },
    featured: {
      eyebrow: "Nga raftet tona",
      heading: "Histori për t'u zbuluar.",
      intro: "Nga klasikët e përjetshëm te zërat e paharrueshëm, zbuloni histori që meritojnë një vend në raftin tuaj.",
      sampleNotice: "Tituj shembull për prototipin tonë — ende jo në shitje.",
      browseShelf: "Shfleto raftin",
    },
    shelf: {
      eyebrow: "Rafti i Marigos",
      heading: "Shfleto sipas kurrizit.",
      intro: "Rrëshqit, tërhiq ose përdor shigjetat. Zgjidh një kurriz për ta marrë librin nga rafti.",
      viewAsList: "Shiko si listë",
      sampleNotice: "Tituj shembull me kopertina të krijuara për prototipin tonë — ende jo në shitje.",
      curations: "Përzgjedhjet",
      previousBook: "Libri i mëparshëm",
      nextBook: "Libri tjetër",
      count: { one: "{n} libër", other: "{n} libra" },
    },
    collections: {
      eyebrow: "Gjeni historinë tuaj të radhës",
      heading: "Një raft për çdo lexues.",
      notice: "Kategoritë hapin raftin përkatës.",
      count: { one: "{n} titull", other: "{n} tituj" },
    },
    authors: {
      eyebrow: "Zërat pas historive",
      heading: "Njihuni me zërat në raftet tona.",
      intro: "Zbuloni shkrimtarët pas librave tanë të përzgjedhur, duke filluar me Ismail Kadarenë dhe Migjenin.",
      profileNotice: "Profilet e autorëve vijnë së shpejti.",
      count: { one: "{n} libër", other: "{n} libra" },
    },
    about: {
      eyebrow: "Historia pas Marigos",
      heading: "Shtëpia ndonjëherë gjendet mes faqeve.",
      paragraphs: [
        "Marigo nisi me një ide të thjeshtë: rrëfimet shqiptare nuk duhet të ndihen kurrë larg.",
        "E quajtur sipas Marigonës, Marigo është një librari e pavarur në internet, me rrënjë në kulturën shqiptare dhe e menduar në Nju Jork.",
        "Besojmë se librat mbartin më shumë se fjalë. Ata mbartin kujtime, identitete, gjuhë dhe copëza të vendeve që i quajmë shtëpi.",
        "Synimi ynë është t'i bëjmë këto rrëfime më të lehta për t'u zbuluar, për t'u ndarë dhe për t'u përcjellë.",
      ],
    },
    journal: {
      eyebrow: "Shënimet e Marigos",
      heading: "Për librat, përkatësinë dhe gjithçka mes tyre.",
      intro: "Shënime për leximin, gjuhën, kulturën dhe mënyrat e qeta si na lidh letërsia.",
      entries: {
        "reading-as-a-way-of-coming-home": {
          label: "Shënim leximi",
          title: "Leximi si një mënyrë për t'u kthyer në shtëpi.",
          paragraphs: [
            "Ndonjëherë një fjalë e njohur, një fjali apo një rrëfim na afron me një vend që nuk e kemi parë prej vitesh. Leximi në gjuhën tonë është një mënyrë për ta mbajtur gjallë atë lidhje.",
          ],
        },
      },
    },
    newsletter: {
      heading: "Rrëfimet e mira udhëtojnë larg.",
      body: "Pak letërsi nga shtëpia, kudo që t'ju çojë jeta.",
      supporting: "Bëhuni pjesë e kapitullit të ardhshëm të Marigos.",
      status: "Buletini vjen së shpejti.",
      postmark: "Nju Jork",
    },
  },

  book: {
    back: "Kthehu te rafti",
    facts: { author: "Autori", form: "Lloji", language: "Gjuha origjinale", translator: "Përktheu", context: "Konteksti letrar" },
    onShelfIn: "Në raft te",
    sampleNotice: "Titull shembull për prototipin tonë — ende jo në shitje.",
    about: "Rreth librit",
    sourcePrefix: "Burimi:",
    onlyIn: { sq: "E disponueshme vetëm në shqip.", en: "E disponueshme vetëm në anglisht." },
    beside: "Pranë tij në raft",
    metaDescription: "Një titull shembull në prototipin e Marigos.",
    open: "Hape librin",
  },

  lookInside: {
    group: "Faqet",
    previous: "Faqet e mëparshme",
    next: "Faqet e radhës",
    close: "Mbylle librin",
    note: "Një parapamje: faqja e titullit dhe të dhënat e katalogut janë tonat; faqet e tekstit janë vendmbajtëse. Fragmentet do të vinin nga botuesit, me leje.",
    spreads: [
      "Mbyllur. Kopertina e parë",
      "Kopertina e brendshme dhe gjysmëtitulli",
      "Shënim dhe faqja e titullit",
      "Të dhënat e katalogut dhe fillimi i kapitullit",
      "Faqe teksti (vendmbajtëse)",
      "Fundi i fragmentit",
    ],
    openBook: "{title} nga {author}, i hapur. Shigjetat kthejnë faqet; Escape e mbyll.",
    roleBook: "libër",
    pages: {
      caps: "Marigo · Shfleto brenda",
      placeholders: "Këto faqe janë vendmbajtëse. Fragmentet do të vinin nga botuesi, me leje.",
      fromCatalogue: "Nga katalogu i Marigos",
      title: "Titulli",
      language: "Gjuha",
      author: "Autori",
      form: "Lloji",
      shelf: "Rafti",
      sampleData: "Të dhëna shembull, në pritje të verifikimit.",
      end: "Fragmenti mbaron këtu.",
      endHint: "Mbylleni librin ose kthehuni pas.",
    },
  },

  search: {
    dialog: "Kërko",
    label: "Kërko në raft",
    placeholder: "Një titull, një autor, një raft",
    insertGroup: "Shto një shkronjë",
    insert: "Shto {letter}",
    try: "Provo",
    or: "ose",
    suggestions: ["endrrave", "Kadare", "poezi"],
    hint: "Mund t'i lini pa pikat: e gjen ë, dhe c gjen ç.",
    books: "Libra",
    shelves: "Rafte",
    shelfCue: "Hape këtë raft",
    more: "dhe {n} të tjerë: shtoni një fjalë për ta ngushtuar",
    none: "Asgjë në raftin tonë nuk përputhet ende me “{query}”.",
    privacy: "Kjo kërkon titujt tanë shembull në shfletuesin tuaj. Asgjë që shkruani nuk largohet nga kjo faqe.",
    count: {
      books: { one: "{n} libër", other: "{n} libra" },
      shelves: { one: "{n} raft", other: "{n} rafte" },
    },
  },

  browse: {
    heading: "Shfleto nga A te Zh",
    note: "Të renditura sipas shqipes: dh, gj, sh dhe shkronjat e tjera dyshe janë shkronja më vete.",
    by: "Shfleto sipas",
    titles: "Titujt",
    authors: "Autorët",
    chooseLetter: "Zgjidh një shkronjë",
    count: {
      titles: { one: "{n} titull", other: "{n} tituj" },
      authors: { one: "{n} autor", other: "{n} autorë" },
    },
    noTitles: "asnjë titull",
    noAuthors: "asnjë autor",
  },

  notFound: {
    eyebrow: "404 · Faqja nuk u gjet",
    heading: "Kjo faqe nuk është në raftin tonë.",
    lead: "Disa gjëra kanë humbur këtu, mes tyre pikat e ë-së dhe bishti i ç-së. Prekini për t'i vënë në vend, ose kërkoni librin për të cilin erdhët.",
    browse: "Shfleto raftin",
    home: "Kthehu në faqen kryesore",
    letters: {
      putDots: "Vëri pikat ë-së",
      playDots: "Bëji pikat e ë-së të kërcejnë",
      putTail: "Vëri bishtin ç-së",
      playTail: "Bëje bishtin e ç-së të lëkundet",
    },
    search: {
      label: "Kërko në raft",
      placeholder: "Një titull ose një autor",
    },
  },
};
