# Site spec: Kisha Jeta Triumfale concept site

**Living spec.** Update this file on every requirements change (new rule, scope change, decision). Status: concept for the pastor, ticket KJT-SK-002, last updated 2026-10-23.

Related files: `design/style-notes.md` (look, photos, rebuild steps), `design/copy-deck.md` (all words), `CLAUDE.md` (project rules).

## 1. Purpose and audience

- **Purpose:** a concept site that shows the pastor what the church's website could look like. It is not public and not the church's official site.
- **Readers (of the future site):** people in and around Sarandë, Albania, including visitors who speak English.
- **Main job of the site:** help a first-time visitor find the Sunday service and feel welcome.

## 2. Languages and switcher

- **Three full versions**, same page names in each:
  1. Tosk (standard Albanian): `site/`, `lang="sq"`. The default.
  2. Gheg: `site/geg/`, `lang="sq-x-geg"`.
  3. English: `site/en/`, `lang="en"`.
- **Switcher** on every page, order TOSK, GEG, EN. Each link opens the same page in the other version. The current version is marked. On phones the full names show ("Shqip · toskërisht", "Shqip · gegnisht", "English").
- Every page also lists the other versions in its head (`hreflang`), with the Tosk page as the default.
- The church name, the street and the sign tagline stay in Albanian on every version.
- The Bible verse stays in standard Albanian on the **Gheg** version (marked as standard Albanian). The English version shows the English (KJV) verse.
- All Albanian text is checked by the Albanian linguist.

## 3. Pages and sections

Seven pages. Every page has the concept ribbon, the header with menu and switcher, a "Plan Your Visit" button, and the footer (about line, service time, quick links, example contact data, Facebook link).

| Page (file) | Sections |
|---|---|
| Home (`index.html`) | Hero with Sunday time and English-translation line; English-speaker band; tagline band; Welcome with Bible verse and photo; Join Us for Worship (times card); Your First Visit (3 cards); Our Ministries (4 cards); Latest Message; Upcoming Events; Where to Find Us (address, directions, map stand-in) |
| About (`rreth-nesh.html`) | Our Story; Our Mission; VUSH membership line; What We Believe (4 topic headings); Leadership (3 role cards, no names); call to action |
| Ministries (`sherbesat.html`) | Six ministry cards (Children, Youth, Women, Men, Prayer, Bible Study); English-speakers callout; call to action |
| Sermons (`predikimet.html`) | Latest Message (empty state, streaming note, Facebook link); Join Us for Worship |
| Events (`ngjarjet.html`) | Sunday Service event; "no events right now" note; photo row |
| Contact (`kontakt.html`) | Contact details; example-data note; map stand-in and directions; sample message form |
| Plan Your Visit (`planifikoni-viziten.html`) | Your First Visit; Join Us for Worship with English callout; Where to Find Us (parking, kids, map); FAQ (5 questions); sample visit form |

## 4. Facts and example data

- **Facts from Rob:** Sunday service at 10:00. English translation is usually available. The church's only web presence is its Facebook page.
- **Example data:** street, town, phone, email, leader cards, directions link and map. The one list is `design/style-notes.md` section 9.1.
- **Rule:** no church fact beyond Rob's is invented. Anything unknown shows one calm sentence and a small flag, "[To confirm with the church]". Wording still to be checked carries "[verify]" (tagline, privacy line, VUSH line).

## 5. Photos

- Six church photos, supplied by Rob from the church's Facebook page. Rob confirmed permission for the concept.
- Copies live in `site/assets/img/`; the originals in `design/` stay untouched. Nothing is edited or re-encoded; crops and tints are CSS only.
- **Treatment A** (banners, hero): grayscale with a dark shade under the text. **Treatment C** (photos beside text): cropped to the people. **Treatment B** (sea tint) exists but is not used.
- Every image has alt text and a caption in the page's language.
- Leaders and most ministry cards use plain icon tiles, so no face is tied to a role or name.
- The mstar.org site is a style reference only. Nothing is copied from it.

## 6. Concept ribbon

- A strip at the top of every page: "Propozim dizajni · Kjo nuk është faqja zyrtare e kishës." (Gheg and English versions exist.) It cannot be dismissed.
- Easy to remove: a single `showConceptRibbon` flag in `tools/strings/languages.json`. Set it to false and rebuild; the checks honour the flag. Never delete the ribbon by hand-editing pages (they are generated). More: `design/style-notes.md` section 9.4.

## 7. Forms

- Two forms: Contact and Plan Your Visit.
- **Sample only.** Each shows a notice that it does not send. The Send button ships disabled and becomes active only when the page script loads. Pressing Send then only shows the sample notice. The form never sends and never says it was sent. Without the script, the form cannot be submitted.
- Fields are checked in the browser (required fields, valid email) with plain error text.
- Real sending needs a back end. Not decided.

## 8. Accessibility and phone width

- Works at 360 px wide with no sideways scroll and a 16 px side gutter.
- Light and dark modes both work.
- Tap targets: interactive controls are at least 44×44px (inline links inside body text are exempt).
- Skip link, one `h1` per page, labelled sections, visible focus, and the menu button reports open or closed.
- Images have alt text. Decorative icons are hidden from screen readers.
- Pages open from disk: all page links are relative.
- Checked by `tools/checks/linkcheck.js` and `tools/checks/cdp-check.js`.

## 9. Open questions for the church

1. **Tagline:** is "Ndërtojmë kishën ndërsa ecim me Perëndinë" exactly what the sign says? (marked [verify])
2. **VUSH membership:** is it current? (marked [verify])
3. **Privacy line** on the forms: wording to confirm. (marked [verify])
4. **Streaming:** does the church stream services live?
5. **Denomination:** what, if anything, should the site say?
6. **Real contact data:** street number, phone, email, a map pin.
7. **Ministries:** which exist, with their schedules.
8. **Leaders:** names and titles, if the church wants them shown.
9. **Story, mission, beliefs:** the church's own text.
10. **Emblem:** the original artwork, to replace the stand-in.
11. **Gheg:** review by a native Gheg reader before launch.
12. **Photo consent:** before the site goes public, confirm the church may show the children's faces.
13. **Sea tint (Treatment B):** keep strictly black, white, red and rust, or add the Ionian tint for landscape photos? Rob decides.
14. **Production:** hosting, form handling and stack are not decided.
