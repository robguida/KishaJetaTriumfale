# Style notes: Kisha Jeta Triumfale look-and-feel board v1

Board: `design/look-and-feel-v1.html` (one self-contained page). Built on brand direction v2 (`design/brand-direction.md`). Every Albanian word comes from `design/copy-deck.md`.

## 1. Palette

**Sign colors (both modes)**

| Token | Hex | Where used |
|---|---|---|
| `--sign-black` | `#141210` | Header bar, hero, footer, emblem tile |
| `--sign-white` | `#FFFFFF` | Text and icons on black |
| `--on-black-muted` | `#B0A89F` | "SARANDË" line, small print on black |
| `--cross-red` | `#C81A1F` | The cross, red buttons, red rules |
| `--book-rust` | `#A3502A` | The book, eyebrows, small rules, bottom band of hero and footer |

**Light mode:** bg `#FAF8F5` · surface `#FFFFFF` · surface-alt `#F1ECE6` · text `#1A1714` · muted `#5C554E` · primary `#C81A1F` · primary-hover `#9E1418` · link `#C81A1F` · accent / accent-ink `#A3502A` · btn-text `#FFFFFF` · border `#E3DCD3` (decoration only) · input-border `#8A8178` · focus `#C81A1F`.

**Dark mode:** bg `#121110` · surface `#1C1A18` · surface-alt `#27241F` · text `#F5F2EE` · muted `#B0A89F` · primary `#D42A2F` · primary-hover `#BE1E24` (darker, not lighter) · link `#F26B6B` · accent / accent-ink `#D9824F` · btn-text `#FFFFFF` · border `#3A3530` (also the line under the header) · input-border `#7A7168` · focus `#F26B6B`.

**Imagery only (never text, buttons, links or page backgrounds):** sea `#1E4A55`, sea-light `#8DB8BF`.

**Proportion:** 60% warm neutrals · 25% sign black · 10% red · 5% rust. If a screen looks more than about 10% red, cut red.

All contrast ratios on the board were re-computed with the WCAG 2.x formula and match the brand direction (for example: white on cross red 5.8:1, red link on light page 5.5:1, rust text on light page 5.3:1).

## 2. Fonts

| Role | Font | Weights |
|---|---|---|
| Headings, nav, buttons, eyebrows, wordmark | Oswald | 500, 600, 700 |
| Body | Source Sans 3 | 400, 600 |
| Bible verses only (board). On the site: footer tagline only (9.6) | Cormorant Garamond | 500 italic |

Embed (Google Fonts only):
`https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Source+Sans+3:wght@400;600&family=Cormorant+Garamond:ital,wght@1,500&display=swap`

Page is `<html lang="sq">` so the browser turns ë into Ë correctly when it uppercases. The board has a capitals test line to check this.

## 3. What the sign drove

1. **The header IS the sign:** a black bar with white bold condensed capitals, in light and dark mode.
2. **The colors:** black, white, cross red and book rust. Nothing else in the interface.
3. **The font:** Oswald, the closest Google match to the sign's tall condensed letters.
4. **Square-ish corners (4px):** the sign is a hard-edged box. No pill buttons.
5. **The rust band** at the bottom of the hero and footer closes the black panel like the sign's frame.
6. **The emblem stand-in:** dove, red cross, open rust book, hand-drawn, labeled `[Vendi për emblemën]`. Checked against the church's indoor banner: the dove is small and sits up and to the left of the cross, so the stand-in dove was shrunk a little and moved left. The 128px version carries "BIBLA" on the book, as the banner does.
7. **Not taken from the sign:** the VUSH logo on the right. It belongs to another organization and is not drawn anywhere. The sign photo itself (a Street View capture with a Google watermark) is stored only as a reference at `design/reference/sign.png` and is never used on a page. This folder is kept local only (gitignored) because the photo is a Google Street View capture; it is never committed or published.

## 4. What we borrowed from mstar.org (structure and rhythm only)

Nothing visual was copied: no text, logo, photos or colors. We borrowed only the shape of the page:

1. Confident uppercase headlines with short lines. Why: fast to read, matches the sign.
2. Service time and a visit button right in the hero. Why: the two things a first-time visitor needs.
3. A short rule under section headings. Why: a clear start to each section.
4. A header with one clear call-to-action button. Why: one obvious next step.
5. Alternating section bands and generous spacing (96px desktop, 64px phone). Why: long pages feel calm.

## 5. The church's photos (supplied, NOT on the board)

The six Facebook photos in `design/` show identifiable people, including many children. They are kept out of the board because the board gets published as a preview. Treatment each would get on the real site (section 9 shows where the concept site now uses them):

| Photo | Shows | Treatment |
|---|---|---|
| Hillside view over Sarandë bay | Town and sea, no people | B (Ionian duotone) or C. The best hero / mood-strip candidate, and the only one without people |
| Group on the beach with certificates | Adults and children | C (natural) |
| Baptism in the sea | Three adults, faces visible | C (natural) |
| Kids holding gift boxes, selfie | Many children, one adult close-up | C (natural). The boxes carry another charity's branding |
| Kids group in the hall | Many children | C (natural) |
| Christmas meal | Adults; the church banner (dove, cross, "BIBLA") behind them | C (natural). A TV in the frame shows a celebrity image, so crop it out or skip this one |

Treatment A (black and white + dark shade) is for banners with text on top. It may be used on a people photo only when text must sit over it.

## 6. Changes from the brand direction (and why)

1. **Nav has six items, not seven.** The copy deck's board nav (16.6) leaves out "Na vizitoni". The copy deck wins on wording.
2. **Type samples H2 and H3** use the deck's type-specimen strings ("Bashkohuni me ne në adhurim", "Mikpritje e ngrohtë"), not the brand direction's.
3. **Secondary button says "Rreth nesh", not "Shikoni online".** We do not yet know if the church streams.
4. **Header button is 44px tall, not 40px**, to meet the 44px touch minimum.
5. **Mood words:** the board shows the deck's five Albanian mood words. The brand direction's English intent words (clear, steady, warm, hopeful) are kept as a note.
6. **The sign tagline is shown on the board** (not on the site since KJT-SI-004), marked `[verify]`, using the deck's reading. It is not shown as `[AL needed]`.
7. **Sea strip label** uses the deck strings `[Foto]` and "Sarandë, buzë Detit Jon" instead of a new Albanian label.
8. **Emblem label** uses the deck's `[Vendi për emblemën]` instead of the English "Emblem placeholder".
9. **On phones the hero shade runs top to bottom** (65% to 88%), because the text spans the full width there and the left-to-right fade would leave the right side too light.
10. **Board section labels** show the deck's Albanian label small above each English label.

## 7. Still needed in Albanian

- None. The phone menu button's spoken label is **Menyja** ("Menu"), copy deck 16.11. The button's open or closed state is read out from `aria-expanded`, so the label does not change.

## 8. Open questions for Rob

1. **Photos of members:** settled for the concept (2026-10-23): Rob has permission and the concept is not public. Launch note only: before the real site goes public, the church confirms it may show the children's faces (copy deck 18.6).
2. **Emblem art:** can the church send the original dove-cross-book artwork, or a clear photo of the banner? Until then the site uses the stand-in.
3. **The sea:** keep the Ionian duotone (Treatment B) for Sarandë landscape photos, or stay strictly black, white, red and rust? Still open; see 9.3.
4. **VUSH and the tagline:** the VUSH line is shown as plain text in the `#vush` section of the one page, marked [verify] (copy deck 18.7). The sign tagline is no longer on the site; its reading is still [verify] in case it returns.

## 9. Concept site (site/), tickets KJT-SK-002 and KJT-SI-004

The concept was built in KJT-SK-002 as 7 pages. **KJT-SI-004 (2026-11-12) simplified it to ONE scrolling page per language** (3 pages: `site/index.html`, `site/geg/index.html`, `site/en/index.html`). Real text today: the Sunday service at 10:00, English translation "usually" (copy deck 18.1, 18.2), and the pastor bio (copy deck 21). Unknown sections are gibberish slots with a visible flag (9.8). Notes below that mention other pages (About, Kontakt, Planifikoni vizitën, Ngjarjet, Shërbesat, Predikimet) or forms describe the retired build; the current build is described in 9.8.

### 9.1 Example data (swap for real values)

This table is the one list of every example value. It applies to every language version (3 published today; the 10 held languages get it before they are published). To change a value: edit the same key in the 3 live strings files in `tools/strings/` (`sq.json`, `sq-x-geg.json`, `en.json`); the 10 held files are updated from the final text before publishing. Then update `copy-deck.md` (sections 18.4 / 18.5 / 19.3.6), then rebuild (see 9.6). Do not hand-edit the built pages in `site/`.

| What | Example value now | Copy-deck key(s) | Where it shows |
|---|---|---|---|
| Street | Lagjja nr. 1 (Albanian on every non-Albanian page too, `lang="sq"`) | loc.address | The page's Address section (`#adresa`), Contact section (`#kontakt`) and footer, in each of the 3 published languages |
| Town + postcode | Sarandë 9701, Shqipëri (Tosk) / Shqipni (Gheg) / Albania | loc.city | Same places, plus the map stand-in label |
| Phone | +355 69 000 0000 (plain text, no `tel:` link) | loc.phone | Contact section and footer |
| Email | info@example.com (plain text, no `mailto:`) | loc.email | Contact section and footer |
| "These are examples" note | contact.example_note | contact.example_note | Address and Contact sections. Delete it when real values arrive |
| Leader cards | retired with the About page (KJT-SI-004); the pastor now has his own section with real text | none | none |
| Directions link | `https://www.google.com/maps/search/?api=1&query=Sarand%C3%AB%2C%20Albania` (the town, no pin) | none (copy deck 18.4.4) | "Merrni udhëzime" button in the Address section. Point it at the real pin later |
| Map | Drawn stand-in (`<div class="map-standin">`), labelled [Harta] | img.map | Address section. No map script or embed |

When real values arrive, a real phone may become a `tel:` link and a real email a `mailto:` link. Today they stay plain text on purpose.

### 9.2 Photos now used

Copies only, in `site/assets/img/` with short names. The originals in `design/` are untouched (same SHA-256). No file is edited, re-encoded or cropped: every crop is CSS.

**KJT-SI-004: only two photos are used now** (the bay hero and the shared meal beside History). The other four copies stay in `site/assets/img/`, unused; their rows below are kept for history and in case a section returns. The pastor has no photo: a placeholder tile (9.8).

| File | Original | Used on | Treatment |
|---|---|---|---|
| sarande-bay.jpg | 586343070_…_n.jpg | **In use:** hero (`#ballina`; loads first, not lazy) | A (grayscale + shade 65% to 88% under the text) |
| shared-meal.jpg | 615153899_…_n.jpg | **In use:** History section (`#historia`), beside the text | C, frame starts below the TV (top 38% cut), BIBLA banner kept |
| baptism.jpg | 544936426_…_n.jpg | Unused (was About and Events banners) | A |
| kids-group.jpg | 614665557_…_n.jpg | Unused (was Ministries and Plan Your Visit banners, "Fëmijët" card) | A / C |
| beach-group.jpg | 544474297_…_n.jpg | Unused (was Welcome and Events photo row) | C, cropped tight on the group (sunbathers and the restaurant sign are out of frame) |
| gift-boxes.jpg | 605329894_…_n.jpg | Unused (was Events photo row) | C, upper part only: the selfie face and the thumb are out of frame; cropped alt text used |

1. **Crop method (Treatment C):** each photo sits in a fixed-ratio frame (`.photo-frame`, 4:3, or 16:9 for gift-boxes). A `.crop-<name>` rule sizes and shifts the image so a chosen rectangle of the original fills the frame. The rectangle, in original pixels: beach x360 y930 w1180 · baptism x403 y382 w1548 · meal x0 y615 w1200 · kids x314 y0 w1004 · gifts x520 y0 w1270. The rule is `width = image width / rect width`, `left = -x / rect width`, `top = -y / rect height`.
2. **The hero (Treatment A)** uses `object-fit: cover` with a focal point (`.pos-bay`). shared-meal and beach-group are never used as banners: a wide banner cannot keep the TV or the sunbathers out at every screen width.
3. **Every image** has alt text from copy deck 18.6 / 19.3.13 (Tosk, Gheg or English to match the page; keys photo1-6.alt and .caption; only photo1 and photo4 are in use), width and height, `decoding="async"`, and `loading="lazy"` except the hero. Only photo4 (shared meal) shows a caption (from 18.6); the hero has none.
4. **The pastor** uses a plain placeholder tile (9.8), not a photo, so no face is tied to a name.
5. **Page weight:** the six photos total about 2.1 MB as supplied. That is fine for a concept. For launch, export web-sized copies.

### 9.3 Treatment B (sea tint): still optional, not used

The class `.fx-sea` stays in `style.css` but no page uses it. It was tried on the home hero: under the 65% or more shade that the text needs, the tint turns the bay into a muddy dark teal and adds nothing. To try it again, add `fx-sea` to `<div class="hero-media fx-a-photo">` on `index.html`. Only on the Sarandë bay photo; never on people. Rob decides.

### 9.4 Concept ribbon: how to remove it

1. One element on the page, the first thing after the skip link: `<section class="concept-ribbon" aria-label="Njoftim">` (EN: "Notice"). Gheg text: "Propozim dizajni · Kjo nuk âsht faqja zyrtare e kishës." (copy deck 19.3.3).
2. All its styles sit under the one class `.concept-ribbon` in `style.css` (block "CONCEPT RIBBON").
3. **To remove:** set the single `showConceptRibbon` flag in `tools/strings/languages.json` to `false` and rebuild (1 page × 3 published languages = 3 pages today). The CSS block can then be deleted too. Nothing else depends on it. The phone menu reads the header's position when it opens, so it works with or without the ribbon.
4. Text from copy deck 18.3. On phones the short line shows; screen readers always hear the full sentence. It cannot be dismissed (18.3.3).

### 9.5 Other concept changes

*Items 1 to 6 describe the 7-page build. RETIRED in KJT-SI-004 where they mention other pages, forms, sermons, events or the welcome band; see 9.8.*

1. The "Në ndërtim" notices are gone (18.5.4). The sample forms are gone too (KJT-SI-004: no forms on the site).
2. RETIRED: unknown facts used to show as one calm sentence plus a small muted flag "[Për t'u konfirmuar me kishën]". **Now** an unknown section is a lorem placeholder block with its own `ph.flag` line ("Tekst i përkohshëm — do të zëvendësohet"; see 9.8 item 4). `[verify]` keeps its dashed tag, today only on the VUSH line.
3. Sermons: there are no messages yet, so the page and the home section show "Mesazhi i fundit" with sermons.empty, the streaming note and the Facebook link. The empty Watch / Listen buttons, the six bracketed past-message cards and the filter chips were removed.
4. Events: the real "Shërbesa e së dielës" event comes first, then events.empty and events.empty_more. The month placeholder and the bracketed event cards were removed.
5. English translation (history; the callouts and the banner are RETIRED). **Now** it shows in four places: the hero line and the footer (trans.short), the times card row "Gjuha" (service.lang), and FAQ q5 (shown first and open, no flag). The callout on Shërbesat and Planifikoni vizitën and the English band under the hero are gone.
6. Language links point at real `.html` files with relative paths, and section links are `#` jumps, so the site opens by double-clicking `site/index.html`.

### 9.6 Languages and how to rebuild (copy deck section 19)

1. **One page per language (`index.html` in each folder), in dropdown order. 13 are defined; only the first 3 are published today (`"published": false` on the other 10 means no pages and no menu item; Rob: "Yes show only Tosk, Gheg and English."):**

| Version | Folder | `lang` / `hreflang` | Strings file |
|---|---|---|---|
| Tosk (standard Albanian), the default | `site/` | `sq` | `tools/strings/sq.json` |
| Gheg (moderate written Gheg) | `site/geg/` | `sq-x-geg` | `tools/strings/sq-x-geg.json` |
| English | `site/en/` | `en` | `tools/strings/en.json` |
| Polish | `site/pl/` | `pl` | `tools/strings/pl.json` |
| Czech | `site/cs/` | `cs` | `tools/strings/cs.json` |
| Italian | `site/it/` | `it` | `tools/strings/it.json` |
| German | `site/de/` | `de` | `tools/strings/de.json` |
| Greek | `site/el/` | `el` | `tools/strings/el.json` |
| Serbian (Latin script) | `site/sr/` | `sr-Latn` | `tools/strings/sr-Latn.json` |
| Macedonian (Cyrillic) | `site/mk/` | `mk` | `tools/strings/mk.json` |
| Swedish | `site/sv/` | `sv` | `tools/strings/sv.json` |
| Norwegian (Bokmål) | `site/no/` | `nb` | `tools/strings/nb.json` |
| Danish | `site/da/` | `da` | `tools/strings/da.json` |

    The last 10 are **held** (`"published": false`): their strings files stay untouched in `tools/strings/`, with no pages built. They still carry the OLD 7-page keys and lack the KJT-SI-004 keys (copy deck 21). Translation and native checks are held until the site text is final; then the 10 files are updated from the final text before publishing. They are software-assisted translations, independently reviewed, not yet checked by a native speaker (`"nativeReviewed": false`). Their text is only in the strings files (copy deck 19.2a). Once published, the page of each shows a small review notice (keys `review.notice`, `review.link`) with a link to the Tosk page, until `nativeReviewed` is set to `true`.
    Page counts: 1 × 3 = 3 pages built today; 13 if all 13 were published. (The live preview at jeta.church still serves the old 21-page build until a redeploy, which waits for Rob's go.)

    **Fonts and Greek (added 2026-10-28):**
    - Oswald (headings) and Cormorant Garamond (italic serif) have no Greek letters. The serif is now used only for the footer tagline (`.foot-brand .tagline`); there is no Bible verse on the site. Fallbacks, second in the font stacks in `site/assets/style.css`: **Fira Sans Extra Condensed** for headings and **EB Garamond** italic for the footer tagline (both Google Fonts, added to the font link in `tools/build-site.js` only when a published language needs them). Source Sans 3 (body) covers Greek, Cyrillic and Latin Extended.
    - **Greek headings are not uppercased.** Capitals drop Greek accents. CSS uses `--upper`: `none` under `:lang(el)`, `uppercase` elsewhere (an element with its own non-Greek `lang` still uppercases).
    - **Long words hyphenate** in headings, buttons and the lead line (`hyphens:auto`, minimum word length 10), for German, Swedish, Norwegian and similar.

2. **Head:** each page has one `<link rel="alternate">` per published language (3 codes today) plus `x-default` pointing at the root (Tosk) page. All relative.
3. **Language dropdown** (a `<details>`/`<summary>`): the button shows a globe, "Gjuha:" (or "Language:" on English pages, key `lang.label`) and the current language's name. It opens a list of the published languages (3 today) by their own full names, in `languages.json` order. Each entry goes to that language's page. The current one has `aria-current="true"` and a tick. Screen readers hear each name in its own `lang`. The list's label is `lang.group_label` ("Zgjidhni gjuhën" / "Choose language"). Names live in `tools/strings/languages.json`. The old TOSK/GEG/EN short labels and the separators are retired.
4. **Gheg pages:** no special `lang` tags now. The Bible verse and the sign tagline that used to carry `lang="sq"` are retired. The footer tagline is in Gheg in the Gheg strings file. The church name, VUSH name and example street stay as written.
5. **Rebuild:** `node tools/build-site.js` from the repo root (Node 18+, no packages). It writes one page per published language (3 today; 13 if all 13 were published) and removes the 6 old inner pages if they are still on disk; `site/assets/` is hand-maintained and not touched. A key missing from any strings file stops the build and lists the key. There is no `[AL needed]` placeholder any more.
    **Build safety:**
    - An output folder given on the command line must be `site/` or look like a build root (missing, empty, or holding a generated `index.html`). Anything else stops with "BUILD REFUSED" and nothing is touched.
    - A folder of an unpublished language is deleted only if it holds nothing but generated pages. Otherwise it is left in place, reported, and the build exits 1.
    - Any folder or retired page that cannot be removed makes the build exit 1.
6. **Checks after a build:** `node tools/checks/linkcheck.js` (links, images, every language version, dropdown entries and alternates; now also the 3-page structure, the 10 sections, the jump links, the placeholders, no forms and no stale pages. Placeholders: 8 blocks expected per page (history, faith as one block, VUSH, club, 4 FAQ answers), each with its own flag and screen-reader note) and `node --experimental-websocket tools/checks/cdp-check.js` (headless Chrome, 360 / 1280 px, light and dark, every published language; set `CHROME_PATH` if Chrome is elsewhere; Node 22+ needs no flag). Both read the language list and skip entries with `"published": false`, so they cover any number of published languages.

### 9.7 How to add a language

1. Copy `tools/strings/en.json` to a new file (for example `xx.json`) and translate every value. Every key must be there, including `lang.label` and `lang.group_label`.
2. Add one entry to `versions` in `tools/strings/languages.json`: `code` (language tag, used for `lang` and `hreflang`), `dir` (folder under `site/`; the first entry stays `""`), `full` (the language's name in that language), `strings` (the file from step 1). Optional `textDir`: `"rtl"` for right-to-left languages (the rest of the site is not yet tuned for RTL, so check the pages by eye).
3. Run `node tools/build-site.js`, then both checks.
4. **Publish or hold:** the optional `"published"` field. Leave it out (or `true`) to build the language; `false` holds it (no pages, not in the menu, strings file kept). To bring a held language back, set it to `true` and rebuild.
5. **Unchecked translation?** Add `"nativeReviewed": false` to the entry. Then the strings file also needs `review.notice` and `review.link` (copy deck 19.2a), and that version's page shows the notice with a link to the Tosk page. Once a native speaker has checked the file, set the flag to `true` (or remove it) and rebuild; the notice disappears. Tosk, Gheg and English have no flag and no notice.
6. A translation of church copy is checked by the matching linguist (or a native speaker) before it counts as reviewed. Full field notes: header of `tools/languages.js`.

### 9.8 The one-page site (KJT-SI-004)

1. **Sections, in order:** `#ballina` hero, `#oraret` worship times, `#adresa` address, `#pastori` pastor, `#historia` history, `#besimi` statement of faith, `#vush` VUSH, `#klubi` English Club, `#pyetje` FAQ, `#kontakt` contact. Ids are Albanian in every language. Full list and real-versus-placeholder: `design/site-spec.md` section 3.
2. **Header:** church name, the language dropdown, and an "on this page" jump menu (`<nav class="jump">`). The menu is labelled by its visible "On this page" text (`aria-labelledby`, key `jump.label`); the old `nav.aria_main` label is gone. On phones the jump menu sits inside the menu sheet. The "Plan Your Visit" header button is gone; the hero's primary button jumps to `#oraret`, the secondary ("About us") to `#historia`.
3. **Worship times (`#oraret`):** the heading and the times card, nothing else. Sunday 10:00 shows in the hero, the times card and the footer. "English translation usually available" shows in the hero, the times card (Language row), the footer and FAQ q5.
4. **Placeholder styling (gibberish slots):** a wrapper `.ph` with a dashed left edge (2px, `--input-border`), muted lorem-ipsum paragraphs (`.ph-text`, `lang="la"`, `aria-hidden="true"`), a small visible flag line (`.flag.ph-flag`, key `ph.flag`) and a screen-reader-only note (`.vh`, key `ph.sr_note`). Each block carries its own flag and note. There are 8 blocks per page: history, statement of faith (one block around all four topics, so it has the dashed edge too), VUSH, English Club and the 4 FAQ answers. When the church gives real text, remove the `.ph` wrapper's lorem and flag and put the real text in; the strings file is the source.
5. **Pastor tile:** `.pastor` is a two-column grid on wide screens (tile, then text), one column on phones. The photo is a dashed-border tile (`.pastor-photo`, 4:5, max 300px) with a person icon and the label from `pastor.photo.label`; it has `role="img"` and the label `pastor.photo.alt` ("this is not a picture of him"). No church photo is used for him.
6. **English Club:** the day, time and place are bracketed placeholders ("[Day]", "[Time]", "[Place]") in a `.times` card, next to a gibberish block.
7. **Photos:** only the bay hero and the shared meal (9.2). Only the shared meal has a caption.
8. **Removed:** both forms and their JS and CSS; the welcome block and verse; the tagline band; the footer about line and quick-links columns. In the review fix loop, also: the English band under the hero, the translation callout, the `#oraret` lead line and the long translation paragraph, plus unused CSS (`.en-band*`, `.trans-callout*`, `.callout-row` and others). The footer keeps the name and tagline (serif italic), service time, the translation line, example contact data, Facebook link and back-to-top.
9. **Rebuild and checks:** same as 9.6 (items 5 and 6). `node tools/build-site.js` then `node tools/checks/linkcheck.js` and `node tools/checks/cdp-check.js`. Both check scripts exit non-zero on a problem.
