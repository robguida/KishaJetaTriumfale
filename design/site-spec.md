# Site spec: Kisha Jeta Triumfale concept site

**Living spec.** Update this file on every requirements change (new rule, scope change, decision). Status: concept site, simplified to ONE scrolling page per language, with gibberish slots where the church has not given text yet. Current ticket KJT-SI-004 (simplify the site; phase 2 added real VUSH text with the official logo, VUSH's history before 1992, VUSH's Statement of Faith quoted word for word, a link on Gjerasim Qiriazi, and set the pastor's title to "Pastor"; edits 9 to 13 added the real address, phone and email, a click-to-load Google map, a remembered language, the real FAQ answers and new tabs for every outside link; edits 14 to 18 added the English Club address with a map link, the pastor's real photo, a new dress-code answer, a working "Back to top", and removed the emblem stand-in), on top of KJT-GL-003 (go-live prep: Apache login + language dropdown); both uncommitted. Edit 19 (2026-11-29) swapped the pastor photo to a sea photo. Last updated 2026-12-10. On 2026-12-10 (08:50:51 UTC) the login came off and jeta.church became PUBLIC (HTTPS on). The "Our Story" section is hidden by the build switch `showHistory` (now `false`; section 3). Only Tosk, Gheg and English shown; 10 languages held.
Earlier status line (to 2026-12-09): on 2026-11-29 (17:07 UTC) the login-protected preview at jeta.church was redeployed with the one-page build including edit 19 (the new pastor photo). The login is still on and HTTPS is on.
⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): "the login-protected preview" and "The login is still on" in the earlier status line above. Since 2026-12-10 08:50:51 UTC the login is off and the site is public.
Related files: `design/style-notes.md` (look, photos, rebuild steps), `design/copy-deck.md` (all words), `CLAUDE.md` (project rules).

## 1. Purpose and audience

- **Purpose:** a concept site that shows the pastor what the church's website could look like. It is not public and not the church's official site.
  ⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): "It is not public". Since 2026-12-10 jeta.church is public (login removed). It is still a concept site, not the church's official site; the concept ribbon was switched off in the files the same day but is still shown on the live site until the next deploy (section 6). Deploys and translations are on hold until Rob says his review of the whole site is done (Rob, 2026-12-10).
- **Readers (of the future site):** people in and around Sarandë, Albania, including visitors who speak English.
- **Main job of the site:** help a first-time visitor find the Sunday service and feel welcome.

## 2. Languages and switcher

- **Shown on the site today: 3** (1 page each, so 3 pages: `site/index.html`, `site/geg/index.html`, `site/en/index.html`). Rob: "Yes show only Tosk, Gheg and English." The list and order are in `tools/strings/languages.json` (the dropdown follows it). An entry with `"published": false` gets no page and no menu item. 10 more are held (below); if all 13 were published, that would be 13 pages.
  1. Tosk (standard Albanian): `site/`, `lang="sq"`. The default.
  2. Gheg: `site/geg/`, `lang="sq-x-geg"`.
  3. English: `site/en/`, `lang="en"`.
  4. to 13. **HELD, not on the site** (`"published": false`). Rob's list (2026-10-28), in his order: Polish (`pl`), Czech (`cs`), Italian (`it`), German (`de`), Greek (`el`), Serbian (`sr-Latn`, folder `sr`), Macedonian (`mk`), Swedish (`sv`), Norwegian Bokmål (`nb`, folder `no`), Danish (`da`).
- **Rob's instruction:** "keep Tosk, Geg and En, but add these other options".
- **Decisions:** Serbian is in Latin script (most read online, readable across the region). Norwegian is Bokmål. The dropdown shows Tosk, Gheg, English, then Rob's list in his order.
- **Held (Rob: "Wait stop doing the transalations until the site is ready"):** translations and native checks wait until the site text is final. The 10 strings files stay in `tools/strings/`, untouched. They still carry the OLD 7-page keys and lack the KJT-SI-004 keys (copy deck section 21), so each must be updated from the final text before any is published. To bring one back: update it, set `"published": true` (and later `"nativeReviewed": true` after a native check) and rebuild.
- **How they were translated:** software-assisted, from the English and Albanian strings, then an independent review for facts, meaning and script. The text of the 10 held languages lives only in their strings files (`tools/strings/<file>.json`).
- **Review notice (applies once a held language is published):** each of the 10 has `"nativeReviewed": false` in `languages.json`. Every page in it would show a small notice: "This page was translated with the help of software and has not yet been checked by a native speaker. The Albanian version is the original." (in that language), with a link to the same page in Tosk. When a native speaker checks a language, set its flag to `true` and rebuild; the notice disappears.
- **Greek and fonts:** see `design/style-notes.md` 9.6.
- Adding a language = one strings file + one entry in `languages.json` (steps: `design/style-notes.md` 9.7). Right-to-left languages can be flagged; the rest of the site is not yet tuned for them.
- **Language dropdown** in the header (replaces the old TOSK · GEG · EN buttons). It opens a list of the published languages' full names (3 today), each written in its own language. Each entry opens that language's one page. The current one is marked. The button reads the word for "Language" in each page's own language, then the current name (e.g. "Gjuha: ...", "Language: ...", "Γλώσσα: ...").
- **Remembered language (KJT-SI-004 edit 10).** Rob: "Save the language I select into a cookie so I do not have to keep changing it".
  - A pick in the dropdown is saved as a cookie `lang=sq`, `lang=sq-x-geg` or `lang=en` (`Path=/`, one year, `SameSite=Lax`). No `Secure` yet: the site is HTTP only. Add `Secure` the day HTTPS lands (section 9, item 11).
  ⚠ PARTLY SUPERSEDED 2026-12-10 by site/assets/site.js (the docs writer): "No `Secure` yet: the site is HTTP only. Add `Secure` the day HTTPS lands". HTTPS is on, and `site/assets/site.js` already adds `; Secure` to the cookie when the page is on https. On plain http (a local test server) it stays off, because the browser would not keep a Secure cookie there.
  - The cookie is set only when the visitor picks. Picking Tosk saves `sq` too, so a visitor can always get back to Tosk.
  - Only links marked `data-lang-pick` count as a pick: the dropdown links and the review notice's link. No other link with `hreflang` (for example the Qiriazi link) is ever saved; linkcheck counts them.
  - The redirect keeps a plain section anchor (root `#adresa` opens `<folder>/index.html#adresa`). `site.js` loads first in the head, before the stylesheets, so a redirect does not wait for CSS.
  - Only the Tosk root page redirects, to the saved Gheg or English page. The Gheg and English pages never redirect, so every page opens by direct link and nothing can loop. An unknown or held value is ignored. The redirect target comes from a fixed table the build writes, never from the cookie text.
  - Pages opened from disk (`file:`) keep the pick in localStorage instead. This works in Chrome; Firefox may not remember from disk.
  - No consent banner (compliance ruling 2: a "remember my choice" cookie the visitor asked for is exempt). It is listed on the privacy page at public launch (section 9, item 9).
- Every page also lists all published versions in its head (`hreflang`), with the Tosk page as the default.
- The church name and the street stay in Albanian on every version. (The sign tagline and the Bible verse are no longer shown on the site; see section 3.)
- All Albanian text is checked by the Albanian linguist.

## 3. Pages and sections

**ticket KJT-SI-004.** Rob: "I want to really simplify the site so that it just has the information we need. Right now I think we have more things to click than information we can put on the page." Then: "So,first give me a skeleton filled out with gibberish that we can replace" / "WHere you don't have info, that is."

**One scrolling page per language** (3 pages today). The 6 inner pages (about, ministries, sermons, events, contact, plan your visit) are gone, and the build removes any stale copy. Section ids are Albanian in every language.

The page has the concept ribbon, a header (church name only as the brand, language dropdown, and an "on this page" jump menu; on phones the jump menu sits inside the menu sheet), the sections below in this order, and a short footer (church name and tagline, service time, English-translation line, the church's contact data (address, phone link, email link), Facebook link, back to top).
  ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "The page has the concept ribbon". The ribbon is off in the files since 2026-12-10 (`showConceptRibbon` is `false`; section 6) but is still shown on the live site until the next deploy.
  ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 3 "Emblem removed" (the docs writer): the footer's old "emblem stand-in note" and the emblem in the header.

| # | Section (id) | What it holds | Real or placeholder |
|---|---|---|---|
| 1 | Hero (`#ballina`) | Headline, Sunday 10:00, English-translation line, two buttons (Plan Your Visit jumps to `#oraret`; About Us jumps to `#historia`), bay photo | Real |
| 2 | Worship times (`#oraret`) | Heading and the times card (Sunday, 10:00, Albanian usually with English translation). Nothing else | Real (Rob's facts) |
| 3 | Address (`#adresa`) | Street, town, the red "Open in Google Maps" button, the map panel (drawn stand-in; "Show map" button and note load Google's map) | Real (Rob, edit 9). Map pin not yet confirmed by the church |
| 4 | Pastor (`#pastori`) | Name, title ("Pastor" in all 3 languages), three bio paragraphs, his photo | Real (Rob's text; photo from Rob, edit 19). The church still confirms it is happy with the photo (section 10, item 21) |
| 5 | History (`#historia`) | Gibberish block + flag, shared-meal photo | Placeholder. **HIDDEN since 2026-12-10** (`showHistory` is `false`; not built) |
| 6 | Statement of faith (`#besimi`) | Lead line naming VUSH as the source + [verify]; one quote: "Ne besojmë në…" and VUSH's 7 articles, each under our own small topic label (Bible, God, Jesus Christ, Salvation, Holy Spirit, Church, Resurrection); English only: an "unofficial translation" note; a source line; a link to VUSH's PDF | Real (VUSH's own text). Not yet confirmed as the church's own |
| 7 | VUSH (`#vush`) | Heading; the official VUSH logo on a white tile, linked to https://vush.al/; 4 paragraphs about VUSH (2 and 3 are its history), with a link on the first "Gjerasim Qiriazi"; a text link to https://vush.al/; a small source line naming 3 sources; the membership line marked [verify] | Real text about VUSH. Membership not verified |
| 8 | English Club (`#klubi`) | One paragraph (Rob's text) and a day / time / place table: Wednesday, 5:30 PM (17:30 in Albanian), Kisha Jeta Triumfale; under the place, the address on one line with a map pin, linked to Google Maps (new tab) | Real (KJT-SI-004 edits 8 and 14) |
| 9 | FAQ (`#pyetje`) | Five questions and answers. The English-translation one is shown first (open). | Real (q5 from Rob's facts; answers 1 to 4 Rob's, edit 12) |
| 10 | Contact (`#kontakt`) | Address, phone (tap-to-call link), email (`mailto:` link), Facebook link | Real (Rob, edit 9) |

⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): table rows 1 and 5 above for the live build: the hero's "About Us" button and the whole History section are not built while `showHistory` is `false`.

**History hidden (2026-12-10).** Rob: "Let's hide the "Our Story" section of the site". The build switch `showHistory` in `tools/strings/languages.json` (read in `tools/languages.js`; absent means on, like `showConceptRibbon`) is `false`. Off, the build leaves out: the `#historia` section ("Our Story" / "Historia jonë"), its placeholder block, the shared-meal photo beside it, the "History" / "Historia" jump-menu entry, and the hero's second button ("About Us" / "Rreth nesh"; it only linked to `#historia`, so it is left out, not retargeted). The strings stay in the files. To bring History back: set `"showHistory": true`, rebuild, run both checks; the build is then byte-identical to before. Both checks read the switch: off means the expected section list has no `historia`. linkcheck also expects 0 placeholder blocks per page, and FAILS on any history trace: `id="historia"` or a `#historia` link, the `crop-meal` class or `shared-meal.jpg`, a second hero button, any placeholder class or lorem/ipsum text, and the page's own-language strings for `about.story.heading` (for example "Our Story" / "Historia jonë"), `jump.history` ("History" / "Historia") and `hero.btn_secondary` ("About Us" / "Rreth nesh"). It matches those strings of the page's own language, anywhere on that page (linkcheck searches the whole generated page, not only a section). Table rows 1 and 5 above describe the build with the switch ON.

**Section bands (2026-12-10).** Each section's band (light or dark stripe) is chosen by its position among the sections actually built (a counter in `tools/build-site.js`), not fixed per section. linkcheck fails if two neighbouring sections share a band. So hiding History does not leave two same-coloured sections side by side.

**Placeholder rule.** Gibberish slots, clearly flagged, are swapped for real text when the church gives it. A slot is a lorem-ipsum block (marked `lang="la"` and hidden from screen readers), a visible small flag line ("Placeholder text — to be replaced"), and a dashed edge. Screen readers get one plain note instead (keys `ph.flag`, `ph.sr_note`).
Today the history block is the only placeholder, and it is hidden, so **0 placeholder blocks per page are shown**. The rule still applies if History (or any slot) returns.

**Dropped in KJT-SI-004:** the 6 inner pages; both sample forms; the welcome block and Bible verse; the sign-tagline band; the footer about line and quick-links columns; the header "Plan Your Visit" button; the ministries, sermons, events, leaders, mission and first-visit sections. In the review fix loop, also: the English-speaker band under the hero, the English-translation callout, the lead line in `#oraret` and the long translation paragraph. Two church photos only: the bay hero and the shared meal beside History (plus the pastor's own photo since edit 15, section 5).
  ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "the shared meal beside History". With History hidden (`showHistory` false) the shared-meal photo is not shown; it appears again only with `showHistory` true.

**VUSH section (KJT-SI-004 phase 2, 2026-11-12).** Rob: "For the VUSH section, use this page and their logo and flesh out a information about VUSH, and a link to their official site: https://vush.al/".
- **Text:** written fresh by the Albanian linguist. No sentence is copied or translated from any source (IP attorney's rulings 1 and 2). VUSH's president is not named, on purpose. Keys: copy deck 21.9.
- **History (Rob, edit 4):** "With Vush, provide a paragraph on what happened to it before 1992. Let's do at least a paragraph or 2 on it's history." Paragraph 2 covers 1892 to communism: the founding by Gjerasim Qiriazi and patriots, the church, girls' school, Sunday school and newspaper in Korçë, the 1908 Congress of Manastir, growth to several hundred by 1940, persecution, the 1967 ban on all religious practice, and the Korçë church shrunk to about five men. Paragraph 3 covers religious freedom returning, the 1992 restart, and churches in every city today.
- **Sources:** vush.al; the U.S. Department of State report (2000) and the Konrad Adenauer Foundation (2025) for the 1967 ban. Albanian Wikipedia was a fact check only, so it is not named. The source line (`vush.source`) lists the three, plain text, no links. If links are ever added, the State Department one goes to an official state.gov copy (IP ruling 2).
- **Qiriazi link (Rob, edit 5):** "Create a hyperlink using "Gjerasim Qiriazi" to go to https://sq.wikipedia.org/wiki/Gjerasim_Qiriazi". The build links the first mention only (any word form, e.g. "Gjerasim Qiriazit"), in a new tab like every outside link (edit 13), same look as the vush.al link. The strings stay plain.
  ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 3 "New-tab rule" (the docs writer): the earlier "same tab" for this link.
- **Logo:** the official file from vush.al, saved byte for byte as `site/assets/img/vush-logo.jpg`. Sized by CSS only, on a white tile (`--logo-plate`) in light and dark mode, no filters. **Placement rule (IP ruling 2, condition 2):** once, only in `#vush`, after the heading. Never in the header, hero, menu, footer, favicon, `og:image` or `twitter:image`, and never next to or merged with the church emblem. The rendered image is at most 180×90 px at every width; the tile is at most 210 px wide.
  ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 3 (the docs writer): the old "smaller than the church emblem" condition, replaced by IP ruling 2's 180×90 px cap.
- **Membership is not verified.** No source names Kisha Jeta Triumfale or a member church in Sarandë. The membership line keeps its [verify] mark. Until membership is confirmed, the section is information about VUSH, not a membership claim. Never write "approved by", "endorsed by" or "official partner".
- **Before go-live:** see section 9 (go-live checklist).
- **Lausanne Covenant (VERIFIED 2026-11-12):** VUSH's 2019 statute (preamble and Article 8) requires members to accept the 1974 Lausanne Covenant. Nothing from it is on the site. Its section 5 is on social responsibility, so any future quote from it must follow the "no social justice" rule (section 4).

**Statement of Faith (KJT-SI-004 phase 2, 2026-11-12).** Rob, edit 3: "For "Statement of Faith" look through the VUSH site and see if you can find it". (Edit 6 was a Google AI link that did not load; nothing was used from it.)
- **Text:** VUSH's own "Deklarata e Besimit e VUSH", all 7 articles word for word, VUSH's spelling kept (including "tij" / "Tij"). Source: https://vush.al/wp-content/uploads/2020/08/Deklarata-e-Besimit-te-VUSH.pdf. Linked, never re-hosted.
- **Layout:** heading; lead line naming VUSH as the source (never "our faith") + [verify]; one `blockquote` (cite = the PDF) holding "Ne besojmë në…" and the 7 articles, numbered, each under our own small topic label (labels look like ours, not part of the quote); English only: the note "This is an unofficial translation. The Albanian original is the official text."; the source line; the PDF link.
- **Gheg:** shows the standard Tosk quote, marked `lang="sq"`. No Gheg rendering of the quote is published. Gheg's lead and topic labels stay in Gheg.
- **English:** the linguist's literal translation, called unofficial. Not WEA's wording.
- **[verify]** stays until the pastor confirms the church holds this statement. Then the lead becomes "Our church holds the Statement of Faith of the Evangelical Brotherhood of Albania (VUSH)" (in Albanian from the linguist). Never "approved by VUSH".
- Retired: the faith placeholder block and the `about.beliefs.intro` line.

**Pastor title (2026-11-12).** Rob: "Change the titles under Elmas Shehu to just "Pastor"". The title is now "Pastor" in Tosk, Gheg and English (was "Pastor | Predikues | Bachelor në Teologji"). The bio is unchanged.

**Where the two facts show now.** Sunday 10:00: hero, times card, footer. "English translation usually available": hero, times card (Language row), footer, FAQ question 5.

**Contact data (KJT-SI-004 edit 9, 2026-11-12).** Rob: "WHere to find us: / Address: Rruga Musa Demi 1, Saranda, Albania / Phone: 0695731274 / Email: kishasarande@gmail.com".
- Street: Rruga Musa Demi 1 (Albanian on every page, `lang="sq"` on English). Town line: Sarandë, Shqipëri (Tosk) / Sarandë, Shqipni (Gheg) / Saranda, Albania (English, Rob's spelling). No postcode.
- Phone shown as "069 573 1274", linked as `tel:+355695731274` (international form, so it works from any phone). Email kishasarande@gmail.com, linked as `mailto:`.
- Shown in `#adresa` (street and town), `#kontakt` and the footer (street, town, phone, email). The "these are examples" note is gone.

**Map (KJT-SI-004 edits 9 and 11; compliance ruling 1).** Rob: "Update the map to be a real Google Map so the end-user can zoom in and out". Then: "Leave the "SHOW MAP" button, since we want to warn people about tracking cookies and IP address. Still, remove the link "Open in GOogle Maps", because it is too busy. … Or just change "GET DIRECTIONS" to "OPEN IN GOOGLE MAPS"".
- **Click-to-load.** On load the map panel shows the drawn stand-in, and nothing is requested from Google (fonts aside, see section 9, item 10). With JavaScript, a "Show map" button and a one-line note appear under it: "The map is provided by Google. Loading it lets Google receive your IP address and set cookies." (`map.notice`). Pressing the button swaps in Google's map, which visitors can zoom and move. It is not remembered: every page view starts with the stand-in. Without JavaScript the button and note stay hidden.
- **The map** is Google's official "Share > Embed a map" iframe (`https://www.google.com/maps/embed?pb=…`): no API key, no account. Its address is kept in ONE place, `tools/contact-links.js` (`MAP_EMBED`), with the open link, the `tel:` and the `mailto:` link. To change it: in Google Maps, open the place, Share > Embed a map > Copy HTML, paste only the `src` value there, rebuild and run both checks.
- **One button: "Open in Google Maps"** (red, key `map.open_link`), under the address in `#adresa`. It replaced "Get Directions" (`loc.btn_directions`, retired). It opens Google Maps in a new tab, works without JavaScript and before the map loads. There is no separate open link inside the map panel.
- **Exactly two Google Maps links per page** since edit 14: this red button and the English Club address in `#klubi` (below). Both go to the same address (`MAP_OPEN`).
- **The loaded map iframe** has `loading="lazy"` and `referrerpolicy="strict-origin-when-cross-origin"` (compliance ruling, updated 2026-11-12; set in `site/assets/site.js`).
- **Pin:** Google's own panel said the pin location is "not precise". The church confirms the pin before go-live (section 9, item 14).

**English Club address (KJT-SI-004 edit 14, 2026-11-12).** Rob: "For the English Club, add this below "Kisha Jeta Triumfale" "Rruga Musa Demi 1 Saranda, Albania". The address can be on one line, and a map pin so clicking it opens Maps in a new tab".
- In `#klubi`, under the Place row: one line, `loc.address`, `loc.city` (the same keys as `#adresa`; Tosk "Rruga Musa Demi 1, Sarandë, Shqipëri", Gheg "…, Sarandë, Shqipni", English "Rruga Musa Demi 1, Saranda, Albania"), after a small map pin.
- Pin and address are ONE link to `MAP_OPEN`, in a new tab (made by `extLink`). Its accessible name is the visible address plus the hidden new-tab note; no `aria-label` (WCAG 2.5.3). The pin is hidden from screen readers. At least 44px tall.

**Pastor photo (KJT-SI-004 edit 15, 2026-11-12).** Rob: "Use this image for the pastor. You can crop this down, but zoom in on the guy in the cap and gown". The photo replaces the stand-in tile. Details and the exception to "crops are CSS only": section 5.

**Dress-code answer (KJT-SI-004 edit 16, 2026-11-12).** Rob: "Change "Dress comfortably. If you like casual attire, a suit or a dress, then wear that." to "Dress comfortably. Casual attire, a suit, or a dress, it's up to you."" Key `pv.faq.a1`, all 3 languages (copy deck 21.6).

**Back to top (KJT-SI-004 edit 17, 2026-11-12).** Rob: "The link "BACK TO TOP" is not scrolling to the top." Cause: `id="top"` sat on the sticky header, so the browser treated the target as already in view and scrolled only by the scroll margin. Fix: `<body id="top">` and `#top{scroll-margin-top:0}`. Rule: never put `id="top"` on the sticky header. Works without JavaScript.

**Emblem removed (KJT-SI-004 edit 18, 2026-11-12).** Rob: "You can remove, "[Emblem placeholder] · The real emblem will come from the church sign."" The drawn emblem stand-in is gone from the header and footer, with its footer note and its keys (`emblem.placeholder`, `emblem.note`) in the 3 live strings files. The header shows the church name only. The 10 held files still carry the unused `emblem.*` keys. The emblem question (section 10, item 10) is parked.

**FAQ answers (KJT-SI-004 edit 12, 2026-11-12).** Rob's wording, with small fixes in English ("suit", "a", and "The service runs about 1.5 hours.").
  ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 3 "Dress-code answer" (the docs writer): answer 1's earlier wording.
  The kids' answer is only "There is a play area for the children." Tosk and Gheg follow Rob's English; the Albanian linguist checks all Albanian before it ships. Keys `pv.faq.a1` to `a4`; text in copy deck 21.6. The FAQ has no placeholder any more.

**New-tab rule (KJT-SI-004 edit 13, 2026-11-12).** Rob: "Make all links to external sites use a new tab."
- Every link to another site (`http`/`https`) opens in a new tab: `target="_blank" rel="noopener noreferrer"`, plus a visually hidden note at its end, "(opens in a new tab)" in the page's language (`a11y.new_tab`), so screen readers say so.
- The build's `extLink` helper writes every such link. Never hand-write an external `<a>` tag.
- Internal links (`#` jumps, the language menu), `tel:` and `mailto:` never get a `target`.
- Today 8 per page: the map button, the English Club address, the faith PDF, the VUSH logo, the Qiriazi link, the vush.al text link, Facebook in `#kontakt` and in the footer. This replaces every earlier "same tab" rule (Qiriazi, vush.al, Facebook).

## 4. Facts and example data

- **Facts from Rob:** Sunday service at 10:00. English translation is usually available. The church's only web presence is its Facebook page. The pastor's bio (name, title, three paragraphs, supplied by Rob, 2026-11-12). The address, phone and email (edit 9). The FAQ answers (edit 12).
- **Example data:** none left in the text. The address, phone and email are real since edit 9 (section 3); the list of values and keys is `design/style-notes.md` section 9.1. Not yet confirmed: the exact position of Google's map pin. The drawn map stand-in is a drawing, not the real streets.
- **Rule:** no church fact beyond Rob's is invented. Unknown sections are gibberish slots with a visible flag (section 3). Wording still to be checked carries "[verify]" (VUSH membership line, Statement of Faith). The VUSH text is about VUSH (from its own site and two outside reports), not a fact about the church. The Statement of Faith is VUSH's text, not yet confirmed as the church's.
- **No "social justice" wording (Rob, edit 7, 2026-11-12):** "Remove anything that remotely states "social justice"". Standing rule, every language: nothing may state or suggest it. Quoted material that has it is trimmed by dropping that line, never reworded. A sweep on 2026-11-12 found none on the live site or in the 10 held files, so nothing was removed.
- **Denomination:** the pastor bio Rob supplied calls the church "ungjillore" (evangelical). That is the church's own text. No other section adds a denomination. (The earlier "the site names no denomination" line is partly out of date for that reason.)

## 5. Photos

- Six church photos, supplied by Rob from the church's Facebook page. Rob confirmed permission for the concept. **The one-page site uses two of them:** the bay hero (`sarande-bay.jpg`) and the shared meal beside History (`shared-meal.jpg`). The other four copies stay in `site/assets/img/` unused.
  ⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): "The one-page site uses two of them" (the bay hero and the shared meal). With History hidden the page shows only the bay hero and the pastor's photo. `shared-meal.jpg` is still uploaded and reachable by its direct address (no page links it). `kids-group`, `baptism`, `beach-group` and `gift-boxes` are not uploaded (404 live).
- **Photo swaps and the cache (2026-12-10):** browsers keep images for 30 days (`Cache-Control: private, max-age=2592000`). A photo replaced under the SAME file name can look old to returning visitors for up to 30 days. Give a swapped photo a new file name (or a version tag).
- **The pastor's photo (edit 19, 2026-11-29),** supplied by Rob: `site/assets/img/pastor-elmas-shehu.jpg` (432×540 JPEG), cropped and re-encoded from `design/elmas.jpg` (558×897, untouched; the left part of the church's Facebook baptism photo, `baptism.jpg`). Treatment C, 6px corners, 4:5 frame, at most 300px wide. Alt text `pastor.photo.alt` ("Pastori Elmas Shehu" / "Pastor Elmas Shehu"). Deployed to the login-protected preview on 2026-11-29.
  Retired (edit 15): `pastor-elmas-shehu.jpg` 513×640, from the graduation photo `design/WhatsApp Image 2026-11-02 at 19.42.05.jpeg`.
  ⚠ PARTLY SUPERSEDED 2026-11-29 by CLAUDE.md "Pastor photo (edit 19)" (the docs writer): the edit-15 file description in the line above.
- **One image that is not a church photo:** the official VUSH logo (`vush-logo.jpg`) in the VUSH section only (section 3). It is never drawn, redrawn or altered.
- Copies live in `site/assets/img/`; the originals in `design/` stay untouched. Crops and tints are CSS only, **with one deliberate exception: the pastor photo.** Its source (since edit 19, part of the church's baptism photo) also shows the woman being baptized; a CSS crop would still ship her in the file. So the file itself is cropped to the pastor (his head, upper body and his own left arm; no part of the woman being baptized: no hand, arm or clothing) and re-encoded with no camera, GPS or XMP data (linkcheck tests this). Every other file is unedited.
  ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 5 (the docs writer): the old "Nothing is edited or re-encoded" line.
- **Treatment A** (hero): grayscale with a dark shade under the text. **Treatment C** (photo beside text): cropped to the people. **Treatment B** (sea tint) exists but is not used.
- Every image has alt text in the page's language. Only the shared-meal photo has a caption (shown only with History on); the hero photo has none.
- RETIRED (edit 15): the pastor's placeholder tile and its label key `pastor.photo.label`.
- The mstar.org site is a style reference only. Nothing is copied from it.

## 6. Concept ribbon

- A strip at the top of the page: "Propozim dizajni · Kjo nuk është faqja zyrtare e kishës." (The ribbon text exists in every language.) It cannot be dismissed.
  ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): the strip being in the built files. Rob: "remove the ribbon". `showConceptRibbon` is `false`; no built page carries the strip since 2026-12-10. The live site still shows it (release `releases/20261210T085035Z` was built with it on) until the next deploy, and deploys are on hold until Rob's site review is done.
- One flag: `showConceptRibbon` in `tools/strings/languages.json`. It is `false` now (ribbon off in the files 2026-12-10; still shown live until the next deploy). Set it to `true` and rebuild to bring the strip back; the checks honour the flag. Never delete the ribbon by hand-editing pages (they are generated). More: `design/style-notes.md` section 9.4.

## 7. Forms

- **There are no forms.** KJT-SI-004 removed both sample forms (Contact and Plan Your Visit) and their script and styles. The checks confirm no form is on the page.
- Visitors reach the church by the address, phone, email and Facebook link in Contact. If the church later wants a form, it needs a back end first. Not decided.

## 8. Accessibility and phone width

- Works at 360 px wide with no sideways scroll and a 16 px side gutter.
- Light and dark modes both work.
- Tap targets: interactive controls are at least 44×44px (inline links inside body text are exempt).
- Skip link, one `h1` per page, labelled sections, visible focus, and the menu button reports open or closed.
- Images have alt text. Decorative icons are hidden from screen readers.
- Placeholder gibberish is `aria-hidden`; screen readers hear one plain note per section instead.
- The page opens from disk: language links are relative and section links are `#` jumps.
- Links to other sites open in a new tab and carry a hidden "(opens in a new tab)" note for screen readers (section 3, New-tab rule).
- Checked by `tools/checks/linkcheck.js` and `tools/checks/cdp-check.js`. They now verify the 3-page structure, the sections (10 with History on; 9 while `showHistory` is `false`, since 2026-12-10), the jump links, the English Club (its text, 3 values and the address link, no placeholder), the pastor photo (exactly one image in `#pastori`, the local file, alt `pastor.photo.alt`, no EXIF/XMP in the file; `pastor.photo.label` must be gone), no emblem stand-in, the placeholders (with History on: 1 block per page, history only, with its own flag and screen-reader note, lorem anywhere outside it fails; with History off, since 2026-12-10: 0 blocks, and any placeholder or lorem fails), the 5 FAQ answers (each one plain paragraph, no placeholder), no forms and no stale pages.
- **Contact and map checks (linkcheck):** the `tel:` and `mailto:` links exactly as in `tools/contact-links.js`, in `#kontakt` and the footer; the embed is Google's keyless `maps/embed?pb=` form; the only Google addresses allowed besides the font hosts are the exact embed and open-link addresses (never google.com as a whole); no API-key pattern in the pages or the hand-kept files; exactly two Google Maps links on the page: the map button (`data-directions` in `#adresa`, text `map.open_link`) and the club address (`data-club-map` in `#klubi`, text `loc.address`, `loc.city`, one hidden pin, no `aria-label`), both `MAP_OPEN`, new tab; no separate open link in the map panel.
- **Back-to-top checks:** linkcheck: `<body id="top">`, and no `id="top"` on the header. Browser check: every page at 360 and 1280 px, from disk with scripts on and off, and over http: scroll to the bottom, click "Back to top"; the page must end at scroll 0 with the address ending in `#top`, and the target must not be sticky or fixed.
- **New-tab checks (linkcheck and the browser check):** every external link has `target="_blank"`, `rel` with `noopener` and `noreferrer`, and exactly one hidden `a11y.new_tab` note at its end; at least 8 external links per page; internal, `tel:` and `mailto:` links have no `target`.
- **Map checks (browser check):** on every page load, in every mode and width, no request to any Google address except the two font hosts before "Show map" is pressed; then, per page at 360 and 1280 px, the iframe appears after the click with exactly the embed link, its title, `loading="lazy"` and `referrerpolicy="strict-origin-when-cross-origin"`; before the click, the club address link (new tab, name = the visible address, at least 44px tall); a no-JS pass (button and note hidden, map button there and opening a new tab, nothing from Google).
- **Remembered-language checks (browser check):** over a tiny local web server with cookies (no cookie before a pick; each pick writes its code; the root opens the saved language; picking Tosk writes `sq` and the root stays; invalid or held values never redirect; the Gheg and English pages never redirect), and the same rules from `file:` with localStorage.
- The browser check reported runs=114 at its last run, as reported by the engineer (main page runs, logo runs, map, no-JS, back-to-top and language rows together). Every pass continues past a failed item and records it as a FAIL row. Test values for the remembered language are read back after they are set (a value the browser would not take is a FAIL, not a silent pass).
  ⚠ PARTLY SUPERSEDED 2026-11-12 by this line (the docs writer): the earlier runs=94.
- **VUSH checks:** exactly one image in `#vush` (the local `vush-logo.jpg`, alt text from `vush.logo_alt`, inside a link to https://vush.al/, file fingerprint must match the official file); the logo referenced once on the whole page, only in `#vush`, after the heading; no "vush" in the page `<head>`; no placeholder text there; the [verify] mark still present; the Qiriazi link exactly once, on the first mention, same look as the other links and a new tab like them; https://vush.al/ and the Qiriazi page allowed as outside links. The browser check confirms the logo is at most 180×90 px (tile at most 210 px) at 360, 375 and 1280 px, has no filter, opacity change or blend on it or any parent, and sits on a fully opaque light tile in every theme (30 of the runs: 24 page runs and 6 logo runs).
- **Faith checks:** one blockquote in `#besimi` citing the PDF; source line and PDF link directly under it; [verify] present; no placeholder; every faith key on the page; Gheg quote marked `lang="sq"` and equal to Tosk; the translation note once on English, never on Albanian pages.

## 9. Go-live behind a login (ticket KJT-GL-003)

**Login REMOVED, site PUBLIC (2026-12-10).** Rob, 2026-12-10: "remove the lock so that it is public. Do not worry permissions or anything." On 2026-12-10 at 08:50:51 UTC the four login lines in the site's Apache include were replaced by `Require all granted`. The password file stays on the box, with a backup of the include beside it. The release `releases/20261210T085035Z` (History hidden) went live at 08:50:35 UTC while the login was still on. HTTPS is on (Let's Encrypt); http and www answer 301 to https://jeta.church/; HSTS 1 year. No `X-Robots-Tag`, no `robots.txt`: search engines may index the site. The bare server address never serves the church site (404). The concept ribbon was switched off in the files later the same day but is still shown on the live site until the next deploy (section 6); `[verify]` marks are still shown. The go-live checklist below was NOT changed by this decision; its items stay as written. Steps to put the login back: `deploy/apache/README.md`. In short: the include backup is `/etc/httpd/sites.d/jeta.church/site.inc.bak-20261210T085050Z` (beside `site.inc`) and the password file `/etc/httpd/jeta.church.htpasswd` was left in place. Restore the backup, then run `sudo apachectl configtest` and `sudo systemctl reload httpd` (Amazon Linux 2023). Check `https://jeta.church/` and `https://jeta.church/assets/style.css`: `401` without the password, `200` with it. On this box http and www answer `301` before the include is reached, so the README's step 7 http and www checks do not apply.
**Deploy rule (Rob, 2026-12-10):** "when we deploy the site, make sure to clear the cache for apache/ngix, so that every visitor gets a fresh page." Every deploy runs the "Cache check on every deploy" step in `deploy/apache/README.md`. Today nothing caches the site on the server (no Apache cache on, no nginx, no Varnish, no CDN). The real server is Amazon Linux 2023 with Apache (httpd); site folder `/srv/sites/jeta.church` with `releases/` and a `current` link.

- Rob: "I want it secured with an apache login. I want to put the site live, but want to keep people from seeing before it is ready."
- The whole site, assets included, sits behind an Apache login (HTTP Basic). No password or password file is in the repo; the login is made on the server at deploy time. Steps and files: `deploy/apache/README.md`.
- **Deployed** to jeta.church on Rob's shared web box, behind the login, over **HTTP only**. HTTPS waits on Rob's certificate choice. No username or password is written in the repo or the docs.
- What is live today: since 2026-11-29 (17:07 UTC) the one-page build (3 pages) including edit 19 (the new pastor photo), behind the login. The login is still on and HTTPS is on. The 10 held languages are not on the live site.
- Live behind a login is not public. The IP attorney's rulings (2026-11-12): the VUSH logo, the history text and the full faith quote with its English translation are OK for this login-protected preview.
  ⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): the bullets above that say the site is behind the login ("The whole site ... sits behind an Apache login", "Deployed", "What is live today") and "Live behind a login is not public". The login is off and the site is public since 2026-12-10; the paragraph at the top of this section is current. The 2026-11-29 text is kept as history.
- **Go-live checklist** (before the login comes off; IP ruling 2 merged list, replaces the 6-line list of ruling 1):
  1. The church confirms it may show the children's faces (section 10, item 12).
  2. VUSH membership is confirmed by the church AND by VUSH (church list or reply). If not: remove the membership line and the logo, and replace the faith quote with a link.
  3. One email to VUSH (https://vush.al/contact/) asks for: the logo, quoting the Statement of Faith whole, our English translation, and a check of the history wording. Keep the reply on file.
  4. No written OK for the logo means the logo comes off. Text and link stay.
  5. No written OK for the statement: it ships only if line 2 holds AND the pastor confirms the church holds it. Otherwise it is a link to the PDF only.
  6. The pastor approves the VUSH section and the faith section. Only then is `[verify]` removed and the "our church holds" wording used.
  7. The checks test the logo: only in `#vush` after the heading, at most 180×90 px, never in header, hero, footer, favicon or share image. (The ruling names 375 and 1280 px; the browser check also tests 360.)
  8. The project rule reads "Never draw, redraw or alter the VUSH logo; official file only", and `linkcheck.js` matches it.
  9. **G-1 Privacy page** published in all 3 languages, linked from the footer and the map note. Contents: who runs the site and how to reach them (the church's contact details); server logs (IP, time, page, browser) and how long they are kept; Google Maps loads only after the click, with a link to Google's privacy policy; the language cookie line ("if you pick a language, we save it in a small cookie on your device for one year so the site opens in that language next time. It is not used for anything else. You can delete it in your browser settings."); visitor rights and the right to complain to Albania's data protection commissioner (idp.al) or the visitor's own EU authority.
  10. **G-2 Self-host the fonts** (Oswald, Source Sans 3, Cormorant Garamond as local woff2 files). Today Google Fonts receives every visitor's IP address on page load, with no click. The preview rule "stylesheets only from Google Fonts" (CLAUDE.md) stays for previews; G-2 applies before public.
  11. **G-3 HTTPS on**, then add `Secure` to the language cookie (one line in `site/assets/site.js`). (The login password also travels readable over HTTP until then.)
  12. **G-4 Server log retention:** confirm the web box rotates and deletes its access logs on a set schedule (for example 14 to 30 days), and state that period on the privacy page.
  13. **G-5 The church approves the privacy page wording**; it is a promise in the church's name.
  14. **The church confirms the map pin.** Google's embed panel called the pin location "not precise".
  15. **G-6 The pastor's written OK** (a text message is enough) to show his photo, name and bio, and he approves the bio wording. The OK covers the photo actually in use (since edit 19: the sea photo cropped from the church's baptism photo).
  16. **The pastor photo's photographer:** find out who took the photo in use and get their OK, or swap in a photo the church supplies. Since edit 19 the photo comes from the church's own Facebook baptism photo, so ask the church who took it.
  16a. **The woman being baptized:** the pastor crop never shows any part of her (no hand, arm or clothing). Next to the church's public baptism photo, even her hand shows who she is and that she was baptized. That is religious belief, which is special-category data under GDPR and Albania's Law 124/2024. A wider crop needs her written OK, through the church, first.
  17. **Never publish an uncropped pastor source photo.** Keep these out of `site/` and out of any public repo: `design/elmas.jpg` (shows the baptized woman's hand and arm), `design/WhatsApp Image 2026-11-02 at 19.42.05.jpeg` (another man's face) and `design/WhatsApp Image 2026-11-17 at 21.43.14.jpeg` (a woman's face). All three are listed in `.gitignore`.
  Retired (edit 15 wording): item 16 "The graduation photo: find out who took it and get their OK" and item 17 "Never publish the uncropped original (`design/WhatsApp Image 2026-11-02 at 19.42.05.jpeg`; it shows another man's face)".
  ⚠ PARTLY SUPERSEDED 2026-11-29 by CLAUDE.md "Pastor photo (edit 19)" (the docs writer): items 16 and 17 as written for the graduation photo, in the line above.
  18. **G-7 The church's written OK to publish the phone and email.** Confirm whose phone 069 573 1274 is; if it is a person's own mobile, that person agrees too.
  19. **G-8 The church confirms the recognisable adults in `shared-meal.jpg` agreed**, or the photo is swapped.
  20. **G-9 VUSH logo and text:** the conditions in items 2 to 8 above.
  21. **Unused photos leave `site/` before public.** `kids-group`, `baptism`, `beach-group` and `gift-boxes` stay in `site/assets/img/` in the repo but are not uploaded to the live preview (compliance finding F1). `baptism.jpg` shows an identifiable woman being baptized (religious belief). It never ships, and it stays out of any public repo.
- Source for items 15 to 17: the IP attorney's photo ruling of 2026-11-12. Source for items 18 to 21 (and G-6 in item 15): the compliance ruling of 2026-11-12 (people and photos). Source for items 15 to 17, 16a and 21 as rewritten for edit 19: the compliance ruling of 2026-11-29 (pastor photo, edit 19).
- Source for items 9 to 13: the compliance ruling of 2026-11-12 (map embed and language cookie). It also found the preview fine as built: click-to-load map, language cookie with no banner.

## 10. Open questions for the church

1. **Tagline:** is "Ndërtojmë kishën ndërsa ecim me Perëndinë" exactly what the sign says? (marked [verify]). The tagline is no longer shown on the site (the tagline band was dropped), so this only matters if the church wants it back.
2. **VUSH membership:** is it current? (marked [verify]). Still open: neither vush.al nor Albanian Wikipedia names this church. Needs the church's and VUSH's confirmation before go-live.
3. **Privacy line:** retired with the forms. Needed only if a form returns.
4. **Streaming:** does the church stream services live? (No sermons section now; matters only if one returns.)
5. **Denomination:** the pastor bio Rob supplied says "ungjillore" (evangelical). Does the church want anything more said? No other section adds a denomination.
6. **Real contact data:** DONE 2026-11-12 (Rob, edit 9: address, phone, email; section 3). Still open: the church confirms Google's map pin (item 23).
7. **Ministries:** retired section. Only needed if the church wants one back.
8. **Leaders:** retired section; the pastor now has his own section. Other names only if the church wants them shown.
9. **History:** the church's own text (replaces the gibberish in `#historia`).
10. **Emblem:** PARKED (edit 18). The stand-in was removed and the header shows the church name only. Only matters if the church wants its emblem on the site; then it sends the original artwork.
11. **Gheg:** review by a native Gheg reader before launch.
12. **Photo consent:** before the site goes public, confirm the church may show the children's faces.
13. **Sea tint (Treatment B):** keep strictly black, white, red and rust, or add the Ionian tint for landscape photos? Rob decides.
14. **Production:** hosting and stack are not decided (there are no forms to handle).
15. **Held languages:** the 10 held languages (Polish, Czech, Italian, German, Greek, Serbian Latin, Macedonian, Swedish, Norwegian Bokmål, Danish) are not published. Native-speaker checks are held, and translation is held until the site text is final; then the 10 strings files are updated from the final text. After a check, set `nativeReviewed` to true; to show one, set `published` to true.
16. **HTTPS:** which certificate for jeta.church? Rob decides. Until then the site is HTTP only, behind the login.
    ⚠ PARTLY SUPERSEDED 2026-12-10 by design/site-spec.md (the docs writer): the whole item 16, "which certificate" and "HTTP only, behind the login". HTTPS is on (Let's Encrypt) and the login is off.
17. **Statement of faith:** VUSH's own statement is now quoted in `#besimi` (section 3). Open: does the church hold it as its own? The pastor confirms before `[verify]` comes off, and VUSH's OK to quote it is asked (section 9, lines 3, 5, 6).
    ⚠ PARTLY SUPERSEDED 2026-11-12 by design/site-spec.md section 3 (the docs writer): the old ask, "the church's own text for the four topics (or its own topics)".
18. **VUSH text:** DONE 2026-11-12, history added the same day (section 3). Still open for go-live: the pastor approves the section, and VUSH checks the history wording and gives written OK for its logo (section 9).
19. **English Club:** DONE (KJT-SI-004 edit 8). Rob: "A small group of adults and children learning to speak English as a second language. Sponsored by Kisha Jeta Triumfale" / Wednesday / 5:30PM / Kisha Jeta Triumfale. Still unknown: cost and sign-up (not shown).
20. **FAQ answers 1 to 4:** DONE 2026-11-12 (Rob, edit 12; section 3). Still unknown: details of a kids' program beyond the play area (not shown).
21. **Pastor photo:** the sea photo since edit 19 (Rob supplied it; deployed to the login-protected preview on 2026-11-29). Open: the church confirms it is happy with the photo. Also open: the pastor's written OK and the photographer's OK (section 9, items 15 and 16).
    Retired (edit 15): the question "including the other man's hand on the pastor's shoulder" (graduation photo).
    ⚠ PARTLY SUPERSEDED 2026-11-29 by CLAUDE.md "Pastor photo (edit 19)" (the docs writer): the edit-15 graduation photo and its "hand on the shoulder" question, in the line above.
22. **Lausanne Covenant:** VUSH's 2019 statute (preamble and Article 8) requires members to accept the 1974 Lausanne Covenant (VERIFIED 2026-11-12). Nothing from it is on the site. If anyone proposes quoting it, its section 5 (social responsibility) falls under the "no social justice" rule (section 4).
23. **Map pin:** Google's embed calls the pin for Rruga Musa Demi 1 "not precise". Does it sit on the church? (Go-live item 14.)
24. **Privacy page:** the church approves its wording (section 9, items 9 and 13). How long the web server keeps its logs is confirmed by whoever runs the web box (item 12). This is separate from item 3 (the old form privacy line).
