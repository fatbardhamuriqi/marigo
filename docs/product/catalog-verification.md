# Sample catalogue: fact check (O-1)

- **Date:** 2026-12-20
- **Covers:** the 17 sample titles in `src/content/catalog.ts` (Spec 002, D10), open item O-1 in Specs 002 and 003.
- **What the site shows as fact:** title (with its language), author, form, original language and literary context (the origin tag). The era tag picks shelves (Classics, Contemporary) and shows inside the open book. Publication years, places and birthplaces are **not** shown; they are recorded here only to support the tags.
- **Method:** web research by two research agents, each claim with a source. Robert Elsie's albanianliterature.net is no longer online, so his pages were read through the Internet Archive (`web.archive.org/web/2019/http://www.albanianliterature.net/…`). Wikipedia was used only where nothing better was found, and is marked (WP). Britannica and the Albanian national library catalogue could not be reached.
- **Status:** **Done.** Two corrections applied; D58–D61 accepted by the owner and applied (2026-12-20). Not checked against physical editions.

## Corrections applied

| Book | Was | Now | Sources |
|------|-----|-----|---------|
| *A Short Border Handbook*, Gazmend Kapllani | Original language: English | **Greek.** Written in Greek as *Μικρό ημερολόγιο συνόρων* (Athens: Livanis, 2006); English translation by Anne-Marie Stanton-Ife (London: Portobello, 2009). The title stays English (`titleLang: "en"`); the new `writtenIn: "el"` gives the original language | moderngreekliterature.org/texts/2157; greenleft.org.au/node/49512; asymptotejournal.com/blog/2016/08/10/in-conversation-with-gazmend-kapllani |
| *Bagëti e bujqësi*, Naim Frashëri | Form: Poetry (a collection) | **Long poem** ("Poemë"): a single pastoral poem of about 450 lines (Bucharest, 1886). Still on the Poetry shelf | Elsie, Frashëri page (archived) |

## Confirmed

| Book | Author | Form | Original language | Context | First published | Sources |
|------|--------|------|-------------------|---------|-----------------|---------|
| Pallati i ëndrrave | Ismail Kadare (b. Gjirokastër) | Novel | Albanian | Albania | Tirana: Naim Frashëri, 1981, as *Nënpunësi i pallatit të ëndrrave* (see D59) | caponeu.ffzg.unizg.hr/cdp/novels/nenpunesi-i-pallatit-te-endrrave; Elsie, Kadare page |
| Kronikë në gur | Ismail Kadare | Novel | Albanian | Albania | Tirana: Naim Frashëri, 1971 | encyclopedia.com/arts/culture-magazines/kadare-ismail; Open Library |
| Gjenerali i ushtrisë së vdekur | Ismail Kadare | Novel | Albanian | Albania | Tirana: Naim Frashëri, 1963 | encyclopedia.com; Open Library |
| Prilli i thyer | Ismail Kadare | Novel | Albanian | Albania | Tirana: Naim Frashëri, 1980, in *Gjakftohtësia* | encyclopedia.com; Open Library; sq.wikipedia.org (WP) |
| Vargjet e lira | Migjeni (b. Shkodër) | Poetry, 35 poems | Albanian | Albania | Tirana, 1944 (a 1936 printing was banned) | Elsie, Migjeni page |
| Lahuta e Malcís | Gjergj Fishta (b. Fishtë, Zadrima) | Epic poem, 30 cantos | Albanian (Gheg) | Albania | Zadar 1905 and 1907 (first cantos); Shkodër 1937 (complete) | Elsie, Fishta page; books.openedition.org/ceup/1085 |
| Vallja e yjeve | Lasgush Poradeci (b. Pogradec) | Poetry | Albanian | Albania | Constanța, 1933, as *Vallja e yjve* (see D59) | Elsie, Poradeci page |
| Juvenilia | Ndre Mjeda (b. Shkodër) | Poetry | Albanian | Albania | Vienna, 1917 | Elsie, Mjeda page |
| Shkëlqimi dhe rënia e shokut Zylo | Dritëro Agolli (b. Menkulas, Devoll) | Novel (satire) | Albanian | Albania | Tirana, 1973 (serialised in *Hosteni*, 1972) | en.wikipedia.org (WP); kosovo-online.com/sq/mendimi-personal/gjysme-shekulli-e-shokut-zylo-22-5-2023 |
| I humburi | Fatos Kongoli | Novel | Albanian | Albania | Tirana, 1992 | oeaw.ac.at/resources/Record/993450109504498; complete-review.com/reviews/albania/kongoli.htm |
| Lum Lumi | Ali Podrimja (b. Gjakova) | Poetry | Albanian | Kosovo; classic (D58) | Prishtina: Rilindja, 1982 | aab-edu.net/?p=76363; en.wikipedia.org (WP) |
| Oh | Anton Pashku | Novel (called an "antinovel") | Albanian | Kosovo; classic (D58) | 1971 | ceeol.com/search/article-detail?id=172124; shejzat.com (Berishaj 2022) |
| Vdekja më vjen prej syve të tillë | Rexhep Qosja | Novel in 13 linked stories | Albanian | Kosovo (D60); classic (D58) | Prishtina: Rilindja, 1974 | euronews.al/en/?p=84099; eprints.unite.edu.mk/2046 |
| Free | Lea Ypi | Memoir | English | Diaspora | London: Allen Lane, 2021 | penguin.co.uk/books/320869; blogs.lse.ac.uk/europpblog/2022/06/05 |
| Il paese dove non si muore mai | Ornela Vorpsi (b. Tirana) | Novel | Italian | Diaspora | Turin: Einaudi, 2005 (a French translation appeared first, Actes Sud, 2004) | libraccio.it/libro/9788806170196; critiqueslibres.com; publishersweekly.com/978-1-56478-568-8 |

**Not confirmed:** the first-edition publishers of *Oh*, *I humburi* and *Zylo*, and Anton Pashku's birthplace. None of these is shown on the site.

## Owner decisions

All four accepted as recommended (owner, 2026-12-20: "Accept D58–D61").

| ID | Finding | Options | Recommendation and decision |
|----|---------|---------|----------------|
| D58 | The era tags are uneven. *Oh* (1971), *Vdekja…* (1974) and *Lum Lumi* (1982) are "contemporary", but *Zylo* (1973) is "classic" | (a) Define "contemporary" as after 1990 and retag those three as classic. The Contemporary shelf drops from 7 to 4 books (Kongoli, Ypi, Kapllani, Vorpsi), and Classics grows from 10 to 13. (b) Keep the tags as they are, as an editorial choice | **(a).** 1990 is the natural break in Albanian literature, and the rule is easy to explain and keep as the catalogue grows. **Accepted, applied:** the three are tagged classic; Classics 13 books, Contemporary 4 |
| D59 | Three titles first appeared under another title or spelling: *Nënpunësi i pallatit të ëndrrave* (1981), *Vallja e yjve*, *Bagëti e bujqësija*. *Lahuta e Malcís* keeps Fishta's spelling; the standard form is *Lahuta e Malësisë* | Keep the titles in today's use, or switch to first-edition forms | **Keep today's titles.** They are what readers search for and what current editions print, *Lahuta e Malcís* included. **Accepted:** no change |
| D60 | Rexhep Qosja was born in Vuthaj, Montenegro, but his career and literary identity are in Prishtina | Keep "Kosovo", or tag him otherwise | **Keep "Kosovo".** Literary histories place him there; the site shows no birthplaces. **Accepted:** no change |
| D61 | *A Short Border Handbook* is a translation, and its form is described both as a novel and as "part autobiography, part fiction" | Keep "Novel" and add nothing; or also credit the translator on the book page ("Translated by Anne-Marie Stanton-Ife"). Crediting adds a fact row and one key in each dictionary | **Keep "Novel" and credit the translator.** A translation without its translator is incomplete; the fact is verified. **Accepted, applied:** `translator` field; "Translated by" / "Përktheu" row after Original language, only for translations |

## Changelog

- 2026-12-20: Checked; two corrections applied; D58–D61 proposed.
- 2026-12-20: D58–D61 **accepted** and applied. No overflow from the translator row at 360–1440px in either language.
