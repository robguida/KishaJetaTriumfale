# Kisha Jeta Triumfale — project guide

## What this is
- Website for **Kisha Jeta Triumfale** ("Triumphant Life Church"), a church in Sarandë, Albania.
- Stage today: **concept site to show the pastor** (ticket KJT-SK-002). It is a static, generated site. It is not public and not production.
- Production stack: still TBD.

## Who owns it
- A **RandBMedia** project (Rob's own company). Not UCCS.
- Hosting, if it comes up later: **AWS Lightsail** (RandBMedia rule).
- Git host when a remote is added: **GitHub, account `robguida`**.

## The site (`site/`)
- 7 pages, each in 3 languages (21 pages): Ballina (`index`), `rreth-nesh`, `sherbesat`, `predikimet`, `ngjarjet`, `kontakt`, `planifikoni-viziten`.
- Languages, same filenames in each:
  - **Tosk** (standard Albanian): `site/`, `lang="sq"`. The default.
  - **Gheg**: `site/geg/`, `lang="sq-x-geg"`.
  - **English**: `site/en/`, `lang="en"`.
- Shared files: `site/assets/style.css`, `site/assets/site.js`, photos in `site/assets/img/`.
- Links are relative, so the site opens by double-clicking `site/index.html`.
- Living requirements: `design/site-spec.md`. Update it on every requirements change.

## Edit and rebuild
- The pages are **generated**. Never edit `site/*.html` by hand.
- Edit text in `tools/strings/sq.json`, `sq-x-geg.json`, `en.json` (versions listed in `languages.json`). Update `design/copy-deck.md` to match.
- Rebuild from the repo root: `node tools/build-site.js` (Node 18+, no packages). `site/assets/` is hand-maintained.
- Checks after a build: `node tools/checks/linkcheck.js` and `node tools/checks/cdp-check.js` (headless Chrome; set `CHROME_PATH` if Chrome is elsewhere). The build runs on Node 18+. The browser check (cdp-check) needs Node 22+, or Node 20.10 to 21 with `--experimental-websocket`; Node 18 cannot run it. Both check scripts exit non-zero when they find problems.
- `.tmp-tests/` is the throwaway folder for test runs. It is gitignored.
- More detail: `design/style-notes.md` section 9, `design/copy-deck.md` sections 17 to 19.

## Facts vs example data
- **Known facts (from Rob):** Sunday service at 10:00. English translation is usually available.
- **Example data** (address, phone, email, leader cards, directions link, map): all listed in `design/style-notes.md` section 9.1. That is the one list. Swap the values there when the church gives real ones.
- **Never invent church facts** beyond what Rob gave: pastor names, denomination, beliefs, ministry schedules. Unknowns show as a calm line plus a small flag.
- The church's only web presence is its Facebook page: https://www.facebook.com/profile.php?id=100082502967281

## Photos
- Rob confirmed permission for the concept: the photos come from the church's Facebook page and are in `design/`. Originals there stay untouched.
- The site uses copies in `site/assets/img/`. Crops and tints are CSS only.
- Before the site goes public, the church confirms it may show the children's faces.

## Concept ribbon
- A removable "Propozim dizajni" strip at the top of every page says this is not the church's official site.
- To remove: a single `showConceptRibbon` flag in `tools/strings/languages.json`; set it to false and rebuild. The checks honour the flag. Never delete the ribbon by hand-editing pages (they are generated). Details: style-notes 9.4.

## Standing rules
- **Albanian is primary.** All Albanian (Tosk and Gheg) is checked by the Albanian linguist before it ships. Keep ë and ç.
- **Never draw the VUSH logo.** The membership line is plain text only, marked `[verify]`.
- **mstar.org is a style reference only.** Nothing copied: no text, logos, photos or branding.
- **Forms are samples.** They never send and never say a message was sent.
- **Preview rules** for any HTML published as a preview: 2 to 4 word `<title>`; colors as CSS custom properties on `:root`; dark mode under `@media (prefers-color-scheme: dark)` guarded by `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]`; explicit `body` background; stylesheets only from Google Fonts; scripts only from `cdnjs.cloudflare.com` or `cdn.jsdelivr.net/npm` with pinned versions; no hotlinked photos; works at phone width with a 16px gutter and no horizontal scroll.

## Workflow
- Rob's global rules apply.
- **No commit and no push without Rob's go.** A pre-push scan runs before any push.
- Once code work grows: one ticket per branch, branched off `development`.
- Keep internal team and assistant names out of this repo (files, commits, PRs). Use roles instead, such as "the Albanian linguist" or "pre-push scan".
