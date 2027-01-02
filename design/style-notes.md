# Style notes: Kisha Jeta Triumfale look-and-feel board v1

Board: `design/look-and-feel-v1.html` (one self-contained page). Built on brand direction v2 (`design/brand-direction.md`). Every Albanian word comes from `design/copy-deck.md`. Last updated 2026-12-10 (History hidden, bands by position, site public; section 9.8 item 18).

## 1. Palette

**Sign colors (both modes)**

| Token | Hex | Where used |
|---|---|---|
| `--sign-black` | `#141210` | Header bar, hero, footer (the emblem tile is retired on the site, KJT-SI-004 edit 18) |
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
6. **The emblem stand-in (RETIRED on the site, KJT-SI-004 edit 18, 2026-11-12; board history only):** dove, red cross, open rust book, hand-drawn, labeled `[Vendi për emblemën]`. Checked against the church's indoor banner: the dove is small and sits up and to the left of the cross, so the stand-in dove was shrunk a little and moved left. The 128px version carries "BIBLA" on the book, as the banner does.
7. **Not taken from the sign:** the VUSH logo on the right. It belongs to another organization and is never drawn, redrawn or altered. Since 2026-11-12 the VUSH section shows the official logo file from vush.al, unchanged (9.8 item 9); nothing from the sign is used for it. The sign photo itself (a Street View capture with a Google watermark) is stored only as a reference at `design/reference/sign.png` and is never used on a page. This folder is kept local only (gitignored) because the photo is a Google Street View capture; it is never committed or published.

## 4. What we borrowed from mstar.org (structure and rhythm only)

Nothing visual was copied: no text, logo, photos or colors. We borrowed only the shape of the page:

1. Confident uppercase headlines with short lines. Why: fast to read, matches the sign.
2. Service time and a visit button right in the hero. Why: the two things a first-time visitor needs.
3. A short rule under section headings. Why: a clear start to each section.
4. A header with one clear call-to-action button. Why: one obvious next step.
5. Alternating section bands and generous spacing (96px desktop, 64px phone). Why: long pages feel calm.
   Since 2026-12-10 the bands alternate by position among the sections actually built, not fixed per section (section 9.8 item 18).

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
8. **Emblem label** (board history; retired on the site, edit 18) uses the deck's `[Vendi për emblemën]` instead of the English "Emblem placeholder".
9. **On phones the hero shade runs top to bottom** (65% to 88%), because the text spans the full width there and the left-to-right fade would leave the right side too light.
10. **Board section labels** show the deck's Albanian label small above each English label.

## 7. Still needed in Albanian

- None. The phone menu button's spoken label is **Menyja** ("Menu"), copy deck 16.11. The button's open or closed state is read out from `aria-expanded`, so the label does not change.

## 8. Open questions for Rob

1. **Photos of members:** settled for the concept (2026-10-23): Rob has permission and the concept is not public. Launch note only: before the real site goes public, the church confirms it may show the children's faces (copy deck 18.6).
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): "the concept is not public". The site has been public since 2026-12-10 (login removed).
   ⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): the launch note about the children's faces. Closed per Rob.
2. **Emblem art:** PARKED (KJT-SI-004 edit 18). Rob: "You can remove, "[Emblem placeholder] · The real emblem will come from the church sign."" The stand-in is gone; the header shows the church name only. Only matters if the church wants its emblem on the site; then it sends the original artwork.
3. **The sea:** keep the Ionian duotone (Treatment B) for Sarandë landscape photos, or stay strictly black, white, red and rust? Still open; see 9.3.
4. **VUSH and the tagline:** the VUSH membership line is plain text in the `#vush` section of the one page, marked [verify] (copy deck 18.7). ⚠ The tag was removed 2026-12-10 (Rob: "Remove all [verify] tags"); the membership is still unconfirmed (9.8 item 19). The section now has real text about VUSH and the official logo (9.8 item 9). Before go-live: membership confirmed, written logo OK from VUSH, the pastor's approval (`design/site-spec.md` section 9). The sign tagline is no longer on the site; its reading is still [verify] in case it returns.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): "the pastor's approval" and the church's half of "membership confirmed". Closed per Rob. Left: VUSH's confirmation and its written logo OK.

## 9. Concept site (site/), tickets KJT-SK-002 and KJT-SI-004

The concept was built in KJT-SK-002 as 7 pages. **KJT-SI-004 (2026-11-12) simplified it to ONE scrolling page per language** (3 pages: `site/index.html`, `site/geg/index.html`, `site/en/index.html`). Real text today: the Sunday service at 10:00, English translation "usually" (copy deck 18.1, 18.2), the pastor bio and title "Pastor" (copy deck 21), the VUSH section text (9.8 item 9), the church's address, phone and email (9.1) and the FAQ answers (9.8 item 16). Unknown sections are gibberish slots with a visible flag (9.8). Notes below that mention other pages (About, Kontakt, Planifikoni vizitën, Ngjarjet, Shërbesat, Predikimet) or forms describe the retired build; the current build is described in 9.8.

### 9.1 Contact data and map (real since KJT-SI-004 edit 9)

⚠ PARTLY SUPERSEDED 2026-11-12 by design/style-notes.md section 9.1 (the docs writer): the old example-data table (Lagjja nr. 1, Sarandë 9701, +355 69 000 0000, info@example.com, the "these are examples" note, the town-only "Merrni udhëzime" directions link, plain text with no `tel:` / `mailto:`). Rob gave the real values on 2026-11-12. History of the example values: copy deck 18.4 and 19.3.6.

This table is the one list of the contact values and map links. To change shown text: edit the same key in the 3 live strings files in `tools/strings/` (`sq.json`, `sq-x-geg.json`, `en.json`), then `copy-deck.md` section 21.11; the 10 held files are updated from the final text before publishing. To change a link target: edit `tools/contact-links.js` (the ONE place the embed, open link, `tel:` and `mailto:` live; the build and both checks read it). To move the map pin, also update linkcheck's pinned coordinates (`design/site-spec.md` section 3, "The map" bullet). Then rebuild and run both checks (see 9.6). Do not hand-edit the built pages in `site/`.

| What | Value now | Key / source | Where it shows |
|---|---|---|---|
| Street | Rruga Musa Demi 1 (Albanian on every page; `lang="sq"` on English) | loc.address | Address section (`#adresa`), Contact section (`#kontakt`) and footer |
| Town | Sarandë, Shqipëri (Tosk) / Sarandë, Shqipni (Gheg) / Saranda, Albania (English, Rob's spelling). No postcode | loc.city | Same places, plus the map stand-in's town tag |
| Phone | shown "069 573 1274" on Tosk and Gheg, "+355 69 573 1274" on English (since 2026-12-10); link `tel:+355695731274` on every page | loc.phone; `TEL` in contact-links.js | Contact section and footer (`.contact-link`, 44px tall) |
| Email | kishasarande@gmail.com; `mailto:` link | loc.email; `MAILTO` in contact-links.js | Contact section and footer |
| Map button | "Open in Google Maps" (red, `btn-primary`, new tab) to `https://www.google.com/maps/search/?api=1&query=39.877381%2C20.003572` (the pin Rob set, KJT-10) | map.open_link; `MAP_OPEN` | Address section, under the address. Works without JS |
| Map | Click-to-load: drawn stand-in by default; "Show map" (`map.show_btn`) and the note (`map.notice`) load Google's keyless "Share > Embed a map" iframe (`MAP_EMBED`, iframe title `map.title`). It shows the same pin, with no Google info card | img.map, map.*; `MAP_EMBED` | Address section, right column (9.8 item 13) |
| Leader cards | retired with the About page (KJT-SI-004); the pastor now has his own section with real text | none | none |

Still example or unconfirmed: only the drawn map stand-in (a drawing, not the real streets) and the map pin. Rob set the pin on 2027-01-01 (KJT-10; live since 2027-01-01 14:41 UTC, release `releases/20270101T144106Z`) and checked it live ("This looks good!"). The church has not yet confirmed it (`design/site-spec.md` section 9, item 14).
⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): the map pin as "unconfirmed". Closed per Rob.

### 9.2 Photos now used

Copies only, in `site/assets/img/` with short names. The originals in `design/` are untouched (same SHA-256). No file is edited, re-encoded or cropped: every crop is CSS. **One deliberate exception: the pastor photo** (item 4).

**KJT-SI-004: two of the six church photos are used now** (the bay hero and the shared meal beside History). The other four copies stay in `site/assets/img/`, unused; their rows below are kept for history and in case a section returns. Plus the pastor's own photo (item 4, since edit 15). One more image, not a church photo: the official VUSH logo `vush-logo.jpg` in the VUSH section only (9.8 item 9).
⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "the shared meal beside History" and "two of the six church photos are used". With History on (`showHistory` true) the shared meal is used beside it. With History hidden (`showHistory` false, since 2026-12-10) only the bay hero is used, plus the pastor's own photo; the shared meal is not shown (item 18 of 9.8).
⚠ PARTLY SUPERSEDED 2026-11-12 by design/style-notes.md section 9.2 item 4 (the docs writer): "The pastor has no photo: a placeholder tile".

| File | Original | Used on | Treatment |
|---|---|---|---|
| sarande-bay.jpg | 586343070_…_n.jpg | **In use:** hero (`#ballina`; loads first, not lazy) | A (grayscale + shade 65% to 88% under the text) |
| shared-meal.jpg | 615153899_…_n.jpg | **In use:** History section (`#historia`), beside the text | C, frame starts below the TV (top 38% cut), BIBLA banner kept |
| baptism.jpg | 544936426_…_n.jpg | Unused (was About and Events banners) | A |
| kids-group.jpg | 614665557_…_n.jpg | Unused (was Ministries and Plan Your Visit banners, "Fëmijët" card) | A / C |
| beach-group.jpg | 544474297_…_n.jpg | Unused (was Welcome and Events photo row) | C, cropped tight on the group (sunbathers and the restaurant sign are out of frame) |
| gift-boxes.jpg | 605329894_…_n.jpg | Unused (was Events photo row) | C, upper part only: the selfie face and the thumb are out of frame; cropped alt text used |

⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): the shared-meal row above, "**In use:** History section". It is in use only with `showHistory` true. Since 2026-12-10 `showHistory` is `false`, so the shared meal is not shown (the file stays in `site/assets/img/`).

1. **Crop method (Treatment C):** each photo sits in a fixed-ratio frame (`.photo-frame`, 4:3, or 16:9 for gift-boxes). A `.crop-<name>` rule sizes and shifts the image so a chosen rectangle of the original fills the frame. The rectangle, in original pixels: beach x360 y930 w1180 · baptism x403 y382 w1548 · meal x0 y615 w1200 · kids x314 y0 w1004 · gifts x520 y0 w1270. The rule is `width = image width / rect width`, `left = -x / rect width`, `top = -y / rect height`.
2. **The hero (Treatment A)** uses `object-fit: cover` with a focal point (`.pos-bay`). shared-meal and beach-group are never used as banners: a wide banner cannot keep the TV or the sunbathers out at every screen width.
3. **Every image** has alt text from copy deck 18.6 / 19.3.13 (Tosk, Gheg or English to match the page; keys photo1-6.alt and .caption; only photo1 and photo4 are in use), width and height, `decoding="async"`, and `loading="lazy"` except the hero. Only photo4 (shared meal) shows a caption (from 18.6); the hero has none.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "only photo1 and photo4 are in use" and the photo4 caption. With `showHistory` false (since 2026-12-10) only photo1 (the hero) is used and no caption shows; photo4 and its caption return only with `showHistory` true.
4. **The pastor (KJT-SI-004 edit 19, 2026-11-29).** Rob: "replace the image we have for Elmas Shehu with this one, and see how it looks locally." File `pastor-elmas-shehu.jpg`, 432×540 JPEG (crop box x=86, y=28, 432×540 source pixels, no upscale, quality 0.90), made from `design/elmas.jpg` (558×897, untouched), the left part of the church's baptism photo (`baptism.jpg`): the pastor in the sea, side-on, looking down. **Deliberate exception to "every crop is CSS":** the source also shows the woman being baptized, and a CSS crop would still ship her in the file. So the file itself holds only the pastor (his head, upper body and his own left arm; no part of the woman being baptized: no hand, arm or clothing). Deployed to the login-protected preview on 2026-11-29. Re-encoded through a browser canvas: no EXIF, GPS or XMP (sRGB profile only); linkcheck fails if camera or XMP data appears. Treatment C, in a 4:5 frame (9.8 item 5). Open question: the church confirms it is happy with the photo (`design/site-spec.md` section 10, item 21). The old placeholder tile is retired.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): the open question in item 4 above. Closed per Rob. The photographer's OK is still open.
   Retired (edit 15): `pastor-elmas-shehu.jpg` 513×640, from `design/WhatsApp Image 2026-11-02 at 19.42.05.jpeg`, with the other man's hand on his shoulder; open question "including the hand on his shoulder".
   ⚠ PARTLY SUPERSEDED 2026-11-29 by CLAUDE.md "Pastor photo (edit 19)" (the docs writer): the edit-15 file and its "hand on his shoulder" question, in the line above.
5. **Page weight:** the six photos total about 2.1 MB as supplied. That is fine for a concept. For launch, export web-sized copies.

### 9.3 Treatment B (sea tint): still optional, not used

The class `.fx-sea` stays in `style.css` but no page uses it. It was tried on the home hero: under the 65% or more shade that the text needs, the tint turns the bay into a muddy dark teal and adds nothing. To try it again, add `fx-sea` to `<div class="hero-media fx-a-photo">` on `index.html`. Only on the Sarandë bay photo; never on people. Rob decides.

### 9.4 Concept ribbon: how to remove it

1. One element on the page, the first thing after the skip link: `<section class="concept-ribbon" aria-label="Njoftim">` (EN: "Notice"). Gheg text: "Propozim dizajni · Kjo nuk âsht faqja zyrtare e kishës." (copy deck 19.3.3).
   ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "One element on the page". Rob: "remove the ribbon". `showConceptRibbon` is `false`, so no built page carries the strip since 2026-12-10. The live site still shows it until the next deploy (deploys are on hold until Rob's site review is done).
  ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md section 9.8 item 19 (the docs writer): "The live site still shows it" and "deploys are on hold". Deployed 2026-12-10 10:48 UTC; the live site has no ribbon. The how-to in items 2 and 3 stands: `true` plus a rebuild brings it back.
2. All its styles sit under the one class `.concept-ribbon` in `style.css` (block "CONCEPT RIBBON").
3. **To remove (done 2026-12-10; `true` plus a rebuild brings it back):** set the single `showConceptRibbon` flag in `tools/strings/languages.json` to `false` and rebuild (1 page × 3 published languages = 3 pages today). The CSS block can then be deleted too (keep it while the ribbon may come back). Nothing else depends on it. The phone menu reads the header's position when it opens, so it works with or without the ribbon.
4. Text from copy deck 18.3. On phones the short line shows; screen readers always hear the full sentence. It cannot be dismissed (18.3.3).
   ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "On phones the short line shows" (the ribbon is off in the files; it is still shown on the live site until the next deploy).
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md section 9.8 item 19 (the docs writer): "still shown on the live site". It is gone from the live site since the 10:48 UTC deploy.

### 9.5 Other concept changes

*Items 1 to 6 describe the 7-page build. RETIRED in KJT-SI-004 where they mention other pages, forms, sermons, events or the welcome band; see 9.8.*

1. The "Në ndërtim" notices are gone (18.5.4). The sample forms are gone too (KJT-SI-004: no forms on the site).
2. RETIRED: unknown facts used to show as one calm sentence plus a small muted flag "[Për t'u konfirmuar me kishën]". **Now** an unknown section is a lorem placeholder block with its own `ph.flag` line ("Tekst i përkohshëm — do të zëvendësohet"; see 9.8 item 4). `[verify]` keeps its dashed tag, today only on the VUSH membership line.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md section 9.8 item 19 (the docs writer): "today only on the VUSH membership line". No page shows a `[verify]` tag now; the checks fail if the tag or a `class="mark"` element comes back.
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

    ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): the `hreflang` column for Gheg, as far as the page head goes. `sq-x-geg` is still the page's `lang`, but no head `hreflang` line lists it.

    The last 10 are **held** (`"published": false`): their strings files stay untouched in `tools/strings/`, with no pages built. They still carry the OLD 7-page keys and lack the KJT-SI-004 keys (copy deck 21). Translation and native checks are held until the site text is final; then the 10 files are updated from the final text before publishing. They are software-assisted translations, independently reviewed, not yet checked by a native speaker (`"nativeReviewed": false`). Their text is only in the strings files (copy deck 19.2a). Once published, the page of each shows a small review notice (keys `review.notice`, `review.link`) with a link to the Tosk page, until `nativeReviewed` is set to `true`.
    Page counts: 1 × 3 = 3 pages built today; 13 if all 13 were published. (Since 2026-11-29 (17:07 UTC) the login-protected preview at jeta.church serves the one-page build including edit 19 (the new pastor photo). The login is still on and HTTPS is on.)
    ⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): "login-protected preview" and "The login is still on". Since 2026-12-10 08:50:51 UTC jeta.church is public, with History hidden.
    **Fonts and Greek (added 2026-10-28):**
    - Oswald (headings) and Cormorant Garamond (italic serif) have no Greek letters. The serif is now used only for the footer tagline (`.foot-brand .tagline`); there is no Bible verse on the site. Fallbacks, second in the font stacks in `site/assets/style.css`: **Fira Sans Extra Condensed** for headings and **EB Garamond** italic for the footer tagline (both Google Fonts, added to the font link in `tools/build-site.js` only when a published language needs them). Source Sans 3 (body) covers Greek, Cyrillic and Latin Extended.
    - **Greek headings are not uppercased.** Capitals drop Greek accents. CSS uses `--upper`: `none` under `:lang(el)`, `uppercase` elsewhere (an element with its own non-Greek `lang` still uppercases).
    - **Long words hyphenate** in headings, buttons and the lead line (`hyphens:auto`, minimum word length 10), for German, Swedish, Norwegian and similar.

2. **Head:** each page has one `<link rel="alternate">` per published language (3 codes today) plus `x-default` pointing at the root (Tosk) page. All relative.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): the whole item 2. Each page has a full https canonical to itself. The Tosk and English pages carry full https `hreflang` lines (`sq`, `en`, `x-default`); the Gheg page carries none and no page lists Gheg. The build also writes `site/sitemap.xml`. Visible links stay relative. In the files on branch `KJT-14-sitemap`, NOT live yet.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by deploy/apache/README.md (the docs writer): "NOT live yet" in the mark above. Live since 2027-01-02 11:29:43 UTC, release `releases/20270102T112937Z`.
3. **Language dropdown** (a `<details>`/`<summary>`): the button shows a globe, "Gjuha:" (or "Language:" on English pages, key `lang.label`) and the current language's name. It opens a list of the published languages (3 today) by their own full names, in `languages.json` order. Each entry goes to that language's page. The current one has `aria-current="true"` and a tick. Screen readers hear each name in its own `lang`. The list's label is `lang.group_label` ("Zgjidhni gjuhën" / "Choose language"). Names live in `tools/strings/languages.json`. The old TOSK/GEG/EN short labels and the separators are retired.
4. **Gheg pages:** no special `lang` tags now. The Bible verse and the sign tagline that used to carry `lang="sq"` are retired. The footer tagline is in Gheg in the Gheg strings file. The church name, VUSH name and street (Rruga Musa Demi 1) stay as written.
5. **Rebuild:** `node tools/build-site.js` from the repo root (Node 18+, no packages). It writes one page per published language (3 today; 13 if all 13 were published) and removes the 6 old inner pages if they are still on disk; `site/assets/` is hand-maintained and not touched. A key missing from any strings file stops the build and lists the key. There is no `[AL needed]` placeholder any more.
    **Build safety:**
    - An output folder given on the command line must be `site/` or look like a build root (missing, empty, or holding a generated `index.html`). Anything else stops with "BUILD REFUSED" and nothing is touched.
    - A folder of an unpublished language is deleted only if it holds nothing but generated pages. Otherwise it is left in place, reported, and the build exits 1.
    - Any folder or retired page that cannot be removed makes the build exit 1.
6. **Checks after a build:** `node tools/checks/linkcheck.js` (links, images, every language version, dropdown entries and alternates; now also the 3-page structure, the sections (10 with History on; 9 with `showHistory` false, since 2026-12-10), the jump links, the placeholders, the VUSH section, no forms and no stale pages. Placeholders: with History on, 1 block expected per page (history only), with its own flag and screen-reader note; lorem outside a `.ph-text` element fails. With History off (since 2026-12-10), 0 blocks are expected and any placeholder class or lorem fails. FAQ: 5 questions, q5 first and open, answers 1 to 4 each `pv.faq.aN` as one plain paragraph with no placeholder. ⚠ PARTLY SUPERSEDED 2026-12-11 by design/style-notes.md 9.6 item 6 (the docs writer): "answers 1 to 4 each `pv.faq.aN` as one plain paragraph". linkcheck now pins answer 1 as structured (title, 2 paragraphs, 4-item list, principle, verse); answers 2 to 4 are still plain. Contact: `tel:` and `mailto:` exactly as in `tools/contact-links.js`, showing `loc.phone` / `loc.email`, in `#kontakt` and the footer. Map: the embed must be Google's keyless `maps/embed?pb=` form; the only Google addresses allowed besides the font hosts are the exact embed and open-link addresses; no API-key pattern in the pages, `site/assets/` or `contact-links.js`; exactly two Google Maps links on the page, the map button (`data-directions` in `#adresa`, text `map.open_link`) and the English Club address (`data-club-map` in `#klubi`, text `loc.address`, `loc.city`, one hidden pin svg, no `aria-label`), both `MAP_OPEN`, new tab; no separate open link in the map panel. Pastor: exactly one image in `#pastori`, the local `pastor-elmas-shehu.jpg`, alt `pastor.photo.alt`, no EXIF/XMP in the file, `pastor.photo.label` gone. Back to top: `<body id="top">`, no `id="top"` on the header. No emblem stand-in or its note. New tab: every external link has `target="_blank"`, `rel` with `noopener noreferrer` and exactly one hidden `a11y.new_tab` note at its end (at least 8 per page); links marked `data-lang-pick` are exactly the dropdown links plus the review notice's link; internal, `tel:` and `mailto:` links have no `target`. English Club: `#klubi` must hold the `club.text` paragraph and the `club.day`, `club.time`, `club.place` values, and no placeholder. VUSH: exactly one image, the local `vush-logo.jpg` with alt `vush.logo_alt`, inside a link to https://vush.al/, SHA-256 must match the official file (the file read is guarded); the logo referenced once on the page, only in `#vush`, after the heading; no "vush" in `<head>`; no placeholder text; membership line (`about.vush`) present; the Gjerasim Qiriazi link exactly once, on the first mention, in a new tab; https://vush.al/ and the Qiriazi page allowed as outside links. Faith: one blockquote citing the PDF, source line and PDF link directly under it, no [verify], Gheg quote `lang="sq"` and equal to Tosk, one translation note on English only) and `node --experimental-websocket tools/checks/cdp-check.js` (headless Chrome, 360 / 1280 px, light and dark, every published language, plus a logo pass at 375 px; set `CHROME_PATH` if Chrome is elsewhere; Node 22+ needs no flag; it also confirms the VUSH logo image is at most 180×90 px and its tile at most 210 px wide, with no filter, opacity change or blend on the logo or any parent, on a fully opaque light tile in every theme; on every page load no request to Google except the font hosts before "Show map"; a map pass (360 and 1280 px, every page: iframe after the click with the exact embed link, title, `loading="lazy"`, `referrerpolicy="strict-origin-when-cross-origin"`; before the click, the club address link: new tab, name = the visible address, at least 44px tall); a no-JS pass; a back-to-top pass (every page at 360 and 1280, from disk with scripts on and off, and over http: scroll ends at 0); and the remembered-language tests over a tiny local web server with cookies and from `file:` with localStorage (9.8 item 14); runs=114 at the last run with 3 pages, as reported by the engineer, of which 24 page runs and 6 logo runs; every pass records a failed item as a FAIL row and continues). ⚠ PARTLY SUPERSEDED 2026-11-12 by this item (the docs writer): the earlier runs=94. Both read the language list and skip entries with `"published": false`, so they cover any number of published languages.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): "alternates" in item 6 above. linkcheck now pins `sitemap.xml`, the canonicals and the `hreflang` set (none for Gheg), and fails on a visible link to `https://jeta.church`.
   ⚠ PARTLY SUPERSEDED 2027-01-01 by design/style-notes.md section 9.8 item 20 (the docs writer): "`#klubi`" in item 6 above (the map-link and English Club checks). The section id is `#ngjarjet`, and both checks test the Events section.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 3 "Prayer Group address" (the docs writer): in item 6 above, "exactly two Google Maps links" and "at least 8 per page". There are now three map links and 9 external links. Also "the club address link": the browser check now tests both event tiles' address links (Prayer Group and English Club).
   - Map pin (KJT-10, 2027-01-01): linkcheck also fails unless the embed is a dropped pin written the way Google's Share panel writes it, its map centre and the open link carry exactly the pinned coordinates `MAP_LAT` / `MAP_LNG`, and its pin label is within 0.1 second (about 3 m) of them.

### 9.7 How to add a language

1. Copy `tools/strings/en.json` to a new file (for example `xx.json`) and translate every value. Every key must be there, including `lang.label` and `lang.group_label`.
2. Add one entry to `versions` in `tools/strings/languages.json`: `code` (language tag, used for `lang` and `hreflang`), `dir` (folder under `site/`; the first entry stays `""`), `full` (the language's name in that language), `strings` (the file from step 1). Optional `textDir`: `"rtl"` for right-to-left languages (the rest of the site is not yet tuned for RTL, so check the pages by eye).
   ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): "used for `lang` and `hreflang`". A code containing `-x-` is used for `lang` but gets no head `hreflang` line. Every published language goes into `sitemap.xml` by itself.
3. Run `node tools/build-site.js`, then both checks. (Since 2026-12-11 the strings file needs the structured answer-1 keys, not the plain `pv.faq.a1`, and `tools/checks/linkcheck.js` needs a matching answer-1 pin for the new language.) It also needs a matching `EVENTS` entry in `tools/checks/linkcheck.js`, which fails any published language without one.
4. **Publish or hold:** the optional `"published"` field. Leave it out (or `true`) to build the language; `false` holds it (no pages, not in the menu, strings file kept). To bring a held language back, set it to `true` and rebuild. A language being brought back also needs the structured answer-1 keys and a matching answer-1 pin in `tools/checks/linkcheck.js` first.
   - A held file also needs the Events keys first: `events.prayer.name`, `.day`, `.time`, `jump.club`, `club.label_place` and a new `events.heading` (copy deck 21.14). It also needs a matching `EVENTS` entry in `tools/checks/linkcheck.js`, which fails any published language without one. The build checks keys for published languages only. Since KJT-13 the Prayer Group tile also shows `club.place`, and the `EVENTS` entry needs `prayerPlace`.
5. **Unchecked translation?** Add `"nativeReviewed": false` to the entry. Then the strings file also needs `review.notice` and `review.link` (copy deck 19.2a), and that version's page shows the notice with a link to the Tosk page. Once a native speaker has checked the file, set the flag to `true` (or remove it) and rebuild; the notice disappears. Tosk, Gheg and English have no flag and no notice.
6. A translation of church copy is checked by the matching linguist (or a native speaker) before it counts as reviewed. Full field notes: header of `tools/languages.js`.

### 9.8 The one-page site (KJT-SI-004)

1. **Sections, in order:** `#ballina` hero, `#oraret` worship times, `#adresa` address, `#pastori` pastor, `#historia` history, `#besimi` statement of faith, `#vush` VUSH, `#klubi` English Club, `#pyetje` FAQ, `#kontakt` contact. Ids are Albanian in every language. Full list and real-versus-placeholder: `design/site-spec.md` section 3.
   ⚠ PARTLY SUPERSEDED 2027-01-01 by design/style-notes.md section 9.8 item 20 (the docs writer): "`#klubi` English Club" in this list. It is now `#ngjarjet` Events.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md (the docs writer): `#historia` in this list. With `showHistory` off it is not built (item 18).
2. **Header:** church name, the language dropdown, and an "on this page" jump menu (`<nav class="jump">`). The menu is labelled by its visible "On this page" text (`aria-labelledby`, key `jump.label`); the old `nav.aria_main` label is gone. On phones the jump menu sits inside the menu sheet. The "Plan Your Visit" header button is gone; the hero's primary button jumps to `#oraret`, the secondary ("About us") to `#historia`.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md (the docs writer): the jump menu's history entry and the hero's secondary "About us" button. With `showHistory` off neither is built (item 18).
3. **Worship times (`#oraret`):** the heading and the times card, nothing else. Sunday 10:00 shows in the hero, the times card and the footer. "English translation usually available" shows in the hero, the times card (Language row), the footer and FAQ q5.
4. **Placeholder styling (gibberish slots):** a wrapper `.ph` with a dashed left edge (2px, `--input-border`), muted lorem-ipsum paragraphs (`.ph-text`, `lang="la"`, `aria-hidden="true"`), a small visible flag line (`.flag.ph-flag`, key `ph.flag`) and a screen-reader-only note (`.vh`, key `ph.sr_note`). Each block carries its own flag and note. There is 1 block per page: history. (The 4 FAQ answers were blocks until KJT-SI-004 edit 12, item 16. VUSH was a block until 2026-11-12, and the statement of faith too; both now have real text, items 9 and 11. The English Club was a block until KJT-SI-004 edit 8, item 6.) When the church gives real text, remove the `.ph` wrapper's lorem and flag and put the real text in; the strings file is the source.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md (the docs writer): "There is 1 block per page: history". With `showHistory` off there are 0 blocks per page (item 18).
5. **Pastor photo (edit 15):** `.pastor` is a two-column grid on wide screens (photo, then text), one column on phones. `div.pastor-photo` is a 4:5 frame, max 300px wide, 6px corners, 1px `--border`, `--surface-alt` behind, a light card shadow; the `<img>` fills it with `object-fit: cover`. The image is `assets/img/pastor-elmas-shehu.jpg` (9.2 item 4), `width="432" height="540"` (edit 19; was 513×640), `loading="lazy"`, `decoding="async"`, alt `pastor.photo.alt` ("Pastori Elmas Shehu" / "Pastor Elmas Shehu"). linkcheck: exactly one image in `#pastori`, that local file, that alt, inside `div.pastor-photo`; no `role="img"` tile; `pastor.photo.label` must not be in the strings file.
   ⚠ PARTLY SUPERSEDED 2026-11-12 by this item (the docs writer): the old dashed-border placeholder tile with a person icon, `pastor.photo.label` and the "this is not a picture of him" label.
6. **English Club (real text since KJT-SI-004 edit 8):** heading, one paragraph (`club.text`), and a `.times` card with rows Day (`service.label_day`) / Time (`service.label_time`) / Place (`club.label_place`): Wednesday / 5:30 PM / Triumphant Life Church (English since 2026-12-10; was Kisha Jeta Triumfale), E mërkurë / 17:30 / Kisha Jeta Triumfale (Tosk, Gheg). No gibberish block.
   ⚠ PARTLY SUPERSEDED 2027-01-01 by design/style-notes.md section 9.8 item 20 (the docs writer): the English Club as its own section with its own heading, and the "Place" label. It is now a tile in Events, and the label is "Location" / "Vendndodhja".
   - **Address line (edit 14):** under the Place value, `dd.club-addr` holds ONE link (`.club-addr-link`, `data-club-map`) to `MAP_OPEN`, written by `extLink` (new tab). Inside: an inline SVG pin (`.club-pin`, 20px, `currentColor`, `aria-hidden`) and `loc.address`, `loc.city` on one line (street in `lang="sq"` on English). No `aria-label`: the accessible name is the visible address plus the hidden new-tab note (WCAG 2.5.3). Link colour, underline, `min-height: 44px`, wraps anywhere at narrow widths. History: until edit 8 the values were bracketed placeholders next to a gibberish block.
7. **Photos:** the bay hero, the pastor and the shared meal (9.2). Only the shared meal has a caption.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md (the docs writer): "the shared meal". With `showHistory` off the photos are the bay hero and the pastor only; `shared-meal.jpg` stays uploaded and reachable by its direct address, but no page links it (item 18).
8. **Removed:** both forms and their JS and CSS; the welcome block and verse; the tagline band; the footer about line and quick-links columns. In the review fix loop, also: the English band under the hero, the translation callout, the `#oraret` lead line and the long translation paragraph, plus unused CSS (`.en-band*`, `.trans-callout*`, `.callout-row` and others). The footer keeps the name and tagline (serif italic), service time, the translation line, the church's contact data (street, town, phone link, email link; 9.1), Facebook link (new tab) and back-to-top. Edit 18 also removed the emblem stand-in from the header and footer (the `<symbol id="em">`, both uses, the footer `.em-note` and their CSS); the header brand is the church name only. linkcheck fails if any of them returns.
   - **Back to top (edit 17):** the link goes to `#top`, which is `<body id="top">`; CSS `#top{scroll-margin-top:0}` (every other `[id]` keeps its 76px / 148px header margin). Never put `id="top"` on the sticky header: a sticky element always counts as in view, so the browser moved the page only by the scroll margin (the old bug). Works without JS.
9. **VUSH section (`#vush`, KJT-SI-004 phase 2, 2026-11-12):** order is heading, logo, 4 paragraphs (`vush.text1` to `vush.text4`; 2 and 3 are the history), text link (`vush.link_label`, class `inline-link`, 44px tall row), small credit line (`vush.source`, muted, plain text, three sources, no links), then the membership line (`about.vush`, marked [verify]; no tag since 2026-12-10, item 19).
    - **Qiriazi link:** the build wraps the first "Gjerasim Qiriazi…" (whole word, any ending) in `vush.text1` to `text4` in a link to https://sq.wikipedia.org/wiki/Gjerasim_Qiriazi: class `inline-link`, new tab (item 15), `hreflang="sq"` (and `lang="sq"` on English; the hidden new-tab note then carries the page's `lang`).
      ⚠ PARTLY SUPERSEDED 2026-11-12 by design/style-notes.md section 9.8 item 15 (the docs writer): the earlier "same tab" for this link. The strings stay plain. No mention at all stops the build.
    - **Logo:** `site/assets/img/vush-logo.jpg`, the official file from vush.al saved byte for byte (1411×656 JPEG; SHA-256 `8f3c175b5de0dac7eba3589725f9169e571cfcb388934157e7412d878031e52b`). It sits in a link to https://vush.al/ (`.vush-logo`), right after the heading: a tile with background `var(--logo-plate)` (white), a 1px border, 6px corners, padding 10px 14px, width `clamp(150px, 34vw, 200px)`, `max-width: 210px`. The image has `max-width: 180px; max-height: 90px`. White in light and dark mode. No filter, no opacity change, no blend.
    - **Placement and size (IP ruling 2, condition 2):** once on the page, only in `#vush`, after the heading. Never in the header, hero, menu, footer, favicon, `og:image` or `twitter:image`. Rendered image at most 180×90 px at every width (checked at 360, 375 and 1280); tile at most 210 px wide.
    ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 3 (the docs writer): the old "Smaller than the church emblem" line, replaced by IP ruling 2's 180×90 px cap.
    - **Rule:** never draw, redraw or alter the VUSH logo. Only the official file, unchanged, in the VUSH section only (IP ruling 2026-11-12). Never re-encode, crop or tint the file; size it by CSS only.
    - Go-live conditions for the logo and the membership line: `design/site-spec.md` section 9.
10. **Pastor title:** `pastor.title` is "Pastor" in Tosk, Gheg and English (Rob, 2026-11-12). It was "Pastor | Predikues | Bachelor në Teologji".
11. **Statement of Faith (`#besimi`, KJT-SI-004 phase 2, 2026-11-12):** VUSH's own text, word for word. Order: heading; `.t-lead` (`faith.lead`; no [verify] tag since 2026-12-10, item 19); one `blockquote.faith-quote` (`cite` = the VUSH PDF; left rule 3px `--accent-ink`) holding `.faith-intro` ("Ne besojmë në…", serif italic) and `ol.beliefs` with 7 items; each item has a `.faith-topic` label (`about.beliefs.item1` to `item7`; small, accent colour, so it reads as our label, not as quoted text) and `.faith-text` (`faith.text1` to `text7`); English only: `.faith-note` (`faith.translation_note`); then `.faith-source` (`faith.source`) and `.faith-link` (`faith.link_label`, link to the PDF, 44px tall row). Gheg: the blockquote has `lang="sq"` and the topic labels `lang="sq-x-geg"`.
12. **Rebuild and checks:** same as 9.6 (items 5 and 6). `node tools/build-site.js` then `node tools/checks/linkcheck.js` and `node tools/checks/cdp-check.js`. Both check scripts exit non-zero on a problem.
13. **Address and map (`#adresa`, KJT-SI-004 edits 9 and 11; compliance ruling 1):** two columns. Left: heading, the address row (pin icon, `loc.label_address`, street, town), then one red button `.btn.btn-primary[data-directions]` "Open in Google Maps" (`map.open_link`, pin icon, `MAP_OPEN`, new tab). It replaced "Merrni udhëzime" / "Get Directions" (`loc.btn_directions`, retired). Right: `.map-panel[data-map]` holding `.map-frame` (4:3, 6px corners, 1px border; `data-map-src` = `MAP_EMBED`, `data-map-title` = `map.title`) with the drawn stand-in inside; under it `.map-actions` with a `.btn.btn-secondary.map-show` "Show map" (`map.show_btn`), and after it, as a sibling of `.map-actions` (not inside it), `.map-note` (info icon + `map.notice`, small muted text). Button and note carry `hidden` in the HTML; `site.js` shows them, so without JS only the stand-in and the red button show. Pressing "Show map" replaces the stand-in with an iframe (title from `map.title`, `loading="lazy"`, `referrerpolicy="strict-origin-when-cross-origin"` (compliance ruling, updated), filling the frame), hides the button and moves focus to the map. `site.js` accepts only a `https://www.google.com/maps/embed?` address. Not remembered; every page view starts with the stand-in. No separate open link in the panel. The page has exactly two Google Maps links: this red button and the English Club address (item 6). Links: `tools/contact-links.js` (9.1).
    ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 3 "Prayer Group address" (the docs writer): "exactly two Google Maps links". There are three, with the Prayer Group address (in the files, not live yet).
14. **Remembered language (KJT-SI-004 edit 10; compliance ruling 2):** the build writes `data-lang-codes` (the published codes) on every page's `<html>`, and `data-lang-redirect` (`code=folder/index.html` for each non-default version) on the default (Tosk root) page only. `site.js` saves a pick from a link marked `data-lang-pick` (the dropdown links and the review notice's link only; never the Qiriazi link or any other `hreflang` link) as `lang=<code>; Path=/; Max-Age=31536000; SameSite=Lax` (add `; Secure` there the day HTTPS lands, go-live item G-3), only if the code is in `data-lang-codes`. On the root page it runs first, in the head (before the stylesheets), and sends a visitor whose saved code is in the redirect table to that page, keeping a plain section anchor such as `#adresa`; anything else stays. Other pages never redirect. On `file:` pages the same value lives in localStorage (works in Chrome; Firefox may not remember from disk). Blocked storage just means the pick is not remembered. No banner (compliance ruling 2).
15. **New-tab rule (KJT-SI-004 edit 13):** every external `http(s)` link is written by the build's `extLink` helper: `target="_blank" rel="noopener noreferrer"` and, at the end of the link, `<span class="vh"> (opens in a new tab)</span>` (`a11y.new_tab`, in the page's language; when the link has its own `lang`, the note gets the page's `lang`). Never hand-write an external `<a>`. Internal links (`#` jumps, the language menu, the brand link), `tel:` and `mailto:` never get a `target`. 8 per page today: the map button, the English Club address, the faith PDF, the VUSH logo, the Qiriazi link, the vush.al text link, Facebook in `#kontakt` and in the footer. Every earlier "same tab" note (Qiriazi, vush.al, Facebook) is retired.
    ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 3 "Prayer Group address" (the docs writer): "8 per page today" and its list. It is 9, with the Prayer Group address (in the files, not live yet).
16. **FAQ (`#pyetje`, KJT-SI-004 edit 12):** five `<details>`, q5 first and open, then q1 to q4. Every answer is one plain paragraph (`pv.faq.a1` to `a5`), no placeholder block. Text: copy deck 21.6.
    ⚠ PARTLY SUPERSEDED 2026-12-11 by design/site-spec.md section 3 "Dress-code answer, structured" (the docs writer): "Every answer is one plain paragraph (`pv.faq.a1` to `a5`)". Answer 1 is structured (title, 2 paragraphs, 4-item list, principle line, verse blockquote); answers 2 to 5 stay one plain paragraph.
17. **Contact (`#kontakt`):** heading (`footer.col_contact`), `contact.subtitle`, then the address, phone and email rows (phone and email are `.contact-link` links, 44px tall), then the Facebook button (new tab). The `contact.example_note` line is gone.
18. **History hidden and bands by position (2026-12-10):** the build switch `showHistory` in `tools/strings/languages.json` (read in `tools/languages.js`; absent means on) is `false`. Off, the build leaves out `#historia`, its placeholder block, the shared-meal photo, the "History" / "Historia" jump-menu entry and the hero's second button ("About Us" / "Rreth nesh"). Strings stay in the files. Back on: `"showHistory": true`, rebuild, run both checks (the build is then byte-identical to before). Section bands (`band` classes) now alternate by position among the sections actually built (a counter in `tools/build-site.js`); linkcheck fails if two neighbouring sections share a band. Both checks read the switch: off means the expected section list has no `historia`. linkcheck also expects 0 placeholder blocks per page, and FAILS on any history trace: `id="historia"` or a `#historia` link, the `crop-meal` class or `shared-meal.jpg`, a second hero button, any placeholder class or lorem/ipsum text, and the page's own-language strings for `about.story.heading` (for example "Our Story" / "Historia jonë"), `jump.history` ("History" / "Historia") and `hero.btn_secondary` ("About Us" / "Rreth nesh"). It matches those strings of the page's own language, anywhere on that page (linkcheck searches the whole generated page, not only a section). In the live build there is no `#historia`, no history jump entry, no "About us" button, 0 placeholder blocks per page, and the photos are the bay hero and the pastor only.
19. **Round 3 (2026-12-10; in the files, NOT live).** Rob: "Remove all [verify] tags". Details and strings: copy deck 21.13.
    ⚠ PARTLY SUPERSEDED 2026-12-10 by design/style-notes.md section 9.8 item 19 (the docs writer): "NOT live". Round 3 is LIVE since 2026-12-10 10:48:52 UTC (release `releases/20261210T104852Z`). linkcheck also pins the exact Tosk and Gheg `pv.faq.a3` and `pv.faq.a4` now, not only the English (item e below).
    - **a. No `[verify]` tag.** The build no longer writes it. linkcheck fails on any `[verify]` text or `class="mark"` element on a page; the browser check fails on `[verify]` in the page text or any `.mark` element (`verify-tag-on-page`). ⚠ The VUSH membership is still not verified; only the visible tag is gone.
    - **b. Wordmark per language.** Header (`span.wm` with `wm-a` name and `wm-b` town) and footer (`wm1`, `wm2`): a version with its own `brand.name` and `brand.city` keys (English: "Triumphant Life Church" / "Saranda") shows them with no `lang` attribute. A version without them (Tosk, Gheg, and the 10 held) shows "Kisha Jeta Triumfale" / "Sarandë", tagged `lang="sq"` on a non-Albanian page. linkcheck checks both.
    - **c. Albanian sign name (English only).** A version with `loc.sign_name` writes it once, as `span.sign-name` (`lang="sq"`) on the first line of the `#adresa` address block, above the street. linkcheck: exactly one `sign-name`, and "Kisha Jeta Triumfale" exactly once on that page; no "Sarandë" in the page text of a version with its own `brand.city`.    - **d. Phone text per language.** "+355 69 573 1274" on a non-Albanian page, "069 573 1274" on Albanian pages; the `tel:` link is always `+355695731274`. linkcheck compares `loc.phone` to that rule.
    - **e. English wording pins.** linkcheck pins the English `brand.name`, `brand.city`, `loc.sign_name`, `loc.city`, `pv.faq.a3` and `pv.faq.a4`, and fails if the English `faith.lead` says "translated from Albanian" again.
    - **f. Ribbon.** Off in the files (`showConceptRibbon` false, 9.4); both checks expect none.
20. **Events section (`#ngjarjet`, 2027-01-01; LIVE).** It replaces `#klubi`; the old anchor is dropped, with no redirect. Live since 2027-01-01 12:35:23 UTC, release `releases/20270101T123518Z`.
    ⚠ PARTLY SUPERSEDED 2027-01-01 by deploy/apache/README.md (the docs writer): "release `releases/20270101T123518Z`" is the release Events first went live in. The current release is `releases/20270101T144106Z`.
    ⚠ PARTLY SUPERSEDED 2027-01-02 by deploy/apache/README.md (the docs writer): the current release in the mark above. It is now `releases/20270102T112937Z`.
    - **a. Layout:** `h2` (`events.heading`) inside `div.sec-head`, which gives the 40px gap above the tiles, under the red line (Rob asked for the space, 2026-12-16). Then `.grid-2` with two `.times` cards: side by side when there is room, one column when narrow. One small rule in `site/assets/style.css` adds a 16px gap between the English Club description and its Day row.
    - **b. Order and content:** day order. First the Prayer Group: `h3.t-h3` and rows Day / Time / Location (`events.prayer.name`, `.day`, `.time`; the Location row is `club.label_place` and `club.place`, KJT-13). Then the English Club: `h3.t-h3` (`club.heading`), its paragraph, rows Day / Time / Location (`club.label_place`), and the address link, unchanged.
    - **c. Place, and no invented details:** Rob, 2027-01-01, asked "Where does the Prayer Group meet?": "at the church". The tile has no description, street address or link, so the page still has exactly two Google Maps links. The Location row is in the files on branch `KJT-13-prayer-group-place`, NOT live yet; the live page still shows name, day and time only.
      ⚠ PARTLY SUPERSEDED 2027-01-02 by deploy/apache/README.md (the docs writer): "NOT live yet" and the rest of that sentence. Live since 2027-01-02 11:29:43 UTC.
      ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 3 "Prayer Group address" (the docs writer): in item c, "no ... street address or link" and "exactly two Google Maps links"; and in item b, the Prayer Group's rows (no address link listed there). The tile now has the address link under Location, as in the English Club tile, and there are three (in the files, not live yet).
    - **d. Jump menu:** key `jump.club`, text "Events" / "Ngjarjet".
    - **e. Checks:** both scripts test the new id, both events and their order, the label, and no leftover `klubi`.
