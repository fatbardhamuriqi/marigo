> **Provenance:** compiled on 2026-12-18 by an AI research agent from public pages, shipped JS bundles, gallery write-ups and MDN/BCD data. Each observation is labelled **OBSERVED** or **INFERRED**. Two supplied references could not be fetched (noted inline). Verify before citing externally. Supports [immersive-direction.md](immersive-direction.md).

# Reference research: motion, 3D and editorial patterns for a literary bookstore

Compiled 2026-12-18. Research only, no code or dependency decisions.

**Labels**
- **OBSERVED**: seen in fetched HTML or JS, in a gallery listing (Awwwards, Siteinspire, Landing Love snippet), in a published write-up, or in official docs or data.
- **INFERRED**: deduced from class names, file names or general knowledge. It is not verified.

**Method.** Raw HTML was pulled with curl. For JS-heavy sites, the shipped JS chunks were downloaded and searched for library signatures such as `WebGLRenderer`, `@react-three/fiber`, `gsap` and `startViewTransition`. Gallery pages were read with WebFetch.

**What could not be fetched**
- The Landing Love page (HTTP 403). Only its search-result snippet was used.
- The Dribbble shot (bot challenge returned HTTP 202 with an empty body).
- Foam (Vercel checkpoint) and the Center for Fiction (Cloudflare).

---

## Part 1: Supplied references

### 1. Stripe Press: https://press.stripe.com/ (301 redirect to https://stripe.press/)

**Why it's memorable.** The catalogue is an interactive bookshelf of 3D books you can open and read inside. It treats the book as a physical object, not as a product thumbnail.

**Techniques (OBSERVED in HTML and JS)**
- **Stack**
  - Next.js with Turbopack chunks, plus styled-components 6.5.3.
  - **@react-three/fiber 9.7.0** (the renderer string is present in the bundle), so the 3D layer is three.js.
  - The string `"185"` appears and may be the three.js revision. This is INFERRED.
  - Bundle contains `GLTFLoader`, KTX2 and Draco loaders, `MeshPhysicalMaterial`, and SkinnedMesh/bone/morph-target code.
- **3D assets.** GLB models at `/3d/book.glb`, plus merch models (`tote_red.glb`, `socks.glb`, `hat_brown.glb`, `stickers.glb`, `patch.glb`). A KTX2 texture reference is also present.
  - Skinning or morph targets on the book model probably drive the page bending. This is INFERRED from the bone and morph code and the `LookInsideCreasePinHud` component name.
- **"Look inside" reader.** Component names include `LookInsideDragOpen`, `LookInsideDragClose`, `LookInsidePage`, `LookInsidePageBack`, `LookInsideControlBar__PageReadout` and `LookInsideCreasePinHud`. ARIA labels include "Open book: …", "Close book", "Previous page", "Next page" and "Copy a link to this page spread".
  - **Highlighter tool**, with "Yellow highlighter" and "Pink highlighter" swatches.
  - **Magnifier** ("Turn on magnifier").
- **Themes.** "Morning theme", "Noon theme" and "Night theme" (time-of-day themes rather than a plain light/dark switch).
- **Audio.** An audiobook play button per title ("Play the … audiobook").
- **Keyboard navigation.** Shortcuts `[B]ooks` and `[M]ultimedia` (`title="Key: b"`).
- **Accessible fallback.** `HomeKeyboardStops__Hidden` is a visually hidden list of every book ("Nomad Letters, by …, 8 of 21"), so the 3D shelf has a DOM alternative. "Return to shelf" link.
- **Scroll-driven CSS.** The JS feature-detects `CSS.supports("animation-timeline: scroll()")` and sets `animation-timeline: scroll(root block)` on a "surface band" element, so native CSS is used where supported.
- **Agents.** A "Guide for AI agents" link and an `llms.txt` reference.
- **Landing Love snippet (OBSERVED, search result only).** It "turns its catalogue into a browsable bookshop with 3D books and a shelf of spines."
- **Hover recreation.** Framer University recreates the earlier Stripe Press "shiny 3D book" hover. Its technique (OBSERVED in that write-up):
  - Six faces built with 3D transforms.
  - A linen texture overlay with overlay blending.
  - Text converted to SVG inside a mask, with a radial-gradient highlight that follows the cursor through parallax.
  - Tilt toward the cursor.
  - This is a CSS-3D approach, not WebGL.

**Principle to adapt.** Let the book behave as an object: pick it up, open it, read a real spread. Always provide a full DOM and keyboard twin of the 3D shelf.

For this client, a "look inside" of an untranslated or bilingual Albanian spread would show the language itself as the artefact.

### 2. Landing Love entry for Stripe Press: https://www.landing.love/sites/stripe-press-2/

- The page returned HTTP 403 to every fetch, so nothing could be read from it directly.
- **OBSERVED (search snippets).** The Landing Love entries for Stripe Press and Stripe Press "Tacit":
  - Stripe Press is described as "a browsable bookshop with 3D books and a shelf of spines".
  - Tacit is said to bring "the same editorial seriousness to the web that it does to print".
- **OBSERVED (Siteinspire).** Siteinspire separately lists Stripe Press and the microsite *Poor Charlie's Almanack* (stripe.press/poor-charlies-almanack) under Books & Literature.

**Principle to adapt.** A publisher can give a single flagship title its own microsite or long-form reading experience, alongside the shop.

### 3. Aardvark Book Club: https://www.aardvarkbookclub.com/

**Why it's memorable.** A playful, colourful subscription bookshop where browsing feels like unboxing. It won Awwwards **Site of the Day on 30 Aug 2026** (7.2/10; OBSERVED). The listing says it combines "editorial curation, custom 3D, and interactions that make every page feel like an unboxing".

**Techniques (OBSERVED in script tags and data attributes)**
- **Stack.** Webflow, with credits to the studio FUTURE THREE®.
- **Libraries**
  - Barba.js 2.10.3 with @barba/prefetch (page transitions).
  - GSAP 3.15.0 with ScrollTrigger, SplitText, CustomEase, InertiaPlugin and DrawSVGPlugin.
  - Lenis 1.3.17 (smooth scroll).
  - smooothy 0.0.35 (slider).
  - minisearch 7.1.2 (client-side search).
- **Interaction hooks (data attributes)**
  - `data-momentum-hover-target`: inertia hover, using InertiaPlugin.
  - `data-handwritten-text-inview`: an SVG handwriting draw-on when in view, using DrawSVG.
  - `data-canvas-matter-label-text`: benefit labels rendered into a canvas physics scene. The physics engine is INFERRED to be matter.js; no matter.js script tag was found, and it may be bundled elsewhere.
  - `data-genre-interaction-*`.
  - `data-books-slider-*`.
  - `data-check-contrast*`: automatic text contrast against the background.
  - `data-barba-update`.
- **Awwwards inspiration entry (OBSERVED).** "Scroll-driven 3D book reveal" is tagged scroll, 3d, animation and cta. The 3D technique (WebGL or CSS) was not confirmed.

**Principle to adapt.** Use small, tactile delights, such as hand-drawn annotations drawing themselves and labels that tumble with physics. Keep the product grid simple.

For this client, a handwritten Albanian marginal note (for example a translator's gloss) could draw itself beside a quote.

### 4. Sternberg Press: https://www.sternberg-press.com/

**Why it's memorable.** A Berlin art and theory publisher. Its catalogue reads like a typographic index, with author, title, subtitle, italic blurb and price.

**Techniques**
- **Stack (OBSERVED in source).** WordPress with WooCommerce 11.4.1 and jQuery.
  - Theme folder `/themes/sternberg/25/`.
  - Fonts `saintecolombe` (serif, with an italic) and `proto` (sans).
  - CSS includes `perspective: 300px`, `rotateY(10deg)` and `transform-origin: center right`, which suggests small CSS-3D book tilts.
- **Three.js scene in the theme's `main-no-color.js` (OBSERVED).**
  - Each book is a `THREE.BoxBufferGeometry(ratio*400, 400, 10)`.
  - The cover texture maps to the front and back faces. A "pages" texture maps to the three edges, which the code comments label "long side open", "top short side" and "bottom short side".
  - Lighting is `MeshLambertMaterial` with an ambient light and a spot light.
  - Books get random rotations.
  - `TrackballControls` plus `DragControls` let users drag books, and TWEEN animates their rotation.
- **Communication Arts write-up (OBSERVED; it may describe an earlier version).**
  - The front page is "a cloud of floating books" built with Three.js.
  - Each book has its own background colour taken from the cover and inverted.
  - On listing pages, books "slide in from the bottom as almost life-size objects" and shrink to grid size as you scroll.
  - The search icon morphs into the input field.
  - Credits: Knoth & Renner (design) and Systemantics (WordPress and WooCommerce setup).
- **Caveat.** Whether the 3D cloud still appears on today's homepage was not confirmed. The script is named `main-no-color.js` and the fetched homepage shows a list or grid.

**Principle to adapt.** The simplest convincing 3D book is a box: cover texture on the faces and a page-edge texture on the sides. You don't need a modelled GLB.

Pair it with a rigorous typographic index, with author first and title in italics.

### 5. Assouline: https://www.assouline.com/

**Why it's memorable.** Luxury coffee-table books sold as lifestyle objects. Books sit beside candles, bookends and games.

**Techniques (OBSERVED in source)**
- **Stack.** Shopify theme with Swiper (`vendor-swiper.js`), Algolia quick-search and recommendations, Klaviyo, and a sticky header with submenus.
- **Content.** Gift-led merchandising, with sections such as "FOR HER", "FOR HIM", "THE COLLECTOR'S EDIT", "The Art of the Game" and "CURATED FOR YOU".
- **Podcast carousel.** Series include "Classics", "Decisive Moment" and "Savoir-Faire".
- **Library Collection** of objects.
- **Motion.** Mostly conventional carousels. No WebGL found.

**Principle to adapt.** Curated edits (themed shelves) and audio conversations carry the brand more than effects do.

For this client: themed shelves such as "Exile & Return" or "Kanun", and short author or translator conversations.

### 6. Dribbble shot "Artbook – Bookstore Highlight Products": https://dribbble.com/shots/26508436-Artbook-Bookstore-Highlight-Products

- **OBSERVED.** The shot could not be fetched: a bot challenge returned HTTP 202 with an empty body, and the oEmbed endpoint returned 404. No search result describes it.
- **INFERRED from the title only.** It is a product-highlight layout for an art-book store. No specifics are claimed.
- **Principle.** Not assessable. Ask the owner for a screenshot if it matters.

### 7. Framer template "Bookish": https://www.framer.com/marketplace/templates/bookish/

**Why it's memorable.** "3D Interactive Book Library". The listing describes it as "a 3D book shelf for people who make books", with "a full-viewport stage, a floating pill nav, a slim side rail, and a curator panel that slides in behind the nav". It is "dark, editorial and deliberately restrained, so your cover art supplies the colour". All OBSERVED in the listing.
- Published 2 Oct 2026 at $50. Tags: Publishing, 3D, Bookstore, One Page.

**Techniques (OBSERVED in the demo at https://boookish.framer.website/)**
- Framer runtime with Framer's Motion chunk (`motion.*.mjs`).
- The shared-lib chunk bundles **three.js** (`THREE.WebGLRenderer`, `BoxGeometry`, `ExtrudeGeometry`, `MeshPhysicalMaterial`, `Raycaster`, `CanvasTexture`, `TextureLoader`).
- Noto Serif web font and a dark `rgb(43,43,41)` body background.
- Repeated marquee text ("BOOKISH / DESIGNED FOR THE LOVE OF BOOKS").
- **INFERRED.** The books are three.js boxes or extrusions with cover textures, picked with a raycaster.

**Principle to adapt.** A single full-viewport stage plus a slide-in curator panel. The bookseller's voice sits beside the objects, not below them.

---

## Part 2: Additional references

### 8. The Search for Work Happiness: https://www.findworkhappiness.com/

- **Why it's memorable.** A book's site where the book itself is a 3D object that turns as you scroll.
  - **OBSERVED (Awwwards inspiration).** "3D interactive book with scroll" (tags scroll, 3d, about) and a flipping-book chapter navigation ("Set of book-inspired UI").
- **Tech (OBSERVED in JS).** Nuxt, three.js (`WebGLRenderer`), GSAP with ScrollTrigger, and a baked glTF model `/3d/happiness-new-angle-web-nomods-prebake.gltf`.
- **Principle.** Bake the lighting into the book model's texture so it looks rich and stays cheap at runtime. Scrub its rotation from scroll.

### 9. Seasoned (by Koto): https://seasoned.koto.studio/

- **Why it's memorable.** OBSERVED (Awwwards inspiration): "Book transition" tagged book, editorial, vintage, 3d, rotation. The search summary describes it as a 3D rotation with a page-flip effect.
- **Tech (OBSERVED in the bundle).** WordPress, GSAP with ScrollTrigger, Barba.js, and CSS `rotateY` and `perspective`.
  - **INFERRED.** The book is CSS 3D, not WebGL.
- **Principle.** A page transition that turns a page. Navigating between sections feels like leafing through a book.

### 10. UNESCO Stolen Objects Museum: https://museum.unesco.org

- **Why it's memorable.** Awwwards SOTD on 14 Jan 2026 (OBSERVED). It "make[s] absence visible": stolen cultural objects sit in a generative, baobab-shaped 3D structure.
- **Techniques (OBSERVED in the Awwwards write-up)**
  - Scroll-driven exploration.
  - Filters build personal galleries by region, category, date and material.
  - When you select an object, "the camera reframes and the background softens", and the experience moves "from real-time 3D into a 2D editorial layout". In their words, "the interface … emerges from it".
  - Studio: makemepulse.
- **Tech (OBSERVED).** Nuxt.js, Tailwind, TypeScript, WebGL with NanoGL (their own engine), Blender, Cinema 4D and WebXR.
- **Principle.** A 3D overview resolves into a calm editorial page. Very relevant to a literature with a history of suppression, censorship and exile. A "shelf of absent books" is a possible narrative.

### 11. Whole Earth Index: https://wholeearth.info/

- **Why it's memorable.** A near-complete archive of the Whole Earth publications, presented as a browsable index.
- **Techniques (OBSERVED).**
  - Six numbered series (① to ⑥), each with a description and a chronological list of issue cards labelled by season and year.
  - Each issue has its own page under `/p/`.
  - Next.js (pages router).
  - The reading UI was not captured.
- **Principle.** An index that is beautiful in its own right. For this client: a chronological index of Albanian literature by era (Rilindja, the interwar years, socialist realism, dissidence, diaspora).

### 12. James Joyce Tower & Museum: https://joycetower.ie/

- **Why it's memorable.** A literary museum that frames the building as "the setting for the opening of *Ulysses*". It tells the story through artefacts, such as a numbered 1922 first edition and a cabin trunk, and has a "Start your Ulysses Journey" call to action. OBSERVED.
- **Tech (OBSERVED in `main.min.js`)**
  - **Swup** page transitions, with `native` mode using `document.startViewTransition` when available.
  - **GSAP** with ScrollTrigger, SplitText and Flip.
  - **Embla** carousels with pause control.
  - Plausible analytics.
- **Principle.** Literature told through objects and places: first editions, manuscripts, the author's room.

  Swup with native View Transitions is a good progressive-enhancement model.

### 13. Cristóbal Balenciaga Museum: https://x.cristobalbalenciagamuseoa.com/en

- **Why it's memorable.** Awwwards SOTD on 8 Jul 2021 (OBSERVED). Studios: Koalition and LIN3S.
- **Tags (OBSERVED).** Fashion, Horizontal Layout, Scrolling, Gallery, Storytelling, Interaction Design, Next.js, React.
  - The site itself did not respond to curl.
- **Principle.** Horizontal, timeline-like storytelling for a single figure's life and work. This could work as a per-author long-read.

### 14. Hearst Exhibit 2026: https://www.hollywoodexhibit2026.com

- **Why it's memorable.** Awwwards SOTD on 2 Aug 2026 (OBSERVED). A magazine photography exhibition (ELLE and Esquire, 40 years).
- **Tags (OBSERVED).** Magazine, Typography, Gallery, Microinteractions, WebGL, GSAP, Vercel.
  - The HTML is Next.js and contains `clip-path` rules.
  - **INFERRED.** Clip-path image reveals.
- **Principle.** Editorial image reveals driven by clip-path. They are cheap, accessible and work without WebGL.

### 15. PP Neue Montreal (type specimen): https://neuemontreal.com/

- **Why it's memorable.** Awwwards SOTD on 13 Jul 2026 (OBSERVED). A typeface presented as "a journey in time".
- **Tags (OBSERVED).** Experimental, Animation, Fullscreen, Motion, Framer.
  - The HTML references Lenis and Framer.
  - Palette: #D82F2F and #1A1A1A.
- **Principle.** Typography as the main character. Albanian's ë and ç and its digraphs (dh, gj, ll, nj, rr, sh, th, xh, zh) could be the subject of a type-led moment. **INFERRED idea.**

### 16. The European Review of Books: https://europeanreviewofbooks.com/

- **Why it's memorable.** A literary magazine of European writing in translation, with idiosyncratic taxonomy: "Library", "Motifs", "Top Pearls" and "Current Preoccupations". OBSERVED.
- **Details (OBSERVED).**
  - WordPress with WooCommerce.
  - Fonts: Bookmania, Lektorat Text and Cardo.
  - French guillemets in the standfirsts.
  - Mixed-language titles.
  - Little motion.
- **Principle.** Translation-forward editorial structure. Credit the translator as prominently as the author, and use curated "motifs" as a way to browse.

### 17. Foam Talent 2021 Digital Exhibition

- **Why it's memorable.** OBSERVED (Awwwards "Immersive WebGL Exhibitions" collection): it "uses page layouts and image-reveal animations uniquely tailored to each artist's body of work".
- **Tech (OBSERVED).** React and Framer Motion.
- **Live URL.** Not verified (foam.org returned a Vercel checkpoint).
- **Principle.** Give each featured author a bespoke reveal or layout variant within one system.

### 18. Fundação José Saramago: https://www.josesaramago.org/

- **What it is.** An author foundation's site.
- **Tech (OBSERVED).** WordPress with WooCommerce, TranslatePress (multilingual), and Barba.js (`data-barba="container"`, `namespace="homepage"`). The bundle also uses `clip-path` and a GSAP-style Flip.
  - **INFERRED.** "Flip" here may not be GSAP's plugin.
- **Principle.** A single-author institution combining a bookshop, events and multilingual content. A useful model for author spotlights.

### 19. Monolith Studio "Book Experience": https://monolithstudio.com/book-experience

- **What it is.** OBSERVED (Awwwards inspiration): tagged tabs, integration, webflow, interaction, sticky. No further detail was verified.
- **Principle.** A sticky book with tabbed content, where the object stays pinned while details change. **INFERRED** from the tags.

### 20. archivio-uno: https://archivio-uno.com/ (magazine archive, via Siteinspire)

- **Tech (OBSERVED).** SvelteKit (`_app/immutable`) with a `StippleImage` component (stippled or halftone image rendering), a clock element and Tailwind-style classes.
  - The visible text was not captured.
- **Principle.** Halftone or stipple treatment of archival covers. It suits old Albanian editions and reproduction-quality scans. **INFERRED.**

---

## Part 3: Technical facts (as of Dec 2026)

### Scroll-driven animations (`animation-timeline: scroll()` / `view()`)

Source: MDN browser-compat-data 8.1.14 (timestamp 2026-12-17) and the MDN Firefox release notes.

| Browser | Since |
| --- | --- |
| Chrome / Edge | 115 (Jul 2023) |
| Safari (macOS and iOS) | 26 (Sep 2025) |
| Firefox | 159 (27 Oct 2026). Release notes: "Scroll-driven animations are now enabled by default." |

- The same versions apply to `animation-range`, `view-timeline`, `scroll-timeline`, `ScrollTimeline` and `ViewTimeline`.
- This makes scroll-driven animations **Baseline newly available (Oct 2026)**, per the web.dev monthly round-up and InfoQ search results.
- **Caveat (from a search summary, not independently verified).** Firefox 159 needs a non-zero `animation-duration` for scroll timelines to apply.
- **Advice.** Still feature-detect, as Stripe Press does with `CSS.supports("animation-timeline: scroll()")`. Users on older Safari (before 26) and Firefox (before 159) remain.

### View Transitions (from BCD 8.1.14 and MDN release notes)

| Feature | Chrome/Edge | Safari | Firefox |
| --- | --- | --- | --- |
| Same-document `document.startViewTransition()`, `view-transition-name` | 111 | 18 | 144 (14 Oct 2025) |
| `view-transition-class` | 125 | 18.2 | 144 |
| Transition types (`startViewTransition({types})`, `ViewTransition.types`, `:active-view-transition-type()`) | 125 | 18.2 | 147 (13 Jan 2026; SPA types only at first) |
| Cross-document (`@view-transition { navigation: auto }`, `types` descriptor, `pageswap` and `pagereveal`) | 126 | 18.2 | **162 (8 Dec 2026)**: "Cross-document view transitions are now supported" |

- Same-document view transitions became Baseline in Oct 2025 (web.dev).
- With Firefox 162, cross-document view transitions are now in all three engines. Firefox 162 is BCD's "current" release, so it reached users very recently.
- Treat view transitions as progressive enhancement.

### Bundle sizes (min + gzip)

Two measurement methods were used:
- **(a) bundlephobia API, whole entry point.** This counts the full barrel import, includes dependencies and excludes peer dependencies. It is an upper bound, because tree-shaking reduces real cost.
- **(b) My own `gzip -9` of the official CDN `.min.js` builds.**

| Package | Version | Size (gzip) | Notes |
| --- | --- | --- | --- |
| motion (whole package) | 15.0.3 | ~71.8 KB (a) | Barrel import. Real apps tree-shake. |
| motion/react `motion` component | n/a | **~33 KB** | Motion docs |
| motion/react `m` + `LazyMotion` | n/a | **just over 5 KB** initial, +24 KB with `domAnimation` or +38 KB with `domMax` (lazy-loadable) | Motion docs, "Reduce bundle size", Rollup figures; Webpack is slightly larger |
| motion `useAnimate` | n/a | mini 3.3 KB, hybrid 23 KB | Motion docs |
| framer-motion (legacy name) | 15.0.3 | ~88.3 KB (a) | |
| gsap core | 3.15.1 | **~28 KB** (b: 73.4 KB min to 28.5 KB gz). Bundlephobia: 27.4 KB. | |
| gsap ScrollTrigger | 3.15.1 | **~18 KB** (b: 44.7 KB min) | |
| gsap SplitText | 3.15.1 | ~3.7 KB (b) | |
| gsap Flip | 3.15.1 | ~9.7 KB (b) | |
| gsap core + ScrollTrigger | n/a | **≈46 KB** | |
| lenis | 1.3.31 | **~6.3 KB** (a and b agree) | |
| three | 0.187.0 | **~186 KB** (a). CDN build: `three.core.min.js` 105 KB plus `three.module.min.js` 89 KB, about 195 KB total (b). | ES modules, so partly tree-shakeable. Real scenes usually ship less, but tens of KB at minimum plus GLB, KTX2 and texture assets. |
| @react-three/fiber | 9.8.2 | **~57.7 KB** (a) | Excludes peer react and three |
| @react-three/drei | 10.7.9 | ~521 KB (a) for the whole barrel | **Tree-shakeable**: import only the helpers you use (for example `useGLTF`, `Environment`). The barrel figure is not representative. |

**Rough budget for a three.js and R3F feature.** Roughly 57.7 + 185.7 + 33 KB ≈ **275 KB** gzip of JS before assets, counting R3F, three and the full motion component together. That total includes framework overhead. INFERRED arithmetic from the table above.

### GSAP licensing (OBSERVED)

- **Acquisition.** Webflow acquired GreenSock in **October 2024**. Axios reported it on 15 Oct 2024.
- **Free release.** GSAP became **100% free**, including the former Club plugins (SplitText, MorphSVG and others), under the GSAP "Standard License", **effective 30 Apr 2025**. Since 3.13 all plugins ship in the public `gsap` npm package.
- **Commercial use.** It is explicitly covered.
- **Restrictions**
  - You may not use GSAP in no-code visual animation builders that compete with Webflow without written consent.
  - You may not reverse-engineer GSAP to build competing products.
  - You must keep proprietary notices.
  - AI-generated code is explicitly not a prohibited use.
- **Pricing page.** gsap.com/pricing says "100% free for all users, thanks to Webflow's support".
- **Project note.** Under the project's own rules, adding gsap or any other package still needs owner approval and an ADR. Being free does not change that.

---

## Sources

- Stripe Press: https://stripe.press/ (HTML and JS chunks inspected). Framer University recreation: https://framer.university/resources/3d-shiny-book-interaction-in-framer
- Landing Love search results: https://www.landing.love/sites/stripe-press-2/ and https://www.landing.love/sites/stripe-tacit/ (403 on fetch)
- Aardvark: https://www.aardvarkbookclub.com/, https://www.awwwards.com/sites/aardvark-book-club and https://www.awwwards.com/inspiration/scroll-driven-3d-book-reveal-aardvark-book-club
- Sternberg: https://www.sternberg-press.com/ (theme JS and CSS) and https://www.commarts.com/webpicks/sternberg-press
- Assouline: https://www.assouline.com/
- Bookish: https://www.framer.com/marketplace/templates/bookish/ and https://boookish.framer.website/
- Siteinspire Books & Literature: https://www.siteinspire.com/websites/category/books-and-literature
- Awwwards entries:
  - https://www.awwwards.com/inspiration/3d-interactive-book-with-scroll-the-search-for-work-happiness
  - https://www.awwwards.com/inspiration/book-transition-seasoned
  - https://www.awwwards.com/inspiration/book-experiene-monolith-studio
  - https://www.awwwards.com/sites/unesco-stolen-objects-museum
  - https://www.awwwards.com/unesco-virtual-museum-of-stolen-cultural-objects.html
  - https://www.awwwards.com/sites/cristobal-balenciaga-museum
  - https://www.awwwards.com/sites/hearst-exhibit-2026
  - https://www.awwwards.com/sites/pp-neue-montreal
  - https://www.awwwards.com/immersive-webgl-virtual-gallery-exhibition-collection.html
- Browser support:
  - MDN BCD 8.1.14: https://unpkg.com/@mdn/browser-compat-data/data.json
  - https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/159
  - https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162
  - https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/147
  - https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available
- Sizes:
  - https://bundlephobia.com/api/size?package=<name>
  - https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/
  - https://cdn.jsdelivr.net/npm/three@0.187.0/build/
  - https://motion.dev/docs/react-reduce-bundle-size
- GSAP: https://gsap.com/pricing/, https://gsap.com/standard-license/, https://webflow.com/blog/gsap-becomes-free and https://www.axios.com/pro/media-deals/2024/10/15/webflow-gsap-animation-websites
