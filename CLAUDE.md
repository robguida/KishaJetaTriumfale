# Kisha Jeta Triumfale — project guide

## What this is
- Website for **Kisha Jeta Triumfale** ("Triumphant Life Church"), a church in Sarandë, Albania.
- Stage today: **concept site to show the pastor**, now deployed as a password-protected preview at jeta.church (current ticket KJT-SI-004: simplify to one scrolling page per language, gibberish slots where the church has not given text; on top of KJT-GL-003, go-live prep with Apache login + language dropdown; both uncommitted; 3 languages shown). The live preview still serves the OLD 7-page build until a redeploy, which waits for Rob's go. It is a static, generated site. It is not public and not production. Server setup: `deploy/apache/README.md`.
- Production stack: still TBD.

## Who owns it
- A **RandBMedia** project (Rob's own company). Not UCCS.
- Hosting, if it comes up later: **AWS Lightsail** (RandBMedia rule).
- Git host when a remote is added: **GitHub, account `robguida`**.

## The site (`site/`)
- **One scrolling page per language: 1 page × 3 languages shown = 3 pages** (`site/index.html`, `site/geg/index.html`, `site/en/index.html`). Rob: "I want to really simplify the site so that it just has the information we need." The 6 inner pages are gone; the build removes them.
- **Sections, in order** (ids Albanian in every language): `#ballina` hero, `#oraret` worship times, `#adresa` address, `#pastori` pastor, `#historia` history, `#besimi` statement of faith, `#vush` VUSH, `#klubi` English Club, `#pyetje` FAQ, `#kontakt` contact. The header has the church name, the language dropdown and an "on this page" jump menu.
- **No forms.** Both sample forms were removed (KJT-SI-004).
- **Placeholder rule:** gibberish slots, clearly flagged, swapped for real text when the church gives it. A slot is a lorem-ipsum block plus a visible "Placeholder text — to be replaced" flag and a dashed edge. Real text so far: the pastor bio (Rob's), Sunday 10:00, English translation usually available, the first FAQ answer, the Facebook link. Placeholders: history, statement of faith, VUSH text, English Club (day, time, place bracketed), FAQ answers 1 to 4, the pastor photo tile. Address, phone and email are example data. Details: `design/site-spec.md` section 3.
- Languages come from `tools/strings/languages.json` (shown in a dropdown; the dropdown follows its order). **Only Tosk, Gheg and English are shown** (Rob: "Yes show only Tosk, Gheg and English."). An entry with `"published": false` gets no page and no menu item.
  - **Tosk** (standard Albanian): `site/`, code `sq`. The default.
  - **Gheg**: `site/geg/`, `sq-x-geg`.
  - **English**: `site/en/`, `en`.
  - **10 more languages, HELD (`"published": false`; not built, not in the menu, not on the live site)**, in Rob's order (folder under `site/`, code): Polish `pl`/`pl`, Czech `cs`/`cs`, Italian `it`/`it`, German `de`/`de`, Greek `el`/`el`, Serbian `sr`/`sr-Latn`, Macedonian `mk`/`mk`, Swedish `sv`/`sv`, Norwegian `no`/`nb`, Danish `da`/`da`.
  - **Decisions:** Serbian is in **Latin** script (most read online, readable across the region). Norwegian is **Bokmål**. Macedonian is Cyrillic.
- **Where the text lives:** Tosk, Gheg and English are in the copy deck and their strings files. The 10 held languages live **only** in `tools/strings/<file>.json` (kept, untouched); the copy deck points to them.
- **Held languages (Rob: "Wait stop doing the transalations until the site is ready"):** translations and native checks are on hold until the site text is final. When it is final, update the 10 strings files from the final text **before** publishing any of them. They still carry the OLD 7-page keys and lack the KJT-SI-004 keys (copy deck 21). Their current files are software-assisted translations, independently reviewed, with no native-speaker check yet (`"nativeReviewed": false`).
- **To bring a held language back:** set `"published": true` in `languages.json` (after the update from the final text), rebuild, and run both checks. While `nativeReviewed` is false, the page shows a small notice (keys `review.notice`, `review.link`) linking to the Tosk page. After a native speaker checks it, set `"nativeReviewed": true` and rebuild; the notice goes away. If all 13 were published: 13 pages.
- **Add a language:** one strings file in `tools/strings/` + one entry in `languages.json` (`published`, and `nativeReviewed` if unchecked), then rebuild and run both checks (`design/style-notes.md` 9.7).
- **Login:** the site is deployed at jeta.church on Rob's shared web box, behind a login, over HTTP only. HTTPS waits on Rob's certificate choice. No username or password is in the repo. Steps: `deploy/apache/README.md`.
- Shared files: `site/assets/style.css`, `site/assets/site.js`, photos in `site/assets/img/`.
- Links are relative (and section links are `#` jumps), so the site opens by double-clicking `site/index.html`.
- Living requirements: `design/site-spec.md`. Update it on every requirements change.

## Edit and rebuild
- The pages are **generated**. Never edit `site/*.html` by hand.
- Edit text in the strings files (`tools/strings/*.json`, versions listed in `languages.json`). For Tosk, Gheg and English also update `design/copy-deck.md` to match. The new one-page keys are in copy deck section 21; sections for the removed pages and forms are marked retired. The 10 held languages are not in the copy deck; their strings files are the source. A change to church copy means updating the 3 live files now; the 10 held files are updated from the final text before they are published.
- Rebuild from the repo root: `node tools/build-site.js` (Node 18+, no packages). `site/assets/` is hand-maintained.
- Checks after a build: `node tools/checks/linkcheck.js` and `node tools/checks/cdp-check.js` (headless Chrome; set `CHROME_PATH` if Chrome is elsewhere). The build runs on Node 18+. The browser check (cdp-check) needs Node 22+, or Node 20.10 to 21 with `--experimental-websocket`; Node 18 cannot run it. Both check scripts exit non-zero when they find problems. They verify the 3-page structure, the sections, the jump links, the placeholders (8 blocks per page, each with its own flag), no forms and no stale pages.
- Build safety: a test build into another folder is refused ("BUILD REFUSED") unless that folder is `site/` or looks like a build root. A failed folder or page removal makes the build exit 1. Details: style-notes 9.6 item 5.
- `.tmp-tests/` is the throwaway folder for test runs. It is gitignored.
- More detail: `design/style-notes.md` section 9 (9.8 is the one-page site), `design/copy-deck.md` section 21 (17 to 20 are older, partly retired).

## Facts vs example data
- **Known facts (from Rob):** Sunday service at 10:00. English translation is usually available. The pastor bio (Elmas Shehu), which Rob supplied; it calls the church "ungjillore" (evangelical), the church's own text. No other section adds a denomination.
- **Example data** (address, phone, email, directions link, map): all listed in `design/style-notes.md` section 9.1. That is the one list. Swap the values there when the church gives real ones.
- **Never invent church facts** beyond what Rob gave: other names, beliefs, history, ministry schedules. Unknowns are gibberish slots with a visible flag (see the placeholder rule above).
- The church's only web presence is its Facebook page: https://www.facebook.com/profile.php?id=100082502967281

## Photos
- Rob confirmed permission for the concept: the photos come from the church's Facebook page and are in `design/`. Originals there stay untouched.
- The site uses copies in `site/assets/img/`. Crops and tints are CSS only. The one-page site uses two photos (bay hero; shared meal beside History). The pastor has a placeholder tile, not a photo.
- Before the site goes public, the church confirms it may show the children's faces.

## Concept ribbon
- A removable "Propozim dizajni" strip at the top of the page says this is not the church's official site.
- To remove: a single `showConceptRibbon` flag in `tools/strings/languages.json`; set it to false and rebuild. The checks honour the flag. Never delete the ribbon by hand-editing pages (they are generated). Details: style-notes 9.4.

## Standing rules
- **Albanian is primary.** All Albanian (Tosk and Gheg) is checked by the Albanian linguist before it ships. Keep ë and ç.
- **Never invent church facts in any language.**
- **Never draw the VUSH logo.** The membership line is plain text only, marked `[verify]`.
- **mstar.org is a style reference only.** Nothing copied: no text, logos, photos or branding.
- **Forms are samples.** They never send and never say a message was sent. (None exist now; if one returns, this still applies.)
- **Preview rules** for any HTML published as a preview: 2 to 4 word `<title>`; colors as CSS custom properties on `:root`; dark mode under `@media (prefers-color-scheme: dark)` guarded by `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]`; explicit `body` background; stylesheets only from Google Fonts; scripts only from `cdnjs.cloudflare.com` or `cdn.jsdelivr.net/npm` with pinned versions; no hotlinked photos; works at phone width with a 16px gutter and no horizontal scroll.

## Workflow
- Rob's global rules apply.
- **No commit and no push without Rob's go.** A pre-push scan runs before any push.
- Once code work grows: one ticket per branch, branched off `development`.
- Keep internal team and assistant names out of this repo (files, commits, PRs). Use roles instead, such as "the Albanian linguist" or "pre-push scan".
