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
| Bible verses only | Cormorant Garamond | 500 italic |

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
6. **The sign tagline is shown**, marked `[verify]`, using the deck's reading. It is not shown as `[AL needed]`.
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
4. **VUSH and the tagline:** the VUSH line is now shown as plain text on the About page, marked [verify] (copy deck 18.7). The tagline reading is still [verify].

## 9. Concept site (site/), ticket KJT-SK-002 concept update

The skeleton is now a polished concept to show the pastor. Two real facts are in: the Sunday service at 10:00, and English translation "usually" (copy deck 18.1 and 18.2). Everything else unknown stays as a calm line with a small flag.

### 9.1 Example data (swap for real values)

This table is the one list of every example value. It applies to all three versions (Tosk, Gheg, English). To change a value: edit the same key in `tools/strings/sq.json`, `sq-x-geg.json` and `en.json`, update `copy-deck.md` (sections 18.4 / 18.5 / 19.3.6), then rebuild (see 9.6). Do not hand-edit the built pages in `site/`.

| What | Example value now | Copy-deck key(s) | Where it shows |
|---|---|---|---|
| Street | Lagjja nr. 1 (Albanian on EN pages too, `lang="sq"`) | loc.address | Footer (21 pages), Home "Ku ndodhemi", Kontakt, Planifikoni vizitën |
| Town + postcode | Sarandë 9701, Shqipëri (Tosk) / Shqipni (Gheg) / Albania | loc.city | Same places, plus the map stand-in label |
| Phone | +355 69 000 0000 (plain text, no `tel:` link) | loc.phone | Footer, Home, Kontakt |
| Email | info@example.com (plain text, no `mailto:`) | loc.email | Footer, Home, Kontakt |
| "These are examples" note | contact.example_note | contact.example_note | Kontakt only. Delete it when real values arrive |
| Leader cards (roles, no names) | Pastori i kishës · Ekipi i adhurimit · Shërbesa e fëmijëve | about.leader1-3.name / .role | Rreth nesh. Swap to person titles (copy deck 18.5.1.c) once names are given |
| Directions link | `https://www.google.com/maps/search/?api=1&query=Sarand%C3%AB%2C%20Albania` (the town, no pin) | none (copy deck 18.4.4) | "Merrni udhëzime" button: Home, Kontakt, Planifikoni vizitën. Point it at the real pin later |
| Map | Drawn stand-in (`<div class="map-standin">`), labelled [Harta] | img.map | Home, Kontakt, Planifikoni vizitën. No map script or embed |

When real values arrive, a real phone may become a `tel:` link and a real email a `mailto:` link. Today they stay plain text on purpose.

### 9.2 Photos now used

Copies only, in `site/assets/img/` with short names. The originals in `design/` are untouched (same SHA-256). No file is edited, re-encoded or cropped: every crop is CSS.

| File | Original | Used on | Treatment |
|---|---|---|---|
| sarande-bay.jpg | 586343070_…_n.jpg | Ballina hero (loads first, not lazy); Predikimet and Kontakt banners | A (grayscale + shade 65% to 88% under the text) |
| baptism.jpg | 544936426_…_n.jpg | Rreth nesh and Ngjarjet banners | A |
| kids-group.jpg | 614665557_…_n.jpg | Shërbesat and Planifikoni vizitën banners (A); "Fëmijët" ministry card (C) | A / C |
| beach-group.jpg | 544474297_…_n.jpg | Ballina welcome; Ngjarjet photo row | C, cropped tight on the group (sunbathers and the restaurant sign are out of frame) |
| shared-meal.jpg | 615153899_…_n.jpg | Rreth nesh "Historia jonë"; Ngjarjet photo row | C, frame starts below the TV (top 38% cut), BIBLA banner kept |
| gift-boxes.jpg | 605329894_…_n.jpg | Ngjarjet photo row, small 16:9 tile | C, upper part only: the selfie face and the thumb are out of frame; cropped alt text used |

1. **Crop method (Treatment C):** each photo sits in a fixed-ratio frame (`.photo-frame`, 4:3, or 16:9 for gift-boxes). A `.crop-<name>` rule sizes and shifts the image so a chosen rectangle of the original fills the frame. The rectangle, in original pixels: beach x360 y930 w1180 · baptism x403 y382 w1548 · meal x0 y615 w1200 · kids x314 y0 w1004 · gifts x520 y0 w1270. The rule is `width = image width / rect width`, `left = -x / rect width`, `top = -y / rect height`.
2. **Banners (Treatment A)** use `object-fit: cover` with a focal point per photo (`.pos-bay`, `.pos-baptism`, `.pos-kids`). shared-meal and beach-group are never used as banners: a wide banner cannot keep the TV or the sunbathers out at every screen width.
3. **Every image** has alt text from copy deck 18.6 / 19.3.13 (Tosk, Gheg or English to match the page; keys photo1-6.alt and .caption), width and height, `decoding="async"`, and `loading="lazy"` except the home hero. Captions come from 18.6.
4. **Leaders and other ministry cards** use a plain "sign tile" (icon on a warm panel) instead of a photo, so no face is tied to a role or a name.
5. **Page weight:** the six photos total about 2.1 MB as supplied. That is fine for a concept. For launch, export web-sized copies.

### 9.3 Treatment B (sea tint): still optional, not used

The class `.fx-sea` stays in `style.css` but no page uses it. It was tried on the home hero: under the 65% or more shade that the text needs, the tint turns the bay into a muddy dark teal and adds nothing. To try it again, add `fx-sea` to `<div class="hero-media fx-a-photo">` on `index.html`. Only on the Sarandë bay photo; never on people. Rob decides.

### 9.4 Concept ribbon: how to remove it

1. One element per page, the first thing after the skip link: `<section class="concept-ribbon" aria-label="Njoftim">` (EN: "Notice"). Gheg text: "Propozim dizajni · Kjo nuk âsht faqja zyrtare e kishës." (copy deck 19.3.3).
2. All its styles sit under the one class `.concept-ribbon` in `style.css` (block "CONCEPT RIBBON").
3. **To remove:** delete the `ribbon()` call in `tools/build-site.js` and rebuild (all 21 pages), then delete the CSS block. Nothing else depends on it. The phone menu reads the header's position when it opens, so it works with or without the ribbon.
4. Text from copy deck 18.3. On phones the short line shows; screen readers always hear the full sentence. It cannot be dismissed (18.3.3).

### 9.5 Other concept changes

1. The "Në ndërtim" notices are gone (18.5.4). The "sample form" notice stays above both forms, and the forms still never say a message was sent.
2. Unknown facts show as one calm sentence plus a small muted flag "[Për t'u konfirmuar me kishën]" (a rust dot, then the text). `[verify]` keeps its dashed tag: tagline, privacy line, VUSH line.
3. Sermons: there are no messages yet, so the page and the home section show "Mesazhi i fundit" with sermons.empty, the streaming note and the Facebook link. The empty Watch / Listen buttons, the six bracketed past-message cards and the filter chips were removed.
4. Events: the real "Shërbesa e së dielës" event comes first, then events.empty and events.empty_more. The month placeholder and the bracketed event cards were removed.
5. English translation: hero line and footer (trans.short), the times card row "Gjuha", a callout on Shërbesat and Planifikoni vizitën (pv.trans on SQ pages, en.trans on EN pages), the EN home banner right under the hero, and FAQ q5 (shown first and open, no flag).
6. Every page link points at a real `.html` file with a relative path, so the site opens by double-clicking `site/index.html`.

### 9.6 Three languages and how to rebuild (copy deck section 19)

1. **Three full versions, same filenames:**

| Version | Folder | `lang` / `hreflang` | Strings file |
|---|---|---|---|
| Tosk (standard Albanian), the default | `site/` | `sq` | `tools/strings/sq.json` |
| Gheg (moderate written Gheg) | `site/geg/` | `sq-x-geg` | `tools/strings/sq-x-geg.json` |
| English | `site/en/` | `en` | `tools/strings/en.json` |

2. **Head:** every page has four `<link rel="alternate">` lines: `sq`, `sq-x-geg`, `en`, and `x-default` pointing at the root (Tosk) page. All relative.
3. **Switcher:** `TOSK · GEG · EN` in that order on every page. Each link goes to the same page in the other version. The current one has `aria-current="true"` and an underline. In the phone menu the full names show instead ("Shqip · toskërisht", "Shqip · gegnisht", "English"); screen readers always hear the full name, each in its own `lang`. Group label: "Zgjidhni gjuhën" / "Choose language". Labels live in `tools/strings/languages.json`.
4. **Gheg pages** keep `lang="sq"` on the Bible verse and the sign tagline (standard-Albanian quotations). The church name, VUSH name and example street stay as written.
5. **Rebuild:** `node tools/build-site.js` from the repo root (Node 18+, no packages). It writes the 21 pages; `site/assets/` is hand-maintained and not touched. If a Gheg key is missing, the page shows `[AL needed: key]` and the build lists it.
6. **Checks after a build:** `node tools/checks/linkcheck.js` (links, images, all three versions, switcher and alternates) and `node --experimental-websocket tools/checks/cdp-check.js` (headless Chrome, 360 / 1280 px, light and dark; set `CHROME_PATH` if Chrome is elsewhere; Node 22+ needs no flag).
