# Kisha Jeta Triumfale (Sarandë): Look-and-Feel Direction v2

Status: v2, 2026-10-23. Re-based on the church's door sign.
Audience: the frontend build of the **look-and-feel board** (one page that shows the visual style on its own). The home-page mockup waits until Rob reacts to the board.

## Changed from v1

1. **Palette re-based on the sign.** Black, white, cross red and book rust are now the identity. v1's teal and gold were a guess made without the sign. They are gone from the interface.
2. **Sea tone kept as a photo mood only.** One deep Ionian tone survives, and it is used only inside image treatments. It is never used for text, buttons, links or backgrounds. The board shows it as an option so Rob can keep it or drop it.
3. **Headline font changed from Montserrat to Oswald.** The sign uses bold, condensed capitals. Montserrat is wide and does not match that shape.
4. **Buttons changed from pills to near-square corners (4px).** The sign is a hard-edged rectangle.
5. **Big idea: the site header IS the sign.** It is a black bar with white condensed capitals, in both light and dark mode.
6. **All Albanian text now comes from the copy deck** (`design/copy-deck.md`). v1's draft labels (Kreu, Na Vizitoni, etc.) are retired.
7. **Deliverable changed:** a look-and-feel board, not a home page. The v1 home-page plan is parked until Rob reacts.

**Rule for the whole build (unchanged):** never invent church facts. Unknown facts stay as square-bracket placeholders from the copy deck.

---

## 0. What the sign gave us

Black lightbox sign above the door:

| Element | What it shows | How we use it |
|---|---|---|
| Panel | Black | `--sign-black`: the header, the hero, the footer |
| Name | White, bold, condensed capitals: "KISHA JETA TRIUMFALE / SARANDË" | White Oswald 700 capitals |
| Tagline | Smaller white capitals (the Albanian linguist is confirming the wording; working reading "NDËRTOJMË KISHËN NDËRSA ECIM ME PERËNDINË") | Used only after the linguist confirms it. Until then it carries `[verify]`. The string now lives in the copy deck as `sign.tagline` and `sign.tagline_caps` (section 16.1). |
| Left emblem | White dove above a red cross standing on an open rust-brown book | Redrawn as a simple placeholder SVG (section f) <br>⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked. |
| Right logo | "VUSH" with a red cross (Vëllazëria Ungjillore e Shqipërisë, a separate organization) | **Never drawn, never copied.** Open question 2 <br>⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (standing rules): the official VUSH logo file is now used, unchanged, in the VUSH section of the site; it is still never drawn or redrawn. |

Cautions:
1. The photo is a Google Street View capture with a "© 2026 Google" watermark. It is **reference only**. It never appears on any page and is never published as an asset.
2. Colors were matched by eye from a small, compressed photo. The sign's real red may be a little brighter. The hex values below were then tuned so they pass contrast checks.

---

## a. Mood

**The lit sign at night, by the sea.** A black panel, white letters you can read from across the street, one red cross. Plain, sure, warm. Nothing decorative that the sign does not already have.

Four words for the feeling: **Clear · Steady · Warm · Hopeful.**
- **Clear:** big condensed capitals, high contrast, short lines.
- **Steady:** a black frame (header, hero, footer) that holds everything.
- **Warm:** rust and a warm off-white instead of cold greys.
- **Hopeful:** red used sparingly, only where the eye should go next. The sea shows up in photos, not in the paint.

What it must NOT feel like: a nightclub (too much black), a political party (too much red), or a generic template.

---

## b. Palette

### Sign colors (the same in both modes)

| Token | Hex | Use |
|---|---|---|
| `--sign-black` | `#141210` | Header bar, hero, footer, emblem tile. Both modes <br>⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked. |
| `--sign-white` | `#FFFFFF` | Text and icons on `--sign-black` |
| `--on-black-muted` | `#B0A89F` | Secondary text on black (the "SARANDË" line, footer small print) |
| `--cross-red` | `#C81A1F` | The cross; red buttons; red rules. Same as light `--primary` |
| `--book-rust` | `#A3502A` | The book; eyebrows; small rules. Same as light `--accent` |

### Imagery only (never text, buttons, links or page backgrounds)

| Token | Hex | Use |
|---|---|---|
| `--sea` | `#1E4A55` | Duotone shadow-to-mid tone and sea gradients in Treatment B (section e) |
| `--sea-light` | `#8DB8BF` | Duotone highlight and wave lines in Treatment B |

**Verdict on the sea tone:** the sign has no blue, so blue is not part of the identity. But the church is in Sarandë, and the sea is the town's face. So the sea stays as a **photo mood only**. The board shows it as Treatment B so Rob can say yes or no.

v1's gold is **dropped**. Rust now does the warm-accent job, and it comes from the sign.

### Light mode

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#FAF8F5` | Page background (warm off-white) |
| `--surface` | `#FFFFFF` | Cards, form fields |
| `--surface-alt` | `#F1ECE6` | Alternating section bands (warm stone) |
| `--text` | `#1A1714` | Body and headings |
| `--muted` | `#5C554E` | Captions, secondary text |
| `--primary` | `#C81A1F` | Primary buttons, active-nav underline, red rules |
| `--primary-hover` | `#9E1418` | Primary button hover and pressed |
| `--link` | `#C81A1F` | Text links on light backgrounds |
| `--accent` | `#A3502A` | Rust: eyebrows, small rules, icons |
| `--accent-ink` | `#A3502A` | Rust as text. In light mode it is the same as `--accent` because it passes |
| `--btn-text` | `#FFFFFF` | Text on primary buttons |
| `--border` | `#E3DCD3` | Decorative dividers and card outlines only (1.3:1, never the only edge of a control) |
| `--input-border` | `#8A8178` | Form field borders, secondary-button outline on light surfaces |
| `--focus` | `#C81A1F` | Focus ring (3px, 2px offset). On `--sign-black` use `#FFFFFF` |

### Dark mode

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#121110` | Page background |
| `--surface` | `#1C1A18` | Cards, form fields |
| `--surface-alt` | `#27241F` | Alternating bands |
| `--text` | `#F5F2EE` | Body and headings |
| `--muted` | `#B0A89F` | Secondary text |
| `--primary` | `#D42A2F` | Primary button fill (a touch brighter so it holds on a dark page) |
| `--primary-hover` | `#BE1E24` | Hover goes DARKER, not lighter. A lighter red would fail with white text |
| `--link` | `#F26B6B` | Text links (the button red is too dark to read as text here) |
| `--accent` | `#D9824F` | Rust, lifted for dark backgrounds |
| `--accent-ink` | `#D9824F` | Same as accent |
| `--btn-text` | `#FFFFFF` | Text on primary buttons |
| `--border` | `#3A3530` | Decorative dividers. Also a 1px line under the header, so the black bar does not melt into the dark page |
| `--input-border` | `#7A7168` | Form field borders |
| `--focus` | `#F26B6B` | Focus ring. On `--sign-black` use `#FFFFFF` |

Dark mode is defined under `@media (prefers-color-scheme: dark)` guarded by `:root:not([data-theme="light"])`, and again under `:root[data-theme="dark"]`.

### Why not pure black and pure white

1. **No pure `#000` anywhere.** A large pure-black field next to pure-white text smears on phone OLED screens and feels harsh. A lightbox's black is acrylic, not a void. `#141210` looks black, with a hint of warmth that ties to the rust.
2. **Pure `#FFF` is used**, but only for text and icons on the black bar (that is exactly what the sign does) and for cards. The page background is the warm off-white `#FAF8F5`, so long pages are easier on the eyes.

### Color proportion (show as a stacked bar on the board)

60% warm neutrals (bg, surface, stone) · 25% sign black · 10% cross red · 5% rust.
Red is for action and emphasis only. If a screen looks more than about 10% red, cut red.

### WCAG AA contrast (computed with the WCAG 2.x relative-luminance formula)

Text needs 4.5:1 (3:1 for large text: 24px+, or 18.66px+ bold). Non-text parts (borders, icons, button edges) need 3:1.

**Light mode**

| Pair | Ratio | Result |
|---|---|---|
| text on bg / surface / surface-alt | 16.8 / 17.9 / 15.2 | AAA |
| muted on bg / surface / surface-alt | 6.9 / 7.3 / 6.2 | AA |
| btn-text (white) on primary | 5.8 | AA |
| btn-text on primary-hover | 8.2 | AAA |
| link (red) on bg / surface-alt | 5.5 / 4.9 | AA |
| accent-ink (rust) on bg / surface / surface-alt | 5.3 / 5.6 / 4.8 | AA |
| input-border on bg / surface | 3.6 / 3.8 | Pass (non-text) |
| primary button fill against bg | 5.5 | Pass (non-text) |
| focus ring (red) on bg | 5.5 | Pass (non-text) |

**Dark mode**

| Pair | Ratio | Result |
|---|---|---|
| text on bg / surface / surface-alt | 16.9 / 15.6 / 13.9 | AAA |
| muted on bg / surface / surface-alt | 8.0 / 7.4 / 6.6 | AAA / AAA / AA |
| btn-text on primary | 5.0 | AA |
| btn-text on primary-hover | 6.2 | AA |
| link on bg / surface / surface-alt | 6.4 / 5.9 / 5.2 | AA |
| accent on bg / surface / surface-alt | 6.5 / 6.0 / 5.3 | AA |
| input-border on bg / surface | 3.9 / 3.6 | Pass (non-text) |
| primary button fill against bg | 3.7 | Pass (non-text) |
| primary-hover fill against bg | 3.05 | Pass (non-text, just) |

**On the black bar (both modes)**

| Pair | Ratio | Result |
|---|---|---|
| white on sign-black | 18.7 | AAA |
| on-black-muted on sign-black | 8.0 | AAA |
| white on cross-red (red button inside the black header or hero) | 5.8 | AA |
| cross-red against sign-black | 3.2 | **Graphics and large text only.** Fine for the cross, rules, button edges. Never small red text on black |
| book-rust against sign-black | 3.3 | **Graphics only.** Never rust text on black |

Hard rules from this table:
1. On black, links are white and underlined, never red.
2. In dark mode, the button red (`--primary`) is never used as text. Use `--link`.
3. Hovers on red buttons always go darker.

---

## c. Type (Google Fonts only)

### The choice

| Candidate | Verdict |
|---|---|
| **Oswald** | **Pick.** Tall, bold, condensed grotesque. The closest Google match to the sign's lettering. Has lowercase and weights 200 to 700, so it covers H1 through nav and buttons |
| Barlow Condensed | Runner-up. Cleaner and more modern, but lighter and friendlier than the sign. Use it if Rob finds Oswald too "poster" |
| Anton | Too heavy, one weight only. Works for a single poster headline, not a whole system |
| Bebas Neue | Capitals only, one weight. No lowercase for H3 or sentence case |
| Montserrat (v1) | Dropped. Wide letters, the wrong shape next to the sign |

| Role | Family | Weights |
|---|---|---|
| Headings, nav, buttons, eyebrows, wordmark | **Oswald** | 500, 600, 700 |
| Body | **Source Sans 3** | 400, 600 |
| Scripture only | **Cormorant Garamond** | 500 italic |

Embed:
`https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Source+Sans+3:wght@400;600&family=Cormorant+Garamond:ital,wght@1,500&display=swap`

**Albanian check:** all three families publish the `latin` subset, which covers U+0000 to U+00FF, including **ë (U+00EB), Ë (U+00CB), ç (U+00E7), Ç (U+00C7)**. A live request to the embed URL above on 2026-10-23 returned all six font files (no subset split was cut out). Do not add the `&text=` parameter: it would strip glyphs. The engineer still eyeballs the diacritic test line (below) in the browser.

### Scale

| Style | Font | Size | Line height | Case and spacing | Color |
|---|---|---|---|---|---|
| H1 (hero) | Oswald 700 | `clamp(2.5rem, 7vw, 4.75rem)` | 1.1 (never tighter: Ë dots hit the line above) | UPPERCASE, .01em | white on black / `--text` on light |
| H2 | Oswald 600 | `clamp(1.75rem, 4vw, 2.75rem)` | 1.15 | UPPERCASE, .02em. Followed by a 48 x 4px `--primary` rule, 16px below | `--text` |
| H3 | Oswald 500 | 1.375rem | 1.25 | Sentence case, .01em | `--text` |
| Eyebrow | Oswald 500 | .8125rem | 1.3 | UPPERCASE, .14em | `--accent-ink` (on black: `--on-black-muted`) |
| Nav | Oswald 500 | 15px | 1 | UPPERCASE, .06em | white |
| Button | Oswald 600 | 16px | 1 | UPPERCASE, .06em | `--btn-text` |
| Body | Source Sans 3 400 | 1.0625rem (17px) | 1.65 | Normal; max 68ch | `--text` |
| Body strong | Source Sans 3 600 | same | same | | `--text` |
| Small / caption | Source Sans 3 400 | .875rem | 1.5 | | `--muted` |
| Verse | Cormorant Garamond 500 italic | 1.625rem | 1.4 | Normal | `--text` |
| Verse reference | Oswald 500 | .8125rem | 1.3 | UPPERCASE, .14em | `--accent-ink` |

Set `<html lang="sq">` so `text-transform: uppercase` turns ë into Ë correctly.

### Type samples for the board (all strings from the copy deck)

1. H1: **"Jeta triumfale fillon në Krisht"** (`hero.headline`), shown uppercase.
2. H2: **"Shërbesat tona"** (`min.heading`).
3. H3: **"Vizita juaj e parë"** (`visit.heading`).
4. Eyebrow: **"Kisha Jeta Triumfale · Sarandë"** (proper names only).
5. Body: the `welcome.body` paragraph.
6. Verse: Romans 8:37 in Albanian (`verse.hero`) with the reference **"Romakëve 8:37"**.
7. Diacritic test line (uppercase, Oswald 700): **"ÇFARË MUND TË PRISNI · SHËRBESAT · MIRË SE VINI!"** (`visit.subheading`, `nav.ministries`, `welcome.heading`).

---

## d. Components: buttons, links, nav bar, hero

### Shared rules

- Corner radius: **4px** on buttons and inputs, **6px** on cards. No pills.
- 8px spacing grid. Content max-width 1140px. Board max-width 1200px.
- Shadows: almost none. Cards get `0 1px 2px rgba(20,18,16,.08)`. The look is flat, like the sign.
- Touch targets at least 48px tall.

### Buttons (show default, hover, focus, and "on black" versions)

| Button | Spec | Sample label |
|---|---|---|
| Primary | `--primary` fill, `--btn-text`, Oswald 600 16px uppercase .06em, padding 14px 24px, min-height 48px, radius 4px. Hover `--primary-hover`. Focus: 3px `--focus` outline, 2px offset | **Planifikoni vizitën** (`hero.btn_primary`) |
| Secondary on light | Transparent, 2px `--text` border, `--text` label. Hover: fill `--text`, label `--bg` | **Shikoni online** (`hero.btn_secondary`) |
| Secondary on black | Transparent, 2px white border, white label. Hover: fill white, label `--sign-black` | **Shikoni online** |
| Text link with arrow | Oswald 500 15px uppercase .06em, `--link`, arrow "→" after, 2px underline on hover | **Mësoni më shumë →** (`welcome.link`) |

### Links in body text

- `--link`, underline 1px, `text-underline-offset: 3px`. Hover: 2px underline. Visited: same color.
- On black: white, underlined.
- Board sample: a sentence of `welcome.body` with "Mësoni më shumë" as the inline link.

### Nav bar (the sign as header)

- **Desktop:** full-width `--sign-black` bar, 72px tall, sticky. In dark mode add a 1px `--border` line at the bottom.
  1. Left: emblem tile (section f) at 44px, then the wordmark, 12px gap.
      ⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked.
      - **a.** Line 1: "KISHA JETA TRIUMFALE", Oswald 700, 18px, uppercase, .04em, white.
      - **b.** Line 2: "SARANDË", Oswald 500, 11px, uppercase, .24em, `--on-black-muted`.
  2. Center/right: **Ballina · Rreth nesh · Na vizitoni · Shërbesat · Predikimet · Ngjarjet · Kontakt** (copy deck nav keys). Oswald 500 15px uppercase white, 24px apart.
      - **a.** Active item (show "Ballina" active): 3px `--cross-red` underline, 6px below the text.
      - **b.** Hover: underline in white at 50%.
  3. Far right: **SQ | EN** toggle (Oswald 500 13px, active white, inactive `--on-black-muted`), then a primary button **"Planifikoni vizitën"** (min-height 40px in the header).
- **Phone (show at 375px):** 60px bar. Emblem 36px + wordmark line 1 only at 15px. Right: a menu button (three-line icon, 48px target) with its spoken label held in the copy deck as `a11y.menu_btn` (section 16.11). Opened: full-screen `--sign-black` sheet, nav items Oswald 600 28px uppercase stacked, 56px rows, primary button at the bottom, full width.
  ⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked.
- Seven nav items do not fit below about 1100px. Below 1100px use the phone pattern.

### Hero sample (one, full width)

- **Frame:** full-bleed, min-height 560px desktop / 480px phone.
- **Background:** the hero photo placeholder `[Foto: adhurimi]` (`img.hero`) in **Treatment A** (section e): a CSS-only fake photo under a left-to-right overlay `linear-gradient(90deg, rgba(20,18,16,.88) 0%, rgba(20,18,16,.65) 55%, rgba(20,18,16,.35) 100%)`.
- **Content:** left column, max 600px, vertically centered, 16px gutter on phone.
  1. Eyebrow: "KISHA JETA TRIUMFALE · SARANDË", `--on-black-muted`.
  2. H1: "JETA TRIUMFALE FILLON NË KRISHT", white.
  3. A 64 x 4px `--cross-red` rule, 20px above and below.
  4. Subline: `hero.subline`, Source Sans 3 400, 1.25rem, white at 90%.
  5. Buttons: primary "Planifikoni vizitën" + secondary-on-black "Shikoni online", 12px gap. Stack full width on phone.
- **Bottom edge:** a 4px `--book-rust` band across the full width. It closes the black panel like the bottom edge of the sign's frame.
- **No text in the right 45%** on desktop. That is where the photo's subject lives.

### One card (to show surface, border and type together)

- `--surface`, 1px `--border`, radius 6px, padding 24px. Top: a 32px rust line icon (2px stroke, a simple open-hand outline). Title H3 **"Mikpritje e ngrohtë"** (`visit.card1.title`). Body `visit.card1.text`. Link "Mësoni më shumë →".

---

## e. Image treatment (placeholders, CSS and SVG only, no photos)

### Placeholder box (all images until real photos arrive)

Dashed 2px `--input-border`, `--surface-alt` fill, radius 6px, centered label in eyebrow style with the copy-deck label, e.g. `[Foto: bashkësia] · 4:3`.

### Treatments (show each as a tile with a short caption)

| | Treatment | Recipe | When to use |
|---|---|---|---|
| A | **Sign** (default) | Photo in grayscale (`filter: grayscale(1) contrast(1.05)`), then `--sign-black` overlay at 65% or more wherever text sits, plus a 4px `--cross-red` rule beside the heading | Hero and banners: any photo with text on top |
| B | **Ionian duotone** (option, Rob decides) | Grayscale photo, then a `--sea` layer with `mix-blend-mode: multiply` and a `--sea-light` layer with `mix-blend-mode: screen` at 40%. Text on top still needs the 65% black overlay | Only sea, town and landscape photos of Sarandë. Never people |
| C | **Natural** | No filter. Radius 6px. Caption below in `--muted` | All photos of people. Duotones turn skin grey or blue, and that looks cold |

Why 65%: over the brightest possible photo, a 65% `#141210` overlay still gives white text about 5.8:1. At 60% it drops to about 4.8, too close to the line for the subline.

### Placeholder art for the board (no hotlinking)

1. **Tile A:** fake photo made with CSS: a radial-gradient "light source" (`#8C8780` to `#3A3633`) plus two soft dark shapes for figures. Overlay + red rule + label `[Foto: adhurimi]`.
2. **Tile B (the Sarandë mood strip, 21:9, full width):** inline SVG, back to front:
    - **a.** Sky: vertical gradient `#141210` (top) to `#1E4A55` (horizon).
    - **b.** Far shore: one low, long silhouette across the strait, `#141210` at 70%.
    - **c.** Sea: `#1E4A55` band with four thin horizontal lines in `#8DB8BF` at 25%, some broken.
    - **d.** Label: now held in the copy deck as `imgfx.placeholder` (section 16.8); the real photo's alt text and caption are the `photo1` to `photo6` keys (section 18.6).
    - **e.** No sun, no gold, no cross in the scenery. The cross lives in the emblem only.
        ⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked.
3. **Tile C:** plain placeholder box `[Foto: bashkësia]` with a caption line in `--muted`.

### Crops (show as a row of outlined frames with the ratio printed inside)

| Ratio | Use |
|---|---|
| 16:9 | Hero on phone, video, latest message |
| 21:9 | Hero on desktop, Sarandë mood strip, page banners |
| 4:3 | Ministry and event cards |
| 3:2 | Event detail, gallery |
| 1:1 | People (leaders): square, radius 6px, not circles. Circles fight the rectangle of the sign |

Crop rule: keep faces and the main subject in the right 55% of hero crops, so the text column on the left stays clear.

---

## f. Emblem placeholder (stand-in SVG)

⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked.

A simple redraw of the sign's emblem, built by hand. It is a **placeholder**, labeled as one, until the church supplies its original art. It is NOT the VUSH logo, and nothing from the VUSH logo is drawn.

⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (standing rules): the official VUSH logo file is now used, unchanged, in the VUSH section of the site; it is still never drawn or redrawn.

- **Tile:** `viewBox="0 0 100 120"`. A `--sign-black` rounded rectangle, `rx="8"`, fills the whole box. The dove is white, so the emblem always sits on black, like on the sign. Never place the white dove on a light background.
- **Dove (top, white `#FFFFFF`), flying up and to the right:**
  - Body: `M28 26 C34 18 44 15 53 19 L67 11 C63 21 59 25 53 27 C46 31 37 31 28 26 Z`
  - Wing (raised): `M42 21 L49 6 L56 19 Z`
  - Tail: `M28 26 L20 22 L22 30 Z`
- **Cross (middle, `--cross-red` `#C81A1F`):**
  - Upright: `<rect x="46" y="36" width="8" height="58"/>` (the bottom runs behind the book's spine)
  - Crossbar: `<rect x="35" y="48" width="30" height="8"/>`
  - The upright is about 2 times the crossbar width, a Latin cross like on the sign.
- **Open book (bottom, `--book-rust` `#A3502A`), drawn after the cross so it sits in front:**
  - Left page: `M49 88 Q32 81 12 85 L12 108 Q32 104 49 111 Z`
  - Right page: `M51 88 Q68 81 88 85 L88 108 Q68 104 51 111 Z`
  - The 2px gap between the pages is the spine. It shows the black tile through it.
- **Proportions:** dove top third, cross middle, book bottom third. Everything sits inside an 8-unit margin.
- **Label:** under the emblem on the board, in `--muted` small text: **"Emblem placeholder"**. Inside the SVG: `<title>Emblem placeholder</title>`.
- **Board shows:**
  1. The emblem at 128px, 64px and 32px tall, side by side. Note: below 32px the dove's wing disappears. 32px is the minimum size.
  2. **The sign lockup:** a black bar with the emblem at 64px on the left, and "KISHA JETA TRIUMFALE" over "SARANDË" on the right (the header wordmark at 1.5x). This is the sign, rebuilt for the screen.
  3. A favicon preview at 32px.

---

## Board layout (one page, top to bottom)

- `<title>Look and Feel Board</title>`. `<html lang="sq">`.
- Board notes (section labels, captions, explanations) are in **English for Rob**. Every sample of site text is **Albanian from the copy deck**.
- Top strip: page title, a one-line note "v2, based on the church sign", and a **Light | Dark** toggle that sets `data-theme` so Rob can see both modes. Default follows the system.
- Sections, each with a big English label (A to F) and a 1 to 2 line note:
  1. **A · Mood:** a full-width sign lockup band (section f, item 2), then the four mood words, then four 1:1 mood tiles: (1) black with white "KISHA JETA TRIUMFALE", (2) one red cross bar on warm off-white, (3) rust field with the eyebrow "SARANDË" in off-white, (4) the sea gradient from Treatment B, captioned "photos only".
  2. **B · Palette:** swatch cards (160 x 120, hex, token name, use, contrast chips) in four groups: sign colors, light mode, dark mode, imagery only. Then the 60 / 25 / 10 / 5 proportion bar.
  3. **C · Type:** the font table, then the seven samples from section c, then the scale table.
  4. **D · Components:** buttons (all states, on light and on black), the inline link sample, the nav bar at desktop width and at 375px (closed and open), the card, then the hero.
  5. **E · Image treatment:** tiles A, B, C, the full-width Sarandë strip, then the crop frames.
  6. **F · Emblem:** the three sizes, the lockup, the favicon.
     ⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked.
- Footer of the board: a `--sign-black` band with the 4px rust bottom-of-sign band reversed on top. Text: "Look-and-feel board v2. Placeholders in [brackets]." in English.
- Phone width: 16px side gutter, no horizontal scroll. Swatch grid 2 columns, crop frames stack.

---

## What we still borrow from mstar.org (structure and rhythm only)

mstar.org's fonts and colors could not be read from the page (text extraction only, checked again 2026-10-23). So nothing visual is copied. We borrow only:
1. Confident uppercase headlines with short lines.
2. Service time and a visit button right in the hero.
3. A short rule under section headings.
4. A header with a clear call-to-action button.
5. Alternating section bands and generous section spacing (96px desktop / 64px phone).
6. The later home-page order: hero, welcome, ministries grid, latest message, times, contact, 4-column footer.

Never copied: their text, tagline, logo, photos or colors.

---

## Open questions for Rob (max 4)

1. **Emblem art:** can the church send the original dove-cross-book artwork (or a clear photo of it)? Until then the site uses the stand-in, labeled as a placeholder.
   ⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (The site): the emblem stand-in was removed from the site; no emblem is shown. Real emblem art is parked.
2. **VUSH:** does the church want to show its VUSH membership on the site? If yes, only as plain text (wording checked by the Albanian linguist), never the VUSH logo, and only with the church's OK.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): the question and "only with the church's OK". Closed per Rob. VUSH's own confirmation is still open.
   ⚠ PARTLY SUPERSEDED 2026-11-12 by CLAUDE.md (standing rules): the official VUSH logo file is now used, unchanged, in the VUSH section of the site; it is still never drawn or redrawn.
3. **The sea:** keep the Ionian duotone (Treatment B) for Sarandë photos, or stay strictly black, white, red and rust?
4. **Photos:** can the church send real photos (building, a service, people who agreed to be shown, the sea view)? The look changes most when real photos land.
