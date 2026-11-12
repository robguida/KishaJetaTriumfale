# Site spec: Kisha Jeta Triumfale concept site

**Living spec.** Update this file on every requirements change (new rule, scope change, decision). Status: concept site, simplified to ONE scrolling page per language, with gibberish slots where the church has not given text yet. Current ticket KJT-SI-004 (simplify the site), on top of KJT-GL-003 (go-live prep: Apache login + language dropdown); both uncommitted. Last updated 2026-11-12. The live preview at jeta.church still serves the OLD multi-page build until a redeploy (Rob's go); nothing is deployed by KJT-SI-004. Only Tosk, Gheg and English shown; 10 languages held.

Related files: `design/style-notes.md` (look, photos, rebuild steps), `design/copy-deck.md` (all words), `CLAUDE.md` (project rules).

## 1. Purpose and audience

- **Purpose:** a concept site that shows the pastor what the church's website could look like. It is not public and not the church's official site.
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
- Every page also lists all published versions in its head (`hreflang`), with the Tosk page as the default.
- The church name and the street stay in Albanian on every version. (The sign tagline and the Bible verse are no longer shown on the site; see section 3.)
- All Albanian text is checked by the Albanian linguist.

## 3. Pages and sections

**ticket KJT-SI-004.** Rob: "I want to really simplify the site so that it just has the information we need. Right now I think we have more things to click than information we can put on the page." Then: "So,first give me a skeleton filled out with gibberish that we can replace" / "WHere you don't have info, that is."

**One scrolling page per language** (3 pages today). The 6 inner pages (about, ministries, sermons, events, contact, plan your visit) are gone, and the build removes any stale copy. Section ids are Albanian in every language.

The page has the concept ribbon, a header (church name, language dropdown, and an "on this page" jump menu; on phones the jump menu sits inside the menu sheet), the sections below in this order, and a short footer (church name and tagline, service time, English-translation line, example contact data, Facebook link, back to top, emblem stand-in note).

| # | Section (id) | What it holds | Real or placeholder |
|---|---|---|---|
| 1 | Hero (`#ballina`) | Headline, Sunday 10:00, English-translation line, two buttons (Plan Your Visit jumps to `#oraret`; About Us jumps to `#historia`), bay photo | Real |
| 2 | Worship times (`#oraret`) | Heading and the times card (Sunday, 10:00, Albanian usually with English translation). Nothing else | Real (Rob's facts) |
| 3 | Address (`#adresa`) | Street, town, directions button, map stand-in | Example data |
| 4 | Pastor (`#pastori`) | Name, title, three bio paragraphs, photo tile | Bio is real (Rob's text). Photo tile is a placeholder (no church photo used for him) |
| 5 | History (`#historia`) | Gibberish block + flag, shared-meal photo | Placeholder |
| 6 | Statement of faith (`#besimi`) | Intro line, four topic headings (Bible, God, Jesus Christ, Salvation), gibberish under each + flag | Placeholder |
| 7 | VUSH (`#vush`) | Gibberish block + flag, then the plain-text membership line marked [verify] | Placeholder, plus the existing line |
| 8 | English Club (`#klubi`) | Gibberish block + flag, and a day / time / place table with bracketed values | Placeholder |
| 9 | FAQ (`#pyetje`) | Five questions. The English-translation answer is real and shown first (open). The other four answers are placeholders. | Mixed |
| 10 | Contact (`#kontakt`) | Address, phone, email, example-data note, Facebook link | Example data; Facebook link is real |

**Placeholder rule.** Gibberish slots, clearly flagged, are swapped for real text when the church gives it. A slot is a lorem-ipsum block (marked `lang="la"` and hidden from screen readers), a visible small flag line ("Placeholder text — to be replaced"), and a dashed edge. Screen readers get one plain note instead (keys `ph.flag`, `ph.sr_note`).

**Dropped in KJT-SI-004:** the 6 inner pages; both sample forms; the welcome block and Bible verse; the sign-tagline band; the footer about line and quick-links columns; the header "Plan Your Visit" button; the ministries, sermons, events, leaders, mission and first-visit sections. In the review fix loop, also: the English-speaker band under the hero, the English-translation callout, the lead line in `#oraret` and the long translation paragraph. Two photos only: the bay hero and the shared meal beside History.

**Where the two facts show now.** Sunday 10:00: hero, times card, footer. "English translation usually available": hero, times card (Language row), footer, FAQ question 5.

## 4. Facts and example data

- **Facts from Rob:** Sunday service at 10:00. English translation is usually available. The church's only web presence is its Facebook page. The pastor's bio (name, title, three paragraphs, supplied by Rob, 2026-11-12).
- **Example data:** street, town, phone, email, directions link and map. The one list is `design/style-notes.md` section 9.1.
- **Rule:** no church fact beyond Rob's is invented. Unknown sections are gibberish slots with a visible flag (section 3). Wording still to be checked carries "[verify]" (VUSH line).
- **Denomination:** the pastor bio Rob supplied calls the church "ungjillore" (evangelical). That is the church's own text. No other section adds a denomination. (The earlier "the site names no denomination" line is partly out of date for that reason.)

## 5. Photos

- Six church photos, supplied by Rob from the church's Facebook page. Rob confirmed permission for the concept. **The one-page site uses two:** the bay hero (`sarande-bay.jpg`) and the shared meal beside History (`shared-meal.jpg`). The other four copies stay in `site/assets/img/` unused.
- Copies live in `site/assets/img/`; the originals in `design/` stay untouched. Nothing is edited or re-encoded; crops and tints are CSS only.
- **Treatment A** (hero): grayscale with a dark shade under the text. **Treatment C** (photo beside text): cropped to the people. **Treatment B** (sea tint) exists but is not used.
- Every image has alt text in the page's language. Only the shared-meal photo has a caption; the hero photo has none.
- The pastor has a plain placeholder tile with an icon, not a church photo, so no face is tied to a name. A real photo is needed only if the church wants one (section 10).
- The mstar.org site is a style reference only. Nothing is copied from it.

## 6. Concept ribbon

- A strip at the top of the page: "Propozim dizajni · Kjo nuk është faqja zyrtare e kishës." (The ribbon text exists in every language.) It cannot be dismissed.
- Easy to remove: a single `showConceptRibbon` flag in `tools/strings/languages.json`. Set it to false and rebuild; the checks honour the flag. Never delete the ribbon by hand-editing pages (they are generated). More: `design/style-notes.md` section 9.4.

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
- Checked by `tools/checks/linkcheck.js` and `tools/checks/cdp-check.js`. They now verify the 3-page structure, the 10 sections, the jump links, the placeholders (8 blocks per page, each with its own flag and screen-reader note), no forms and no stale pages.

## 9. Go-live behind a login (ticket KJT-GL-003)

- Rob: "I want it secured with an apache login. I want to put the site live, but want to keep people from seeing before it is ready."
- The whole site, assets included, sits behind an Apache login (HTTP Basic). No password or password file is in the repo; the login is made on the server at deploy time. Steps and files: `deploy/apache/README.md`.
- **Deployed** to jeta.church on Rob's shared web box, behind the login, over **HTTP only**. HTTPS waits on Rob's certificate choice. No username or password is written in the repo or the docs.
- What is live today: the OLD build, 3 languages × 7 pages = 21 pages. The new one-page build (KJT-SI-004, 3 pages) is NOT deployed; it goes live only after a redeploy, which waits for Rob's go. The 10 held languages are not on the live site.
- Live behind a login is not public. The photo-consent rule (section 10, item 12) still applies: the church confirms the children's faces before the login comes off.

## 10. Open questions for the church

1. **Tagline:** is "Ndërtojmë kishën ndërsa ecim me Perëndinë" exactly what the sign says? (marked [verify]). The tagline is no longer shown on the site (the tagline band was dropped), so this only matters if the church wants it back.
2. **VUSH membership:** is it current? (marked [verify])
3. **Privacy line:** retired with the forms. Needed only if a form returns.
4. **Streaming:** does the church stream services live? (No sermons section now; matters only if one returns.)
5. **Denomination:** the pastor bio Rob supplied says "ungjillore" (evangelical). Does the church want anything more said? No other section adds a denomination.
6. **Real contact data:** street number, phone, email, a map pin.
7. **Ministries:** retired section. Only needed if the church wants one back.
8. **Leaders:** retired section; the pastor now has his own section. Other names only if the church wants them shown.
9. **History:** the church's own text (replaces the gibberish in `#historia`).
10. **Emblem:** the original artwork, to replace the stand-in.
11. **Gheg:** review by a native Gheg reader before launch.
12. **Photo consent:** before the site goes public, confirm the church may show the children's faces.
13. **Sea tint (Treatment B):** keep strictly black, white, red and rust, or add the Ionian tint for landscape photos? Rob decides.
14. **Production:** hosting and stack are not decided (there are no forms to handle).
15. **Held languages:** the 10 held languages (Polish, Czech, Italian, German, Greek, Serbian Latin, Macedonian, Swedish, Norwegian Bokmål, Danish) are not published. Native-speaker checks are held, and translation is held until the site text is final; then the 10 strings files are updated from the final text. After a check, set `nativeReviewed` to true; to show one, set `published` to true.
16. **HTTPS:** which certificate for jeta.church? Rob decides. Until then the site is HTTP only, behind the login.
17. **Statement of faith:** the church's own text for the four topics (or its own topics) in `#besimi`.
18. **VUSH text:** the church's own text for the section "Who is the Evangelical Brotherhood of Albania (VUSH)?".
19. **English Club:** day, time, place and who it is for.
20. **FAQ answers 1 to 4:** what to wear; how long the service is; the kids' program; whether a first-timer can come. Questions stay; answers are gibberish now.
21. **Pastor photo:** only if the church wants one shown, and with permission.
