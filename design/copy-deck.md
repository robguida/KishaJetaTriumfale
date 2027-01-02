# Copy deck: Kisha Jeta Triumfale home-page mockup (AL + EN)

Author: the Albanian linguist. Date: 2026-10-23. Status: ready for the frontend mockup.

**Summary:** Every string the home page needs, in standard Albanian (the Tosk-based literary norm used in Sarandë) with English beside it. Both Bible verses were checked word for word online. The English is a working translation. The UX writer may polish it.

> **KJT-SI-004 (2026-11-12): the site is now ONE scrolling page per language.** The live strings are listed in section 21 at the end. Sections that describe the 6 removed inner pages, the removed forms, the welcome block, the Bible verse, the sign-tagline band, the English band and the translation callouts carry a "RETIRED" or "PARTLY RETIRED" note at their top. They are kept as history, not deleted. Sections 1 to 15 are the first home-page mockup; where a later section changes a key, the later one wins. A key that is not in section 21 and not marked reused there may no longer be used by the build.

## 0. Ground rules for the engineer

1. **Register: polite "ju" (you, formal/plural) everywhere.** All verbs end in `-ni` / `-uni` ("Planifikoni", "Shikoni"). Do not mix in the singular "ti" forms ("Shiko", "Eja").
2. **Keep every ë and ç exactly.** "Sarandë", not "Sarande". Save files as UTF-8.
3. **Set `<html lang="sq">`** for Albanian. Use `lang="en"` when the English toggle is on.
4. **Language toggle:** `SQ | EN`. As full words: `Shqip | English`.
5. **Placeholders stay in square brackets**, exactly as written, so nobody mistakes them for real facts.

## 1. Navigation

| Key | AL | EN |
|---|---|---|
| nav.home | Ballina | Home |
| nav.about | Rreth nesh | About Us |
| nav.visit | Na vizitoni | Plan a Visit |
| nav.ministries | Shërbesat | Ministries |
| nav.sermons | Predikimet | Sermons |
| nav.events | Ngjarjet | Events |
| nav.contact | Kontakt | Contact |
| nav.give | Dhuroni | Give |
| nav.lang | SQ / EN | SQ / EN |

## 2. Hero

| Key | AL | EN |
|---|---|---|
| hero.headline | Jeta triumfale fillon në Krisht | Triumphant life begins in Christ |
| hero.headline_alt | Një jetë fitimtare në Krisht | A victorious life in Christ |
| hero.subline | Një bashkësi besimi në Sarandë, ku çdokush është i mirëpritur. | A community of faith in Sarandë, where everyone is welcome. |
| hero.btn_primary | Planifikoni vizitën | Plan Your Visit |
| hero.btn_secondary | Shikoni online | Watch Online |

## 3. Welcome

*RETIRED 2026-11-12 (KJT-SI-004): the welcome block and its Bible verse are dropped from the one-page site.*

| Key | AL | EN |
|---|---|---|
| welcome.heading | Mirë se vini! | Welcome! |
| welcome.body | Jemi të gëzuar që jeni këtu. Kisha Jeta Triumfale është një vend ku mund të njihni Perëndinë, të rriteni në besim dhe të gjeni një familje. Pavarësisht nga e kaluara juaj, këtu ka vend për ju. | We're so glad you're here. Kisha Jeta Triumfale is a place to know God, grow in faith, and find a family. Whatever your past, there's a place for you here. |
| welcome.link | Mësoni më shumë | Learn More |

## 4. Service times

| Key | AL | EN |
|---|---|---|
| service.heading | Bashkohuni me ne në adhurim | Join Us for Worship |
| service.name | Shërbesa e së Dielës | Sunday Service |
| service.label_day | Dita | Day |
| service.label_time | Ora | Time |
| service.ph_day | [Dita] | [Day] |
| service.ph_time | [Ora e shërbesës] | [Service time] |

## 5. Plan a visit / What to expect

*RETIRED 2026-11-12 (KJT-SI-004): the "first visit" cards and the Plan Your Visit page are gone. The FAQ questions live on (section 21.6).*

| Key | AL | EN |
|---|---|---|
| visit.heading | Vizita juaj e parë | Your First Visit |
| visit.subheading | Çfarë mund të prisni | What to Expect |
| visit.card1.title | Mikpritje e ngrohtë | A Warm Welcome |
| visit.card1.text | Do t'ju presim me krahë hapur dhe do t'ju ndihmojmë të ndiheni si në shtëpi. | We'll welcome you with open arms and help you feel at home. |
| visit.card2.title | Adhurim | Worship |
| visit.card2.text | Këndojmë së bashku, lutemi dhe dëgjojmë Fjalën e Perëndisë. | We sing together, pray, and hear God's Word. |
| visit.card3.title | Për fëmijët | For Kids |
| visit.card3.text | Fëmijët mësojnë për Jezusin në një mjedis të sigurt dhe të gëzuar. | Kids learn about Jesus in a safe, joyful setting. |
| visit.btn | Planifikoni vizitën | Plan Your Visit |

Note: card 3 implies the church runs a kids' program. Check this with the church before the site goes live.

## 6. Ministries

*RETIRED 2026-11-12 (KJT-SI-004): no ministries section on the one-page site.*

| Key | AL | EN |
|---|---|---|
| min.heading | Shërbesat tona | Our Ministries |
| min.subheading | Ka një vend për çdo moshë. | There's a place for every age. |
| min.card1.title | Fëmijët | Children |
| min.card1.text | Mësime biblike, lojëra dhe gëzim për më të vegjlit. | Bible lessons, games, and joy for the little ones. |
| min.card2.title | Të rinjtë | Youth |
| min.card2.text | Një vend ku të rinjtë rriten në besim dhe miqësi. | A place where young people grow in faith and friendship. |
| min.card3.title | Gratë | Women |
| min.card3.text | Gra që inkurajojnë njëra-tjetrën në besim dhe në jetë. | Women encouraging one another in faith and in life. |
| min.card4.title | Burrat | Men |
| min.card4.text | Burra që forcojnë njëri-tjetrin në besim. | Men strengthening one another in faith. |
| min.card_alt.title | Lutja | Prayer |
| min.card_alt.text | Lutemi së bashku për njëri-tjetrin dhe për qytetin tonë. | We pray together for one another and for our city. |
| min.link | Mësoni më shumë | Learn More |

## 7. Latest message (sermon)

*RETIRED 2026-11-12 (KJT-SI-004): no sermons section on the one-page site.*

| Key | AL | EN |
|---|---|---|
| msg.heading | Mesazhi i fundit | Latest Message |
| msg.ph_title | [Titulli i mesazhit] | [Message title] |
| msg.ph_speaker | [Folësi] | [Speaker] |
| msg.ph_date | [Data] | [Date] |
| msg.btn_watch | Shikoni | Watch |
| msg.btn_listen | Dëgjoni | Listen |
| msg.link_all | Të gjitha mesazhet | All Messages |

## 8. Events

*RETIRED 2026-11-12 (KJT-SI-004): no events section on the one-page site.*

| Key | AL | EN |
|---|---|---|
| events.heading | Ngjarjet e ardhshme | Upcoming Events |
| events.ph_name | [Emri i ngjarjes] | [Event name] |
| events.ph_date | [Data] | [Date] |
| events.ph_time | [Ora] | [Time] |
| events.ph_place | [Vendi] | [Place] |
| events.link_all | Shikoni të gjitha ngjarjet | See All Events |

## 9. Location and contact

⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): `loc.city` (English is now "Saranda, Albania"), the `loc.ph_*` placeholders (real address, phone and email) and `loc.btn_directions` (retired; the button is now `map.open_link`, "Open in Google Maps").

| Key | AL | EN |
|---|---|---|
| loc.heading | Ku ndodhemi | Where to Find Us |
| loc.label_address | Adresa | Address |
| loc.ph_address | [Adresa] | [Address] |
| loc.city | Sarandë, Shqipëri | Sarandë, Albania |
| loc.label_phone | Telefoni | Phone |
| loc.ph_phone | [Telefoni] | [Phone] |
| loc.label_email | Email | Email |
| loc.ph_email | [Email] | [Email] |
| loc.btn_directions | Merrni udhëzime | Get Directions |
| loc.btn_facebook | Na ndiqni në Facebook | Follow Us on Facebook |

## 10. Footer

| Key | AL | EN |
|---|---|---|
| footer.tagline | Duke jetuar fitoren në Krisht. | Living the victory in Christ. |
| footer.col_links | Lidhje të shpejta | Quick Links |
| footer.col_contact | Na kontaktoni | Contact Us |
| footer.copyright | © 2026 Kisha Jeta Triumfale. Të gjitha të drejtat e rezervuara. | © 2026 Kisha Jeta Triumfale. All rights reserved. |

## 11. Inner page: About Us header

*RETIRED 2026-11-12 (KJT-SI-004): the About page is gone; History and Pastor are sections of the one page.*

| Key | AL | EN |
|---|---|---|
| about.title | Rreth nesh | About Us |
| about.subtitle | Njihuni me kishën tonë dhe me njerëzit që e përbëjnë. | Get to know our church and the people who make it what it is. |

## 12. Image placeholder labels

| Key | AL | EN |
|---|---|---|
| img.logo | [Logo / Tabela e kishës] | [Logo / church sign] |
| img.photo | [Foto] | [Photo] |
| img.hero | [Foto: adhurimi] | [Photo: worship] |
| img.building | [Foto: ndërtesa e kishës] | [Photo: church building] |
| img.people | [Foto: bashkësia] | [Photo: our church family] |
| img.kids | [Foto: fëmijët] | [Photo: kids] |
| img.map | [Harta] | [Map] |
| img.video | [Video] | [Video] |

## 13. Scripture (both checked word for word)

*RETIRED 2026-11-12 (KJT-SI-004): no Bible verse is shown on the site. Kept as checked wording in case the church wants one back.*

Source: the Albanian Bible on YouVersion (bible.com), version code **ALBB**, labelled **"Bibla Shqip 1994"**. The same wording appears on BibleHub's Albanian text. The English is the **KJV**, which is public domain.

| Key | AL | EN |
|---|---|---|
| verse.hero (recommended) | "Por në të gjitha këto gjëra ne jemi më shumë se fitimtarë për hir të atij që na deshi." | "Nay, in all these things we are more than conquerors through him that loved us." |
| verse.hero.ref | Romakëve 8:37 | Romans 8:37 |
| verse.welcome | "Por ta falënderojmë Perëndinë që na jep fitoren me anë të Zotit tonë Jezu Krisht." | "But thanks be to God, which giveth us the victory through our Lord Jesus Christ." |
| verse.welcome.ref | 1 Korintasve 15:57 | 1 Corinthians 15:57 |

1. Romans 8:37 is the better hero verse. Its word *fitimtarë* ("conquerors") echoes "triumphant life".
2. Keep the opening "Por" ("But / Nay"). Dropping it changes the quotation. If the line feels too long, start it with "…".
3. Before launch, ask the church which Albanian Bible they read from. Swap to their version if it is different.
4. I did not verify the "Diodati i Ri" wording. It is not on YouVersion and I could not reach it.

## 14. Word choices: why these words

1. **Shërbesë** (service), not **meshë**.
    - **a.** *Meshë* is the Catholic Mass. *Liturgji* is Orthodox.
    - **b.** Albanian evangelical churches say *shërbesë*, *adhurim* (worship), *bashkësi* (fellowship / community), *predikim* (sermon) and *pastor* (pastor, never *prift*, which means priest).
2. **"Shërbesat" for Ministries.**
    - **a.** *Ministri* in Albanian means a government ministry. Never use it here.
    - **b.** "Shërbesat" (ministries) and "Shërbesa e së Dielës" (Sunday service) share one root. The context keeps them apart. Evangelical churches in Albania use both.
3. **Perëndia for God, Jezusi for Jesus.** This is the usual Protestant wording, and it matches the Bible version quoted above.
4. **"Triumfale" and "fitimtare".** *Triumfale* is the loanword in their name. In the copy I alternate it with the native *fitimtare* (victorious) to avoid repeating it. The verse uses that same root.

## 15. Notes on the name and the town

1. **"Kisha Jeta Triumfale" is correct. Keep it exactly as it is.**
    - **a.** It is a name set after the noun (apposition), like a name on a sign. Albanian uses this pattern for proper names.
    - **b.** The longer form, "Kisha e Jetës Triumfale", means "Church of Triumphant Life". It is also grammatical, but it is **not their name**. Do not use it.
    - **c.** When the name sits inside a sentence, only *Kisha* changes form. The rest stays fixed: "në **Kishën** Jeta Triumfale" (at), "anëtarët e **Kishës** Jeta Triumfale" (members of).
    - **d.** "Triumfale" is the correct feminine form that goes with *jeta*.
2. **Sarandë vs Saranda: both are correct. It depends on the slot.**
    - **a.** **Sarandë** is the base form. Use it in addresses, on maps, on the city line, and after *në* ("në Sarandë" = in Sarandë).
    - **b.** **Saranda** is the "the" form. Use it when the town is the subject of a sentence ("Saranda është...") or after *nga* ("nga Saranda" = from Sarandë).
    - **c.** **English:** use "Sarandë" in the address, to match Google Maps. "Saranda" is fine in English running text.
      ⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): 15.2.c only. Rob gave the English address as "Rruga Musa Demi 1, Saranda, Albania", so the English town line is "Saranda, Albania" (`loc.city`). Albanian pages keep "Sarandë".

## 16. Look-and-feel board (added 2026-10-23)

**Summary:** Strings for the look-and-feel board. Where a home-page string already exists above, the board reuses it, so the board shows the real copy. Same rules as section 0: polite "ju", every ë and ç kept, placeholders in square brackets.

### 16.1 What the church sign says (read from Rob's Street View photo)

| Key | AL | EN |
|---|---|---|
| sign.name | KISHA JETA TRIUMFALE / SARANDË | Kisha Jeta Triumfale (Triumphant Life Church), Sarandë |
| sign.tagline | Ndërtojmë kishën ndërsa ecim me Perëndinë [verify] | We build the church as we walk with God |
| sign.tagline_caps | NDËRTOJMË KISHËN NDËRSA ECIM ME PERËNDINË [verify] | (same, uppercase as on the sign) |
| sign.member | Anëtare e Vëllazërisë Ungjillore të Shqipërisë (VUSH) [verify] | Member of the Evangelical Brotherhood of Albania (VUSH) |

1. **The name and town on the sign match this deck exactly.** "SARANDË" carries the ë.
2. **Tagline: [verify].** The photo is a low-resolution capture. The words fit the letter shapes and the line is correct Albanian, but the small letters are blurry. Keep `[verify]` until someone checks a sharper photo or asks the church.
    - **a.** Grammar is sound: *ndërtojmë* (we build), *kishën* (the church, object form), *ndërsa* (while / as), *ecim* (we walk), *me Perëndinë* (with God).
    - **b.** It is not a known published motto. A web search found no other use of the phrase, so it is likely the church's own line.
3. **Membership line: wording only, not the logo.** The sign carries the VUSH logo. We do not copy or redraw the logo from the sign. (Since 2026-11-12 the VUSH section shows VUSH's official logo file, unchanged; see 21.9.)
    - **a.** *Anëtare* is the feminine form because it agrees with *Kisha* (the church). The masculine *anëtar i* would be wrong here.
    - **b.** Use the full name. Do not write "e VUSH-it" or "e VUSH-së": how the bare acronym takes endings is not settled, and the full name avoids the problem.
    - **c.** English: "Evangelical Brotherhood of Albania" is the literal name. "Albanian Evangelical Alliance" is also used in the international press. Pick one and keep it.
    - **d.** `[verify]` stays until the church confirms the membership is current. A sign can be older than the facts.

### 16.2 Board title and section labels

| Key | AL | EN |
|---|---|---|
| board.title | Stili vizual i faqes | Look and Feel |
| board.draft | Skicë për diskutim | Draft for discussion |
| board.mood | Atmosfera | Mood |
| board.palette | Paleta e ngjyrave | Color Palette |
| board.type | Tipografia | Typography |
| board.buttons | Butonat dhe lidhjet | Buttons and Links |
| board.nav | Navigimi | Navigation |
| board.hero | Shembull i banerit kryesor | Hero Banner Sample |
| board.images | Trajtimi i imazheve | Image Treatment |
| board.emblem | Emblema | Emblem |

### 16.3 Mood words

| Key | AL | EN |
|---|---|---|
| mood.1 | Mikpritje | Welcoming |
| mood.2 | Shpresë | Hope |
| mood.3 | Themele të forta | Rooted (lit. "strong foundations") |
| mood.4 | Gëzim | Joy |
| mood.5 | Fitore | Triumph (lit. "victory") |

Nouns, not adjectives, so no gender agreement is needed. "Themele të forta" also echoes the sign's "we build the church".

### 16.4 Type specimen

| Key | AL | EN |
|---|---|---|
| type.h1 | Jeta triumfale fillon në Krisht | Triumphant life begins in Christ |
| type.h2 | Bashkohuni me ne në adhurim | Join Us for Worship |
| type.h3 | Mikpritje e ngrohtë | A Warm Welcome |
| type.body | Kisha është më shumë se një ndërtesë: është një familje që rritet së bashku në besim. Këtu çdokush gjen një vend dhe një fjalë shprese. | The church is more than a building: it is a family that grows together in faith. Here everyone finds a place and a word of hope. |
| type.caption | Sarandë, buzë Detit Jon | Sarandë, on the Ionian Sea |
| type.link | Mësoni më shumë | Learn More |
| type.caps_test | MIRË SE VINI NË SARANDË | WELCOME TO SARANDË |

1. H1, H2, H3 and the link reuse the home-page strings (hero.headline, service.heading, visit.card1.title, welcome.link).
2. The body text makes no church claims. It contains ë, ç and "shprese" so the fonts are tested on real letters.
3. `type.caps_test` is there to check that uppercase Ë renders and does not touch the line above.

### 16.5 Buttons and links

| Key | AL | EN |
|---|---|---|
| btn.primary | Planifikoni vizitën | Plan Your Visit |
| btn.secondary | Rreth nesh | About Us |
| btn.text_link | Mësoni më shumë → | Learn More → |
| btn.facebook | Na ndiqni në Facebook | Follow Us on Facebook |

The secondary button uses "Rreth nesh", not "Shikoni online". We do not yet know whether the church streams.

### 16.6 Navigation sample

Labels come from section 1. For the board's six-item nav: Ballina · Rreth nesh · Shërbesat · Predikimet · Ngjarjet · Kontakt. Header button: **Planifikoni vizitën**. Language toggle: SQ | EN.

### 16.7 Hero banner sample

| Key | AL | EN |
|---|---|---|
| hero.eyebrow | Kisha Jeta Triumfale · Sarandë | Kisha Jeta Triumfale · Sarandë |
| hero.headline | Jeta triumfale fillon në Krisht | Triumphant life begins in Christ |
| hero.subline | Një bashkësi besimi në Sarandë, ku çdokush është i mirëpritur. | A community of faith in Sarandë, where everyone is welcome. |
| hero.time | [Ora e shërbesës] | [Service time] |
| hero.btn_primary | Planifikoni vizitën | Plan Your Visit |
| hero.btn_secondary | Rreth nesh | About Us |

The church name stays in Albanian in the English version too. It is a proper name.

### 16.8 Image treatment labels

| Key | AL | EN |
|---|---|---|
| imgfx.original | Origjinale | Original |
| imgfx.tinted | Me ngjyrat e paletës | Palette-tinted |
| imgfx.scrim | Me hije për tekstin | With a shade for text |
| imgfx.bw | Bardh e zi | Black and white |
| imgfx.placeholder | [Foto e kishës] | [Church photo] |

### 16.9 Emblem

*RETIRED on the site 2026-11-12 (KJT-SI-004 edit 18). Rob: "You can remove, "[Emblem placeholder] · The real emblem will come from the church sign."" The emblem stand-in and its note are gone from the header and footer, and `emblem.placeholder` and `emblem.note` are deleted from the 3 live strings files. The 10 held files still carry them (unused). This table, `board.emblem` (16.2) and the BIBLA note (16.11 note 4.a) are board history only.*

| Key | AL | EN |
|---|---|---|
| emblem.placeholder | [Vendi për emblemën] | [Emblem placeholder] |
| emblem.note | Emblema e vërtetë do të vijë nga tabela e kishës. | The real emblem will come from the church sign. |

"Vendmbajtës" is a literal copy of the English "placeholder". It is used in software menus but reads stiffly. "Vendi për emblemën" ("the place for the emblem") is the natural wording.

### 16.10 Two wording conflicts, settled

1. **Home: "Ballina", not "Kreu".**
    - **a.** "Ballina" (front page) is the clearest, most common label for a home page.
    - **b.** On a church site "Kreu" can also read as "the Head", as in "Krishti është kreu i kishës" (Christ is the head of the church). Avoid that double meaning.
2. **Header button: "Planifikoni vizitën", not "Na Vizitoni".**
    - **a.** A button should name the action. "Planifikoni vizitën" matches the hero button and the English "Plan Your Visit".
    - **b.** "Na vizitoni" (visit us) stays as the nav label and section heading (key nav.visit).
3. **Capitals: Albanian uses sentence case.** Write "Na vizitoni", "Rreth nesh", "Çfarë besojmë", not "Na Vizitoni", "Rreth Nesh". Capitalising every word is an English habit. CSS uppercase for display is fine.
4. **Other first-draft labels that break the "ju" rule**, for whoever builds the board and home page:
    - **a.** "Shiko në Facebook" → **Shikoni në Facebook**.
    - **b.** "Dërgo" (form button) → **Dërgoni**.
    - **c.** "Predikimi i Fundit" → use **Mesazhi i fundit** (key msg.heading), to match this deck.

### 16.11 Screen-reader labels (spoken, not shown)

| Key | AL | EN |
|---|---|---|
| a11y.menu_btn | Menyja | Menu |
| a11y.menu_open (only if the label changes with the state) | Hapni menynë | Open menu |
| a11y.menu_close (only if the label changes with the state) | Mbyllni menynë | Close menu |

1. **Use "Menyja" on the phone menu button.** The board's button keeps one label and shows open or closed through `aria-expanded`. A fixed "Hapni menynë" would be read out as "open the menu" even while the menu is open. "Menyja" is right in both states.
2. **"Hapni / Mbyllni menynë" only if the engineer swaps the label on each tap.** These are the polite "ju" forms, per section 0. Never "Hap menynë" (the "ti" form).
3. Grammar: *meny* (menu) is feminine. *Menyja* = "the menu" (subject form); *menynë* = "the menu" (object form).
4. **Board strings confirmed 2026-10-23:**
    - **a.** "BIBLA" on the emblem book is correct: *Bibla* = "the Bible" (from *Bibël*), as on the church's banner.
    - **b.** "Shërbesa e së Dielës · [Ora e shërbesës]" (hero time line) joins service.name and hero.time. Correct as written.
    - **c.** "Bardh e zi · Me hije për tekstin" (treatment A tag) joins imgfx.bw and imgfx.scrim. Correct as written.

## 17. Skeleton site pages (added 2026-10-23, ticket KJT-SK-002)

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): the 7-page structure is gone. Retired: 17.1.1 page titles and 17.1.2 meta descriptions (except the home ones), the breadcrumb strings, 17.1.5 form notices, the footer about line and quick links (17.1.6), and 17.3 to 17.8 (About, Ministries, Sermons, Events, Contact page, Plan Your Visit page). Still used: the keys named as reused in section 21.*

**Summary:** Strings for the seven skeleton pages, Albanian first, with a full English mirror. Existing keys are reused wherever they fit, and are named by key instead of copied. No church facts: every fact is a bracketed placeholder. Same rules as section 0: polite "ju", every ë and ç kept, Albanian sentence case.

### 17.0 Rules for the skeleton

1. **Reuse first.** Where a row says "reuse", take the string from the named key. Do not retype it.
2. **Placeholders stay in brackets.** A bracketed string is never real copy.
3. **Confirm flag.** Anything the church must confirm carries flag.confirm (17.1.5). *(RETIRED 2026-11-12: placeholders now carry `ph.flag`, 21.5.)*
4. **Nav for the skeleton:** Ballina · Rreth nesh · Shërbesat · Predikimet · Ngjarjet · Kontakt, plus the header button **Planifikoni vizitën**. Leave out nav.give (no Give page) and nav.visit (the button covers it).
5. **Keep sign.member off the skeleton.** Only sign.tagline from 16.1 is used, still marked [verify].
6. **The church name stays in Albanian on the English pages.** Inside an Albanian sentence only *Kisha* changes form (see 15.1.c): "e **Kishës** Jeta Triumfale", "në **Kishën** Jeta Triumfale".
7. **Dates in Albanian:** day, month in lowercase, year ("23 tetor 2026"). Months are never capitalised.

### 17.1 Shared strings (every page)

#### 17.1.1 Page titles (`<title>`, 2 to 4 words)

| Key | AL | EN |
|---|---|---|
| title.home | Kisha Jeta Triumfale | Kisha Jeta Triumfale |
| title.about | Rreth nesh · Jeta Triumfale | About Us · Jeta Triumfale |
| title.ministries | Shërbesat · Jeta Triumfale | Ministries · Jeta Triumfale |
| title.sermons | Predikimet · Jeta Triumfale | Sermons · Jeta Triumfale |
| title.events | Ngjarjet · Jeta Triumfale | Events · Jeta Triumfale |
| title.contact | Kontakt · Jeta Triumfale | Contact · Jeta Triumfale |
| title.visit | Planifikoni vizitën · Jeta Triumfale | Visit Us · Jeta Triumfale |

1. "Jeta Triumfale" is a short brand form for browser tabs only, to fit the 4-word limit. The home page and all body copy use the full name.
2. English visit title is "Visit Us" because "Plan Your Visit · Jeta Triumfale" is 5 words. The page banner still says "Plan Your Visit".

#### 17.1.2 Meta descriptions (one sentence each)

| Key | AL | EN |
|---|---|---|
| meta.home | Kisha Jeta Triumfale është një bashkësi besimi në Sarandë, ku çdokush është i mirëpritur. | Kisha Jeta Triumfale is a community of faith in Sarandë, where everyone is welcome. |
| meta.about | Njihuni me historinë, misionin dhe udhëheqjen e Kishës Jeta Triumfale në Sarandë. | Get to know the story, mission and leadership of Kisha Jeta Triumfale in Sarandë. |
| meta.ministries | Zbuloni shërbesat e Kishës Jeta Triumfale dhe si mund të përfshiheni. | Discover the ministries of Kisha Jeta Triumfale and how you can get involved. |
| meta.sermons | Gjeni mesazhet më të fundit nga Kisha Jeta Triumfale. | Find the latest messages from Kisha Jeta Triumfale. |
| meta.events | Shikoni ngjarjet e ardhshme të Kishës Jeta Triumfale. | See upcoming events at Kisha Jeta Triumfale. |
| meta.contact | Kontaktoni Kishën Jeta Triumfale në Sarandë për çdo pyetje. | Contact Kisha Jeta Triumfale in Sarandë with any questions. |
| meta.visit | Planifikoni vizitën tuaj të parë në Kishën Jeta Triumfale dhe mësoni çfarë mund të prisni. | Plan your first visit to Kisha Jeta Triumfale and learn what to expect. |

Grammar: "nga Kisha" (after *nga*, the plain form), "e Kishës" (of), "në Kishën" / "Kontaktoni Kishën" (object form). All follow 15.1.c.

#### 17.1.3 Header, skip link, breadcrumb, back to top

| Key | AL | EN |
|---|---|---|
| skip.link | Kaloni te përmbajtja | Skip to content |
| nav.aria_main (RETIRED 2026-11-12: the jump menu is labelled by jump.label; see 21.8) | Navigimi kryesor | Main navigation |
| nav.aria_footer (RETIRED, 21.8) | Navigimi në fund të faqes | Footer navigation |
| header.btn | reuse hero.btn_primary: Planifikoni vizitën | Plan Your Visit |
| header.menu_btn | reuse a11y.menu_btn: Menyja | Menu |
| crumb.aria | Ju jeni këtu | You are here |
| crumb.home | Ballina | Home |
| top.link | Kthehuni lart | Back to top |

1. "Kaloni", not "Kalo": "Kalo" is the "ti" form, which section 0 rules out.
2. "Ju jeni këtu" is the natural Albanian for a breadcrumb's spoken label. A literal "breadcrumb" word reads oddly in Albanian.

#### 17.1.4 Language switch

**Superseded by section 19.2 (2026-10-28).** The `SQ | EN` switch and its keys lang.short, lang.sq and lang.en are retired. The language dropdown and its strings (lang.label, lang.group_label) are in 19.2. Original table kept as history:

| Key | AL | EN |
|---|---|---|
| lang.group_label | Zgjidhni gjuhën | Choose language |
| lang.short (retired) | SQ \| EN | SQ \| EN |
| lang.sq (retired) | Shqip | Shqip |
| lang.en (retired) | English | English |

1. Each language's name is written in that language on both pages, so a reader finds their own: "Shqip" carries `lang="sq"`, "English" carries `lang="en"`.
2. Mark the current language with `aria-current="true"`, not with extra words.

#### 17.1.5 Skeleton notices and flags

*RETIRED 2026-11-12 (KJT-SI-004): none of these keys is in the 3 live strings files now. Unknowns show as placeholder blocks with `ph.flag` (21.5); the `[verify]` tag on the VUSH line is built in by the build script.*

| Key | AL | EN |
|---|---|---|
| notice.badge | Në ndërtim | Under construction |
| notice.page | Kjo faqe është në ndërtim. Përmbajtja e vërtetë do të shtohet së shpejti. | This page is under construction. Real content is coming soon. |
| notice.form | Ky formular është vetëm shembull dhe ende nuk dërgon mesazhe. | This form is only a sample and does not send messages yet. |
| flag.confirm | [Për t'u konfirmuar me kishën] | [To confirm with the church] |
| flag.verify | [verify] | [verify] |

1. "Në ndërtim" (under construction) beats "faqe skeleti", which is a calque visitors would not understand. It also quietly echoes the sign's "we build".
2. notice.form is needed: a skeleton form that shows "Thank you, sent" when nothing was sent would be a false statement.

#### 17.1.6 Footer

| Key | AL | EN |
|---|---|---|
| footer.col_about | Rreth nesh | About Us |
| footer.about_text | reuse hero.subline: Një bashkësi besimi në Sarandë, ku çdokush është i mirëpritur. | A community of faith in Sarandë, where everyone is welcome. |
| footer.col_times | Oraret | Service Times |
| footer.times_line | reuse service.name + service.ph_time: Shërbesa e së Dielës · [Ora e shërbesës] | Sunday Service · [Service time] |
| footer.col_links | reuse: Lidhje të shpejta | Quick Links |
| footer.col_contact | reuse: Na kontaktoni | Contact Us |
| footer.col_follow | Na ndiqni | Follow Us |
| footer.tagline | reuse: Duke jetuar fitoren në Krisht. | Living the victory in Christ. |
| footer.copyright | reuse: © 2026 Kisha Jeta Triumfale. Të gjitha të drejtat e rezervuara. | © 2026 Kisha Jeta Triumfale. All rights reserved. |

"Oraret" (the times) is the usual short heading. The English says "Service Times" because a bare "Times" is unclear.

### 17.2 Ballina (home): check of the existing deck

*RETIRED 2026-11-12 (KJT-SI-004): this describes the old 7-page home page. The one page's sections are in 21.1.*

The home sections are covered. Use them as follows.

1. **Hero:** section 16.7. Secondary button = "Rreth nesh" (not "Shikoni online": streaming is unconfirmed).
2. **Tagline band:** sign.tagline, keep [verify]. On the English page show the Albanian line with the English below it.
3. **Welcome + verse:** section 3 + verse.welcome (13).
4. **Service times:** section 4.
5. **Plan a visit:** section 5. Card 3 carries flag.confirm.
6. **Ministries teaser:** section 6 heading, with the card lines from 17.4 (they make fewer claims than section 6). Every card carries flag.confirm.
7. **Latest message:** section 7.
8. **Events teaser:** section 8. When empty, use events.empty (17.6).
9. **Location:** section 9, with img.map.
10. **Footer:** 17.1.6.

New keys for the home page:

| Key | AL | EN |
|---|---|---|
| home.min.link_all | Shikoni të gjitha shërbesat | See All Ministries |
| home.tagline.trans_note | (Përkthim në anglisht) | (English translation) |

home.tagline.trans_note is optional. Use it only if the design labels the English line under the Albanian tagline.

### 17.3 Rreth nesh (About Us)

| Key | AL | EN |
|---|---|---|
| about.title | reuse: Rreth nesh | About Us |
| about.subtitle | reuse: Njihuni me kishën tonë dhe me njerëzit që e përbëjnë. | Get to know our church and the people who make it what it is. |
| about.story.heading | Historia jonë | Our Story |
| about.story.ph | [Historia e kishës: si dhe kur filloi] | [Church history: how and when it began] |
| about.mission.heading | Misioni ynë | Our Mission |
| about.mission.ph | [Deklarata e misionit] | [Mission statement] |
| about.beliefs.heading | Çfarë besojmë | What We Believe |
| about.beliefs.intro (RETIRED 2026-11-12, see 21.8) | Më poshtë janë pikat kryesore të besimit tonë. | Below are the core points of our faith. |
| about.beliefs.item1 | [Pika e besimit 1] | [Belief point 1] |
| about.beliefs.item2 | [Pika e besimit 2] | [Belief point 2] |
| about.beliefs.item3 | [Pika e besimit 3] | [Belief point 3] |
| about.beliefs.item4 | [Pika e besimit 4] | [Belief point 4] |
| about.beliefs.item_text | [Përshkrim i shkurtër] | [Short description] |
| about.leaders.heading | Udhëheqja | Leadership |
| about.leaders.intro | Njihuni me njerëzit që udhëheqin kishën tonë. | Meet the people who lead our church. |
| about.leader.name | [Emri] | [Name] |
| about.leader.role | [Roli] | [Role] |
| about.leader.photo | reuse img.photo: [Foto] | [Photo] |
| about.cta.heading | Ejani të na njihni nga afër | Come and Get to Know Us |
| about.cta.text | Do të gëzohemi t'ju takojmë. | We'd love to meet you. |
| about.cta.btn | reuse: Planifikoni vizitën | Plan Your Visit |

1. Three leader cards, each with about.leader.name, about.leader.role and about.leader.photo. No titles like "Pastor" until the church gives them.
2. Belief items stay as placeholders. The intro line states nothing about what is believed.
3. Grammar: *Historia jonë* (feminine), *Misioni ynë* (masculine). "Ejani" is the polite "ju" form of "come".

### 17.4 Shërbesat (Ministries)

| Key | AL | EN |
|---|---|---|
| min.page.title | Shërbesat | Ministries |
| min.page.subtitle | Ka një vend për ju në familjen e kishës. | There's a place for you in our church family. |
| min.page.intro | Këtu do të gjeni mënyrat si mund të bëheni pjesë e jetës së kishës. | Here you'll find ways to become part of church life. |
| min.page.sample_note | Kjo listë është vetëm shembull dhe do të konfirmohet me kishën. | This list is only a sample and will be confirmed with the church. |
| min.p.card1.title | Fëmijët | Children |
| min.p.card1.text | Një vend ku fëmijët mësojnë për Jezusin. | A place where kids learn about Jesus. |
| min.p.card2.title | Të rinjtë | Youth |
| min.p.card2.text | reuse min.card2.text: Një vend ku të rinjtë rriten në besim dhe miqësi. | A place where young people grow in faith and friendship. |
| min.p.card3.title | Gratë | Women |
| min.p.card3.text | reuse min.card3.text: Gra që inkurajojnë njëra-tjetrën në besim dhe në jetë. | Women encouraging one another in faith and in life. |
| min.p.card4.title | Burrat | Men |
| min.p.card4.text | reuse min.card4.text: Burra që forcojnë njëri-tjetrin në besim. | Men strengthening one another in faith. |
| min.p.card5.title | Lutja | Prayer |
| min.p.card5.text | reuse min.card_alt.text: Lutemi së bashku për njëri-tjetrin dhe për qytetin tonë. | We pray together for one another and for our city. |
| min.p.card6.title | Studimi biblik | Bible Study |
| min.p.card6.text | Studiojmë së bashku Fjalën e Perëndisë. | We study God's Word together. |
| min.p.ph_when | [Dita dhe ora] | [Day and time] |
| min.p.link | reuse min.link: Mësoni më shumë | Learn More |
| min.cta.heading | Dëshironi të përfshiheni? | Want to Get Involved? |
| min.cta.text | Na shkruani dhe do t'ju ndihmojmë të gjeni vendin tuaj. | Write to us and we'll help you find your place. |
| min.cta.btn | reuse footer.col_contact: Na kontaktoni | Contact Us |

1. All six cards are generic categories, not known programs. Each carries flag.confirm and min.p.ph_when.
2. Card 1 drops the "games" from min.card1.text, which was a claim. Use the new line on the home teaser too.
3. Titles use the "the" form, like the others: *Studimi biblik*, not *Studim biblik*.

### 17.5 Predikimet (Sermons)

| Key | AL | EN |
|---|---|---|
| sermons.title | Predikimet | Sermons |
| sermons.subtitle | Mesazhe nga Fjala e Perëndisë për jetën e përditshme. | Messages from God's Word for everyday life. |
| sermons.featured.label | reuse msg.heading: Mesazhi i fundit | Latest Message |
| sermons.ph_title | reuse msg.ph_title: [Titulli i mesazhit] | [Message title] |
| sermons.ph_speaker | reuse msg.ph_speaker: [Folësi] | [Speaker] |
| sermons.ph_date | reuse msg.ph_date: [Data] | [Date] |
| sermons.ph_series | [Seria] | [Series] |
| sermons.ph_passage | [Pasazhi biblik] | [Bible passage] |
| sermons.ph_video | reuse img.video: [Video] | [Video] |
| sermons.btn_watch | reuse: Shikoni | Watch |
| sermons.btn_listen | reuse: Dëgjoni | Listen |
| sermons.past.heading | Mesazhet e mëparshme | Past Messages |
| sermons.past.item1–6 | [Titulli i mesazhit 1] … [Titulli i mesazhit 6] | [Message title 1] … [Message title 6] |
| sermons.filter.label | Filtroni sipas: | Filter by: |
| sermons.filter.all | Të gjitha | All |
| sermons.filter.series | Seria | Series |
| sermons.filter.speaker | Folësi | Speaker |
| sermons.filter.year | Viti | Year |
| sermons.facebook | Shikoni në Facebook | View on Facebook |
| sermons.stream_note | [Për t'u konfirmuar: a i transmeton kisha shërbesat drejtpërdrejt] | [To confirm: whether the church streams its services live] |
| sermons.empty | Mesazhet do të shtohen së shpejti. | Messages will be added soon. |

1. Each past item uses sermons.ph_speaker and sermons.ph_date under its title.
2. "Shikoni në Facebook" means "see it on Facebook", not "watch the stream", so it does not claim video. The English is "View", not "Watch", for the same reason.
3. "Watch" and "Listen" buttons stay as placeholders until streaming is confirmed. sermons.stream_note sits beside them.

### 17.6 Ngjarjet (Events)

| Key | AL | EN |
|---|---|---|
| events.title | Ngjarjet | Events |
| events.subtitle | Çfarë po ndodh në kishën tonë. | What's happening at our church. |
| events.list.heading | reuse events.heading: Ngjarjet e ardhshme | Upcoming Events |
| events.item.name | [Emri i ngjarjes 1] … [Emri i ngjarjes 4] | [Event name 1] … [Event name 4] |
| events.item.date | reuse: [Data] | [Date] |
| events.item.time | reuse: [Ora] | [Time] |
| events.item.place | reuse: [Vendi] | [Place] |
| events.item.text | [Përshkrim i shkurtër] | [Short description] |
| events.ph_month | [Muaji] | [Month] |
| events.btn_calendar | Shtoni në kalendar | Add to Calendar |
| events.btn_details | Më shumë detaje | More Details |
| events.empty | Aktualisht nuk ka ngjarje të tjera të planifikuara. | There are no other events planned right now. |
| events.empty_more | Rikthehuni së shpejti ose na ndiqni në Facebook. | Check back soon or follow us on Facebook. |

events.btn_calendar is optional. In a skeleton it can be shown but should do nothing yet.

### 17.7 Kontakt (Contact)

| Key | AL | EN |
|---|---|---|
| contact.title | Kontakt | Contact |
| contact.subtitle | Jemi këtu për ju. Na shkruani ose na telefononi. | We're here for you. Write to us or give us a call. |
| contact.address | reuse loc.label_address + loc.ph_address + loc.city | Address · [Address] · Sarandë, Albania |
| contact.phone | reuse loc.label_phone + loc.ph_phone | Phone · [Phone] |
| contact.email | reuse loc.label_email + loc.ph_email | Email · [Email] |
| contact.map | [Harta: vendndodhja e kishës] | [Map: church location] |
| contact.directions | reuse loc.btn_directions: Merrni udhëzime | Get Directions |
| contact.form.heading | Na dërgoni një mesazh | Send Us a Message |
| contact.form.first | Emri | First name |
| contact.form.last | Mbiemri | Last name |
| contact.form.email | Email | Email |
| contact.form.phone | Telefoni (opsional) | Phone (optional) |
| contact.form.message | Mesazhi | Message |
| contact.form.submit | Dërgoni | Send |
| contact.form.required | Fushat me * janë të detyrueshme. | Fields marked * are required. |
| contact.form.err_empty | Ju lutemi, plotësoni këtë fushë. | Please fill in this field. |
| contact.form.err_email | Ju lutemi, shkruani një adresë email të vlefshme. | Please enter a valid email address. |
| contact.form.success | Faleminderit! Mesazhi juaj u dërgua. Do t'ju përgjigjemi sa më shpejt. | Thank you! Your message has been sent. We'll reply as soon as we can. |
| contact.form.error | Na vjen keq, mesazhi nuk u dërgua. Ju lutemi, provoni përsëri. | Sorry, your message could not be sent. Please try again. |
| contact.form.privacy | Të dhënat tuaja do të përdoren vetëm për t'ju përgjigjur. [verify] | We will use your details only to reply to you. [verify] |
| contact.facebook | reuse loc.btn_facebook: Na ndiqni në Facebook | Follow Us on Facebook |

1. Show notice.form (17.1.5) above the form. Do not show contact.form.success while the form sends nothing.
2. The privacy line is a promise made in the church's name, so it keeps [verify] until the church agrees to it.
3. "Dërgoni", never "Dërgo" (16.10.4.b).

### 17.8 Planifikoni vizitën (Plan Your Visit)

| Key | AL | EN |
|---|---|---|
| pv.title | Planifikoni vizitën | Plan Your Visit |
| pv.subtitle | Ju presim me gëzim. Ja çfarë duhet të dini para se të vini. | We look forward to seeing you. Here's what to know before you come. |
| pv.expect | reuse section 5: visit.heading, visit.subheading, visit.card1–3 | (same) |
| pv.times | reuse section 4: service.heading, service.name, service.ph_day, service.ph_time | (same) |
| pv.where.heading | reuse loc.heading: Ku ndodhemi | Where to Find Us |
| pv.where.address | reuse loc.ph_address + loc.city: [Adresa], Sarandë, Shqipëri | [Address], Sarandë, Albania |
| pv.parking.heading | Parkimi | Parking |
| pv.parking.ph | [Informacion për parkimin] | [Parking details] |
| pv.kids.heading | reuse visit.card3.title: Për fëmijët | For Kids |
| pv.kids.ph | [Programi për fëmijët] | [Kids' program] |
| pv.faq.heading | Pyetje të shpeshta | Frequently Asked Questions |
| pv.faq.q1 | Si duhet të vishem? | What should I wear? |
| pv.faq.q2 | Sa zgjat shërbesa? | How long is the service? |
| pv.faq.q3 | A ka program për fëmijët? | Is there a program for kids? |
| pv.faq.q4 | A mund të vij nëse nuk kam qenë kurrë në kishë? | Can I come if I've never been to church? |
| pv.faq.answer | [Përgjigjja] | [Answer] |
| pv.form.heading | Na njoftoni që po vini | Let Us Know You're Coming |
| pv.form.intro | Na tregoni kur do të vini dhe do t'ju presim. | Tell us when you're coming and we'll be ready to welcome you. |
| pv.form.name | Emri | Name |
| pv.form.email | Email | Email |
| pv.form.date | Data e vizitës | Date of visit |
| pv.form.people | Sa persona do të vini? | How many people are coming? |
| pv.form.message | Mesazh (opsional) | Message (optional) |
| pv.form.submit | Dërgoni | Send |
| pv.form.success | Faleminderit! Mezi presim t'ju takojmë. | Thank you! We look forward to meeting you. |

1. pv.kids.ph and every FAQ answer carry flag.confirm.
2. **FAQ questions are in the visitor's own voice** ("Si duhet të vishem?" = "How should I dress?"), so the polite "ju" rule does not apply to them. The church's answers will use "ju".
3. All four questions are gender-neutral in Albanian. I avoided "A duhet të jem anëtar…", which forces a masculine or feminine form.
4. Show notice.form above this form too, and the same rule for the success text applies (17.7.1).
5. Reuse contact.form.required, err_empty and err_email for validation.

## 18. Concept update (added 2026-10-23, ticket KJT-SK-002)

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): section 18 describes the 7-page build. Its placement notes (pages, forms, notice.form, flag.confirm calm lines, leader cards, events, the About page, the English band and callouts) are history. The two facts (18.1, 18.2), the alt text and captions (18.6) and the VUSH wording (18.7) are still the source for their keys. The example contact data (18.4) is superseded by the real data in 21.11. What the one page uses now: section 21.*

**Summary:** The skeleton becomes a polished design concept to show the pastor. Two real facts are now known: the Sunday service is at 10:00, and services usually have English translation. Contact details become harmless example data. A slim ribbon on every page says this is a design concept, not the church's official site. Unknown facts stay unconfirmed, but are shown as calm sentences with a small flag instead of bare brackets. Same rules as section 0: polite "ju", every ë and ç kept, Albanian sentence case.

### 18.0 What changed and why

1. **Real facts now in use:** Sunday service at 10:00; services usually have English translation. "Usually" is kept everywhere. Never promise translation every week.
2. **Example data (to be swapped for real values later):** address, phone, email, leader cards. All are harmless. See 18.4.
3. **The ribbon (18.3) replaces the "Në ndërtim" notices.** Remove notice.badge and notice.page from all pages. **Keep notice.form** above both forms: the forms still send nothing, and saying so is a matter of truth, not of building work.
4. **Orthography fix in my earlier key service.name:** days of the week are written in lowercase in standard Albanian, like months (17.0.7). "Shërbesa e së Dielës" becomes **"Shërbesa e së dielës"**. This also updates the composite lines confirmed in 16.11.4.b and 17.1.6.
5. **Still unconfirmed (do not invent):** denomination, streaming, church history, mission statement, belief points, ministry schedules, kids' program details, FAQ answers, the sign tagline and the VUSH membership. Presentation for these is in 18.5.

### 18.1 Service time

**Format decision:**
- **a.** In compact slots (hero line, footer, tables): **"ora 10:00"**, after the service name or the day. Albanian uses the 24-hour clock; "ora" ("at the hour") is the natural lead-in.
- **b.** In running text: **"Çdo të diel, ora 10:00"** ("Every Sunday, at 10:00"). "Çdo të diel" takes the article *të*; never "çdo e diel".
- **c.** As a table value for the day: **"E diel"** (the day name, capital only because it starts the cell).
- **d.** English: **"Sundays at 10:00 AM"** in running text, **"10:00 AM"** in compact slots.

| Key | AL | EN |
|---|---|---|
| service.name (corrected) | Shërbesa e së dielës | Sunday Service |
| service.day (replaces service.ph_day) | E diel | Sunday |
| service.time (replaces service.ph_time) | 10:00 | 10:00 AM |
| service.label_lang (new) | Gjuha | Language |
| service.lang (new) | Shqip, zakonisht me përkthim në anglisht | Albanian, usually with English translation |
| service.when_text (RETIRED 2026-11-12, see 21.8) | Çdo të diel, ora 10:00 | Sundays at 10:00 AM |
| hero.time (replaces placeholder) | ora 10:00 | 10:00 AM |
| hero.time_line (composite) | Shërbesa e së dielës · ora 10:00 | Sunday Service · 10:00 AM |
| footer.times_line (replaces) | Shërbesa e së dielës · ora 10:00 | Sunday Service · 10:00 AM |

**Where these land (every page, AL and EN):**
1. **Hero time line** (index.html): hero.time_line, then hero.trans_short (18.2) on a second small line or as a badge.
2. **Service-times block** (index.html, planifikoni-viziten.html): rows Dita → service.day, Ora → service.time, plus a new third row Gjuha → service.lang.
3. **Footer times line** (all 14 pages): footer.times_line, with footer.trans (18.2) below it in small text.
4. **Planifikoni vizitën:** service block as in point 2, plus the translation block pv.trans (18.2).
5. **Ministry cards** keep their own schedule line (18.5); the Sunday time is not their time.

### 18.2 English translation

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): only `trans.short` (hero and footer), `service.lang` (times card, 18.1) and FAQ `pv.faq.q5` / `a5` are used. `trans.full`, the `pv.trans.*` and `min.trans` callouts, the `en.trans.*` callout and the `en.trans.banner` band are retired, and the "Where each goes" list below (items 1.b and 1.c) describes the retired build. See 21.8.*

The meaning is "services usually have English translation". *Zakonisht* = usually. It must appear in every form.

| Key | AL | EN |
|---|---|---|
| trans.short (hero badge, footer) | Zakonisht me përkthim në anglisht | English translation usually available |
| hero.trans_short | reuse trans.short | reuse trans.short |
| footer.trans | reuse trans.short | reuse trans.short |
| trans.full (one sentence) | Shërbesat tona zakonisht kanë përkthim në anglisht. | Our services usually include English translation. |
| pv.trans.heading (AL pages) | Sillni edhe miqtë tuaj | Bring Your Friends |
| pv.trans.text (AL pages) | Shërbesat tona zakonisht kanë përkthim në anglisht. Nëse keni miq ose të afërm që flasin anglisht, sillini me vete! | Our services usually include English translation. If you have friends or family who speak English, bring them along! |
| min.trans (Shërbesat page, AL) | reuse pv.trans.text | reuse pv.trans.text |
| en.trans.heading (every non-Albanian version, prominent) | Të mirëpritur edhe anglishtfolësit | English Speakers Welcome |
| en.trans.text (every non-Albanian version) | Po e vizitoni Sarandën? Bashkohuni me ne të dielën në orën 10:00. Shërbesat janë në shqip dhe zakonisht kanë përkthim në anglisht, që të mund t'i ndiqni lehtësisht. | Visiting Sarandë? Join us on Sunday at 10:00 AM. Our services are in Albanian and usually include English translation, so you can follow along. |
| en.trans.banner (home page of every non-Albanian version, under hero or as first band) | Anglishtfolës? Jeni të mirëpritur! Shërbesa e së dielës, ora 10:00, zakonisht ka përkthim në anglisht. | English speaker? You're welcome here! Our Sunday service at 10:00 AM usually includes English translation. |
| pv.faq.q5 (new FAQ) | A ka përkthim në anglisht? | Is there English translation? |
| pv.faq.a5 | Po, zakonisht shërbesat kanë përkthim në anglisht. | Yes. Our services usually include English translation. |

1. **Where each goes:**
    - **a.** Hero and footer: trans.short.
    - **b.** AL Planifikoni vizitën and AL Shërbesat: pv.trans.heading + pv.trans.text as a small callout.
    - **c.** Every non-Albanian version (English today, plus the held languages once published): en.trans.heading + en.trans.text on Plan Your Visit and Ministries; en.trans.banner on the home page, high up, so a tourist sees it at once. These are the pages where the line matters most.
    - **d.** FAQ: add q5/a5 on both languages. This answer is a known fact, so it needs no flag.
2. **The AL column of the en.* rows** is there for the record and for the AL mirror if wanted; the non-Albanian pages show the translated text.
3. **Grammar:** *sillini* = "bring them" (polite *sillni* + object *i*). *Po e vizitoni Sarandën* doubles the object with *e*, which is normal with a definite object. *Sarandën* is the object form (15.2).

### 18.3 Concept ribbon (top of every page)
⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "(top of every page)". The ribbon is off in the built files since 2026-12-10 (`showConceptRibbon` is `false`); the live site still shows it until the next deploy.

| Key | AL | EN |
|---|---|---|
| ribbon.text | Propozim dizajni · Kjo nuk është faqja zyrtare e kishës. | Design concept · This is not the church's official website. |
| ribbon.short (phone width) | Propozim dizajni · Jo faqja zyrtare | Design concept · Not the official site |
| ribbon.aria (spoken label for the strip) | Njoftim | Notice |

1. **"Propozim dizajni" ("design proposal") rather than "Koncept dizajni".** It says exactly what this is: an idea shown to the pastor. "Koncept dizajni" is understood but reads like a translated label.
2. Full sentence with a verb, so it reads as polite, not as a stamp. "Faqja zyrtare" = "the official site/page"; *kishës* = "of the church".
3. Show it on every non-Albanian page in that page's own language. Do not make it dismissible.

### 18.4 Example contact data

⚠ SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): Rob gave the real address, phone and email (KJT-SI-004 edit 9). The example values below (Lagjja nr. 1, postcode 9701, +355 69 000 0000, info@example.com), `contact.example_note` and the town-only "Merrni udhëzime" link are history. Notes 2 and 3 (no `tel:` / `mailto:`) no longer apply: the real phone and email are links now.

| Key | AL | EN |
|---|---|---|
| loc.address (replaces loc.ph_address) | Lagjja nr. 1 | Lagjja nr. 1 |
| loc.city (updated) | Sarandë 9701, Shqipëri | Sarandë 9701, Albania |
| loc.address_full (one line) | Lagjja nr. 1, Sarandë 9701, Shqipëri | Lagjja nr. 1, Sarandë 9701, Albania |
| loc.phone (replaces loc.ph_phone) | +355 69 000 0000 | +355 69 000 0000 |
| loc.email (replaces loc.ph_email) | info@example.com | info@example.com |
| contact.example_note (new, contact page, small text) | Adresa, telefoni dhe emaili janë shembuj për këtë propozim. | The address, phone and email are examples for this concept. |

1. **Address form verified:** Sarandë's neighbourhoods are numbered ("Lagjja nr. 1" to "Lagjja nr. 4" appear in real local addresses with postcode 9701). A neighbourhood alone points to no single building, so it is safe example data.
    - **a.** "Lagjja" is the standard spelling (from *lagje*). "Lagja" is a common informal spelling; do not use it here.
    - **b.** "nr." is lowercase inside the address.
    - **c.** Keep "Lagjja nr. 1" in Albanian on the non-Albanian pages, like any local address. Mark it `lang="sq"`.
    - **d.** Web layout "Sarandë 9701" matches how maps and listings show it. (On a posted envelope the postal guide puts the code first, "9701 Sarandë". Not needed on the site.)
2. **Phone:** do not make it a working `tel:` link. A run of zeros is very unlikely to be assigned, but there is no need to dial it.
3. **Email:** example.com is reserved (RFC 2606) and can never be a live mailbox. No .al domain.
4. **"Merrni udhëzime" (Get Directions):** point it at Sarandë in general, not at a pin, until the real address arrives.
5. **contact.example_note** is optional. I recommend it on the Contact page only, because "Lagjja nr. 1" looks real.

**Places these land:** contact.address/phone/email (17.7), pv.where.address (17.8, now loc.address_full), the home location block (section 9), and the footer contact column on all 14 pages ("Adresa: Lagjja nr. 1 / Sarandë 9701, Shqipëri", "Telefoni: +355 69 000 0000", "Email: info@example.com").

### 18.5 Leaders and the remaining unknowns

#### 18.5.1 Leader cards (About page): roles only, no personal names

| Key | AL | EN |
|---|---|---|
| about.leader1.name | Pastori i kishës | Church Pastor |
| about.leader1.role | Predikimi dhe kujdesi baritor | Preaching and pastoral care |
| about.leader2.name | Ekipi i adhurimit | Worship Team |
| about.leader2.role | Muzika dhe adhurimi | Music and worship |
| about.leader3.name | Shërbesa e fëmijëve | Children's Ministry |
| about.leader3.role | Mësime biblike për më të vegjlit | Bible teaching for the little ones |
| about.leader.photo | reuse img.photo, or a photo from 18.6 | |

1. **Why team and ministry names for cards 2 and 3:** they need no gender. A single-person title forces one:
    - **a.** Worship leader: *Udhëheqës i adhurimit* (man) / *Udhëheqëse e adhurimit* (woman).
    - **b.** Children's ministry lead: *Përgjegjës i shërbesës së fëmijëve* (man) / *Përgjegjëse e shërbesës së fëmijëve* (woman). Note *shërbesës së*: *shërbesa* is feminine, so the link word is *së*.
    - **c.** Use these person titles once real people are named.
2. **"Pastori i kishës"** is the natural neutral line. *Pastor* is grammatically masculine; the rare feminine *pastore* is not needed unless the church says so.
3. Card 3 sits on the flag.confirm rule (17.0.3), as visit.card3 does. The photos do show children's activities, so the card is reasonable for a concept.

#### 18.5.2 Calm text for unconfirmed sections

*RETIRED 2026-11-12 (KJT-SI-004), except the four `about.beliefs.item1` to `item4` topic headings (still used in `#besimi`, now as labels over VUSH's statement, 21.10). The calm sentence plus `[Për t'u konfirmuar me kishën]` is gone; unknown sections are now lorem placeholder blocks with `ph.flag` (21.5). `about.beliefs.item_text` is retired.*
⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md 21.10 (the docs writer): `#besimi` is no longer a placeholder. It quotes VUSH's Statement of Faith; note 1 below ("make no statement of what is believed") applies to the labels only.

Pattern: one short sentence that claims nothing, plus the small flag.confirm `[Për t'u konfirmuar me kishën]` in muted small type. No bare brackets as body text.

| Key | AL | EN |
|---|---|---|
| about.story.text (replaces about.story.ph) | Çdo kishë ka një histori. Së shpejti do t'ju tregojmë tonën. | Every church has a story. We'll share ours here soon. |
| about.mission.text (replaces about.mission.ph) | Së shpejti do të ndajmë këtu misionin tonë. | We'll share our mission statement here soon. |
| about.beliefs.item1 | Bibla | The Bible |
| about.beliefs.item2 | Perëndia | God |
| about.beliefs.item3 | Jezu Krishti | Jesus Christ |
| about.beliefs.item4 | Shpëtimi | Salvation |
| about.beliefs.item_text (replaces) | Përshkrimi do të shtohet pas konfirmimit me kishën. | The description will be added once confirmed with the church. |
| min.p.when (replaces min.p.ph_when) | Orari do të njoftohet së shpejti | Schedule coming soon |
| pv.faq.answer (q1–q4, replaces) | Përgjigjja do të shtohet së shpejti. | Answer coming soon. |
| pv.parking.text (replaces pv.parking.ph) | Informacioni për parkimin do të shtohet së shpejti. | Parking details coming soon. |
| pv.kids.text (replaces pv.kids.ph) | Detajet e programit për fëmijët do të shtohen së shpejti. | Details of the kids' program coming soon. |

1. **Belief headings** are topic names only (they make no statement of what is believed). Every evangelical statement of faith covers these, and the church's own banner reads BIBLA. Each card keeps flag.confirm. "Jezu Krishti" is the usual form in a heading; body copy keeps "Jezusi" (14.3).
2. **Mission option:** if the designer wants a pull quote, the sign tagline may sit under "Misioni ynë", labelled "Nga tabela e kishës" ("From the church sign"), still marked [verify]. Do not call it the mission.
3. **Kept as is:** sermons.stream_note (streaming unknown), sermons.empty, events.empty. Denomination is not shown anywhere.
   ⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.2 (the docs writer): the "Denomination is not shown anywhere" line. The pastor bio Rob supplied calls the church "ungjillore" (evangelical); no other section adds a denomination.

#### 18.5.3 Events: one real event now exists

| Key | AL | EN |
|---|---|---|
| events.sunday.name | Shërbesa e së dielës | Sunday Service |
| events.sunday.date | Çdo të diel | Every Sunday |
| events.sunday.time | ora 10:00 | 10:00 AM |
| events.sunday.place | Kisha Jeta Triumfale, Sarandë | Kisha Jeta Triumfale, Sarandë |
| events.sunday.text | Adhurim, lutje dhe Fjala e Perëndisë. Zakonisht me përkthim në anglisht. | Worship, prayer and God's Word. Usually with English translation. |

Show this first on the Events page and the home events teaser, then events.empty + events.empty_more for the rest, instead of bracketed event cards. The text reuses visit.card2 content.

#### 18.5.4 "Në ndërtim" notices

**Remove them** from all inner pages. The ribbon now says this is a concept on every page, and a second notice makes the site look unfinished to the pastor. Retire notice.badge and notice.page. **Keep notice.form** (17.1.5) above both forms.

### 18.6 Photos: alt text and captions

Files are in `design/`. Do not edit the image files; all cropping is done with CSS (`object-fit` / `object-position`). Alt text names no one and guesses no dates or events.

1. **586343070_833003102793114_5590993139167532153_n.jpg** — view over Sarandë and the bay at golden hour, from a hillside. No people, no brands. **Best hero image.**
    - **a.** AL alt: Pamje e Sarandës nga kodra: qyteti, gjiri dhe një anije në det, me male në horizont.
    - **b.** EN alt: View of Sarandë from the hillside: the town, the bay and a ship at sea, with mountains on the horizon.
    - **c.** Caption: reuse type.caption, "Sarandë, buzë Detit Jon" / "Sarandë, on the Ionian Sea".
    - **d.** Crop: the bottom third is scrub and rocks. For a wide hero, sit it high (about `center 40%`).

2. **544474297_769644225795669_8490477722254172647_n.jpg** — large group of adults and children on a pebble beach; two hold certificates, some wave. Umbrellas, palms and a Ferris wheel behind.
    - **a.** AL alt: Një grup i madh të rriturish dhe fëmijësh në një plazh me zhavorr; dy prej tyre mbajnë certifikata dhe disa përshëndesin me dorë. Në sfond: çadra plazhi, palma dhe një rrotë panoramike.
    - **b.** EN alt: A large group of adults and children on a pebble beach; two hold certificates and some wave. Behind them: beach umbrellas, palm trees and a Ferris wheel.
    - **c.** Caption: "Një ditë gëzimi buzë detit" / "A day of joy by the sea".
    - **d.** **Crop needed:** sunbathers in swimwear at the left edge and the right edge, and a restaurant sign at top right. Crop tight on the group (about `55% 70%`, square or 4:3). The top 40% is sky.

3. **544936426_769644335795658_4157318505306769278_n.jpg** — a baptism in the sea: two men waist-deep in the water beside an older woman; one reads from a sheet.
    - **a.** AL alt: Pagëzim në det: dy burra, në ujë deri në bel, qëndrojnë pranë një gruaje të moshuar; njëri prej tyre lexon nga një fletë.
    - **b.** EN alt: A baptism in the sea: two men, waist-deep in the water, stand beside an older woman; one of them reads from a sheet of paper.
    - **c.** Caption: "Pagëzim në det" / "Baptism in the sea".
    - **d.** **Crop needed:** a dark object on the left edge and a white-shirted shoulder in the bottom-left corner. Crop in from the left and bottom (about `60% 40%`). A thin rope crosses the water at the top; cropping the top slightly helps.

4. **615153899_868693612557396_7982502401390197846_n.jpg** — people seated around a long table with food in the church hall. Behind them: blue curtains, a banner with a red cross, a dove and an open book reading BIBLA; a wooden cross draped in white; drums and speakers.
    - **a.** AL alt: Një grup njerëzish ulur rreth një tryeze të gjatë me ushqim në sallën e kishës; pas tyre, një banderolë me një kryq të kuq dhe një libër të hapur me fjalën BIBLA.
    - **b.** EN alt: A group of people seated around a long table with food in the church hall; behind them, a banner with a red cross and an open book reading BIBLA (the Bible).
    - **c.** Caption: "Rreth një tryeze" / "Around one table".
    - **d.** **Crop needed:** a TV at top right shows a "Top Christmas Songs" video with a celebrity's face. Crop so the frame starts just below the TV (about the top 37% cut, landscape). This keeps the BIBLA book and the table. Soda bottle labels on the table are minor.

5. **614665557_868693685890722_2788123234423655148_n.jpg** — children and a few adults smiling and posing in a bright white room with a white cross on the wall; heart and thumbs-up signs, small books in hand.
    - **a.** AL alt: Fëmijë dhe disa të rritur buzëqeshin dhe pozojnë për një foto në një sallë të bardhë me një kryq në mur; disa bëjnë shenjën e zemrës ose ngrenë gishtin e madh lart, disa mbajnë libra të vegjël.
    - **b.** EN alt: Children and a few adults smiling and posing for a photo in a bright room with a cross on the wall; some make heart or thumbs-up signs, some hold small books.
    - **c.** Caption: "Për më të vegjlit" / "For the little ones". Good for the Children card.
    - **d.** Very wide image; works as a band. Keep it centred (about `center 45%`); the child at the bottom-left edge is already cut by the frame.

6. **605329894_856419720451452_3003271954017563513_n.jpg** — a selfie: a man in the foreground; behind him, a room of children and adults holding gift boxes and picture booklets above their heads.
    - **a.** AL alt (full frame): Fëmijë të gëzuar ngrenë lart kuti dhuratash në një sallë, ndërsa një burrë bën një selfi në plan të parë.
    - **b.** EN alt (full frame): Excited children hold gift boxes above their heads in a hall, while a man takes a selfie in the foreground.
    - **c.** AL alt (cropped, man out of frame): Fëmijë të gëzuar ngrenë lart kuti dhuratash në një sallë. EN: Excited children hold gift boxes above their heads in a hall.
    - **d.** Caption: "Gëzimi i dhënies" / "The joy of giving".
    - **e.** **Issues:** the gift boxes carry another charity's logo (they look like Operation Christmas Child / Samaritan's Purse shoeboxes), on nearly every box, so no crop removes it. A blurred thumb runs down the right edge. Use it small (a card or gallery tile), not as a hero. Crop to the upper half (about `center 25%`) to drop the selfie face and the right edge, then use the cropped alt text.

**Now (KJT-SI-004):** the one page uses photo 1 (hero, alt text only, no caption) and photo 4 (beside History, alt and caption). The other keys are kept for a possible swap (21.7).

**Placement suggestion (history, 7-page build):** hero = photo 1 (Sarandë); welcome = photo 2 (beach group); About / Our Story = photo 4 (shared table) or photo 3 (baptism); Children card = photo 5; Ministries or Events tile = photo 6.

Launch note only, not for this concept: before the real site goes public, the church should confirm it may show the children's faces (photos 2, 5, 6).
⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): the launch note above. Closed per Rob. These photos are still not used or uploaded.

### 18.7 VUSH membership line

Wording re-confirmed: **"Anëtare e Vëllazërisë Ungjillore të Shqipërisë (VUSH)"** / "Member of the Evangelical Brotherhood of Albania (VUSH)". Feminine *Anëtare* agrees with *Kisha*. **I recommend showing it** as plain text (now in the `#vush` section of the one page; the About page is retired), since it is on the church's own sign, with the small `[verify]` flag kept until the church confirms the membership is current.

⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md 21.9 (docs writer): "(no logo)". The `#vush` section now shows VUSH's official logo file, unchanged, plus real text about VUSH. The membership line itself is unchanged and still plain text with [verify].

### 18.8 Keys whose values change (checklist for the engineer)

*History (KJT-SK-002 checklist). Many keys below are retired; item 13's "Kept" keys (notice.form, flag.confirm, flag.verify, sermons.stream_note) are no longer in the live strings files. Current key list: 21.7 and 21.8.*

1. **service.name** → "Shërbesa e së dielës" (lowercase *dielës*) everywhere it appears, including hero and footer lines.
2. **service.ph_day → service.day** "E diel" / "Sunday". **service.ph_time → service.time** "10:00" / "10:00 AM". New row **service.label_lang + service.lang**.
3. **hero.time** → "ora 10:00" / "10:00 AM"; hero line = hero.time_line + **hero.trans_short**.
4. **footer.times_line** → "Shërbesa e së dielës · ora 10:00" / "Sunday Service · 10:00 AM", + **footer.trans** (all 14 pages).
5. **pv.times** → new service values; new **pv.trans** block (AL) / **en.trans** block (EN); new **pv.faq.q5 / a5**.
6. **min.trans** (AL Shërbesat) / **en.trans** (EN Ministries); **en.trans.banner** on the home page of every non-Albanian version.
7. **loc.ph_address → loc.address**, **loc.city** → "Sarandë 9701, …", **loc.ph_phone → loc.phone**, **loc.ph_email → loc.email**; this flows into contact.address/phone/email, pv.where.address and the footer contact column. Optional **contact.example_note**.
8. **about.leader.name / about.leader.role** (×3) → about.leader1–3.name / role.
9. **about.story.ph → about.story.text**, **about.mission.ph → about.mission.text**, **about.beliefs.item1–4** → topic headings, **about.beliefs.item_text** → calm line; each with flag.confirm.
10. **min.p.ph_when → min.p.when**; **pv.faq.answer**, **pv.parking.ph**, **pv.kids.ph** → calm lines with flag.confirm.
11. **events:** add events.sunday.* first; use events.empty for the rest.
12. **New on every page:** ribbon.text / ribbon.short / ribbon.aria.
13. **Retired:** notice.badge, notice.page. **Kept:** notice.form, flag.confirm, flag.verify, sermons.stream_note.

## 19. Languages (Tosk, Gheg, English in full here; 10 more in 19.2a) (added 2026-10-23, ticket KJT-SK-002)

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): Gheg text for the removed pages and forms (19.3.7 About, 19.3.8 Ministries, 19.3.9 Sermons and Events, 19.3.10 Contact, 19.3.11 Plan Your Visit) is retired. The Gheg for the new one-page keys is in section 21. The 10 held languages (19.2a) still carry the old 7-page keys and must be updated from the final text before any is published.*

**Summary:** Every page exists once per published language; 3 today (Tosk, Gheg, English in full below). 10 more are held, not published (19.2a). Tosk = the current Albanian pages at `site/` root, unchanged, and still the default. Gheg = new pages in `site/geg/`, same filenames. English stays in `site/en/`. Facts are the same in all versions (Sunday 10:00; usually English translation; the same example contact data). The concept ribbon shows in all of them.
⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): "The concept ribbon shows in all of them". Off in the built files since 2026-12-10; still shown on the live site until the next deploy.
⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): "the same example contact data". The contact data is real now and the same in all versions.

### 19.1 Decisions

1. **Tosk = the standard Albanian text as it is now. No new Tosk text is needed.**
    - **a.** Standard written Albanian is built on Tosk. Sarandë is a Tosk town, and the pastor and his people read and write the standard.
    - **b.** Local Tosk speech features (Lab forms) would look folksy or careless on a church website. In writing, southern readers expect the standard.
    - **c.** Default stays Tosk at the root. I agree with the PM's layout: the town is Tosk, so the local form greets the visitor first. No linguistic reason to change it.

2. **Gheg = a moderate written Gheg, built on the literary Gheg tradition** (the northern written norm used before 1972 in Shkodër and Elbasan, and still used by Gheg writers today). Not a speech transcript and not a caricature.
    - **a.** Why written, not conversational: speech spelling splits Shkodër from Kosovo (Kosovo "osht", Shkodër "â(sh)t"), and it reads as informal. The literary forms are shared by all northern readers and read as respectful.
    - **b.** **Features used every time:**
        - **i.** *âsht* for *është* (is).
        - **ii.** Infinitive *me* + short participle: *me ardhë, me gjetë, me u rritë, me pritë*. Also *për me* for "in order to" (*për me u konfirmue*).
        - **iii.** Future with *kam me*: *kemi me ju pritë* (we will welcome you), *ka me u shtue* (will be added).
        - **iv.** Short participles: *-uar* → *-ue* (*konfirmue, shtue, tregue*); *-ur* → *-un* as an adjective (*i mirëpritun, të hapun, të ulun*); *-uar* adjectives → *-uem / -ueme* (*të gëzuem, e moshueme, të planifikueme*).
        - **v.** *ua* → *ue* in the possessives and *grua*: *juej, tuej, tueja, grueje*.
        - **vi.** *-n-* where the standard has *-r-*: *Emni, Mbiemni, Shqipni, tyne*.
        - **vii.** *nji* (one, a), *njani-tjetrin* / *njana-tjetrën* (one another), *ma* (more), *çka* (what), *kenë* (been), *bâ / bâjnë* (make, do).
        - **viii.** Gheg words: *ndigjoj* (listen), *shpi* (home), *gjindemi* (we are located), *nalt* (up), *mbas* (after, behind), *hala* (still, yet), *tash për tash* (for now), *veta* (people, persons), *çoj nalt* (lift up), *lajmëroj* (let know), *tue* + participle for "while doing" (*tue jetue*).
    - **c.** **Kept standard on purpose:** final *-ë* stays where the standard writes it. The circumflex (nasal *â*) appears only in *âsht* and the *bâ-* forms, so the text is easy to read. Words that are the same in both dialects stay the same. A row that matches Tosk is correct Gheg, not a gap.
    - **d.** **Avoided "njoftoj" for "announce".** In Gheg *njoftoj* means "to know, get to know", so "Orari do të njoftohet" would read wrongly. I used *shpall* (announce) and *lajmëroj* (let know). *Njoftohuni me…* is used where "get to know" is meant.
    - **e.** **Bible verse: the standard text stays, marked `lang="sq"`.** The 19th-century Gheg New Testament exists, but I cannot verify its exact wording for 1 Corinthians 15:57, and its old spelling would not suit the site. I will not invent a Gheg quotation. The verse and its reference stay exactly as in section 13.
    - **f.** **Proper names stay as written:** church name, sign tagline (still `[verify]`, `lang="sq"`), the VUSH organisation name, "Sarandë", the street (now the real "Rruga Musa Demi 1", 21.11; it was the example "Lagjja nr. 1").

3. **`lang` and `hreflang` codes**
    - **a.** **Tosk: `lang="sq"`, `hreflang="sq"`.** Plain "sq" means standard Albanian, which is what this page is. I rejected "als" (the ISO code for Tosk): no screen reader or browser maps it to an Albanian voice, and Wikipedia uses "als" for Alemannic German, so tools mislabel it.
    - **b.** **Gheg: `lang="sq-x-geg"`, `hreflang="sq-x-geg"`.** It is valid BCP 47 (Albanian + a private-use tag "geg"). Because it starts with "sq", screen readers pick their Albanian voice, browser translate and spell-check treat it as Albanian, and CSS `:lang(sq)` still matches. The registered code "aln" is more exact, but no screen reader has a Gheg voice, so "aln" makes it fall back to the default voice (often English), which reads the text badly. Switch to "aln" only if a Gheg voice ever exists.
    ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): `hreflang="sq-x-geg"` in the page head. No head `hreflang` line lists Gheg (Google does not accept the code); `lang="sq-x-geg"` stays.
    - **c.** **English: `lang="en"`, `hreflang="en"`.**
    - **d.** **In each page's `<head>`, one alternate per language, plus `x-default`:** one line per published version in `languages.json` (3 today; 10 held, see 19.2a); for example `sq` → root page, `sq-x-geg` → `geg/` page, `en` → `en/` page, and so on for the rest; `x-default` → root page. Search engines may ignore the Gheg line. That is harmless.
    ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): the whole point d. Only the Tosk and English pages carry the lines (`sq`, `en`, `x-default`, full https addresses); the Gheg page carries none and no page lists Gheg.
    - **e.** **Inside Gheg pages,** keep `lang="sq"` on the quoted Bible verse and on the sign tagline line, because those are standard-Albanian quotations.

4. **Language dropdown** (full strings in 19.2). Replaces the old `TOSK · GEG · EN` buttons (2026-10-28).
    - **a.** Both Albanian choices are named by dialect the same way. Neither is called plain "Shqip" while the other gets a dialect label. That would rank the Gheg version as "not quite Albanian".
    - **b.** The short labels (TOSK, GEG, EN) and the "·" separators are retired. Only full names show.
    - **c.** Each full label is written in its own form on every page (endonyms): *toskërisht* is the standard word; *gegnisht* is what Gheg speakers call their own speech (the standard spelling is *gegërisht*).
    - **d.** Order of the list is the order of `versions` in `tools/strings/languages.json`, the same on every page: 3 published languages today (the 10 held ones are listed in 19.2a). Tosk comes first because it is the local speech of Sarandë and the default page, not because it ranks higher. A fixed order keeps the list from jumping around. New languages go in the same file; the list grows by itself.

5. **Ribbon in Gheg:** "Propozim dizajni · Kjo nuk âsht faqja zyrtare e kishës." Full set in 19.3.3.

### 19.2 Switcher strings

**Dropdown list entries** (one per language, in `languages.json` order, the same on all versions). The name is the language's own name (`full` in `languages.json`), written in its own language. The table below shows only the three fully copy-decked versions; the 3 published today; the 10 held are in 19.2a and `languages.json`:

| Text | `lang` / `hreflang` | Link target from a root page |
|---|---|---|
| Shqip · toskërisht | sq | `index.html` |
| Shqip · gegnisht | sq-x-geg | `geg/index.html` |
| English | en | `en/index.html` |

**Dropdown button label** (the word before the current name), in the page's own language:

| Key | TOSK | GEG | EN |
|---|---|---|---|
| lang.label | Gjuha | Gjuha | Language |

Shown as "Gjuha: Shqip · toskërisht" / "Language: English".

**List label** (the `aria-label` on the list of languages), in the page's own language:

| Key | TOSK | GEG | EN |
|---|---|---|---|
| lang.group_label | Zgjidhni gjuhën | Zgjidhni gjuhën | Choose language |

1. Mark the current version with `aria-current="true"`.
2. Retired (2026-10-28): lang.short (`SQ | EN`), lang.sq, lang.en from 17.1.4; the short labels (lang.tosk.short, lang.geg.short, lang.en.short) and the separator (lang.sep); the per-language lang.*.full keys (the names now come from `languages.json`).
3. *Zgjidhni gjuhën* is the same in Gheg. It is the form used on northern and Kosovo websites.
4. A new language needs `lang.label` and `lang.group_label` in its own strings file like every other key. A missing key fails the build.

### 19.2a Languages added 2026-10-28, now held (ticket KJT-GL-003)

**HELD.** Rob: "Yes show only Tosk, Gheg and English." and "Wait stop doing the transalations until the site is ready". All 10 are set to `"published": false` in `languages.json`: no pages, not in the dropdown, not on the live site. Their strings files stay in `tools/strings/`, untouched. Translation and native checks are held until the site text is final; then the 10 files are updated from the final text before publishing. To bring one back: set `"published": true` (and `nativeReviewed` to `true` after a native check) and rebuild.

1. **Order in the dropdown (when published):** Tosk, Gheg, English, then Rob's list in his order: Polish, Czech, Italian, German, Greek, Serbian (Latin script), Macedonian (Cyrillic), Swedish, Norwegian (Bokmål), Danish. 13 defined; 3 shown today.
2. **Where their text lives:** the 10 held languages live **only** in their strings files (`tools/strings/pl.json`, `cs.json`, `it.json`, `de.json`, `el.json`, `sr-Latn.json`, `mk.json`, `sv.json`, `nb.json`, `da.json`). This copy deck does not repeat them. Tosk, Gheg and English stay fully in this deck.
3. **Review notice** for any published version marked `"nativeReviewed": false` in `languages.json`. Shown on every page of that version once it is published. Required only in strings files of unreviewed versions (Tosk and Gheg do not have them).

| Key | EN text |
|---|---|
| review.notice | "This page was translated with the help of software and has not yet been checked by a native speaker. The Albanian version is the original." |
| review.link | "Read the Albanian original" (goes to the same page in Tosk) |

4. When a native speaker has checked a language, set its flag to `true` and rebuild. The notice disappears.

### 19.3 Gheg column (key → GEG)

Same keys as sections 1 to 18. A GEG value that matches the Tosk value is correct Gheg (19.1.2.c). Polite "ju" everywhere, as section 0. Every ë and ç kept.

#### 19.3.1 Page titles

| Key | GEG |
|---|---|
| title.home | Kisha Jeta Triumfale |
| title.about | Rreth nesh · Jeta Triumfale |
| title.ministries | Shërbesat · Jeta Triumfale |
| title.sermons | Predikimet · Jeta Triumfale |
| title.events | Ngjarjet · Jeta Triumfale |
| title.contact | Kontakt · Jeta Triumfale |
| title.visit | Planifikoni vizitën · Jeta Triumfale |

#### 19.3.2 Meta descriptions

| Key | GEG |
|---|---|
| meta.home | Kisha Jeta Triumfale âsht nji bashkësi besimi në Sarandë, ku çdokush âsht i mirëpritun. |
| meta.about | Njoftohuni me historinë, misionin dhe udhëheqjen e Kishës Jeta Triumfale në Sarandë. |
| meta.ministries | Zbuloni shërbesat e Kishës Jeta Triumfale dhe si mundeni me u përfshi. |
| meta.sermons | Gjeni mesazhet ma të fundit prej Kishës Jeta Triumfale. |
| meta.events | Shikoni ngjarjet që vijnë në Kishën Jeta Triumfale. |
| meta.contact | Kontaktoni Kishën Jeta Triumfale në Sarandë për çdo pyetje. |
| meta.visit | Planifikoni vizitën tuej të parë në Kishën Jeta Triumfale dhe mësoni çka mundeni me pritë. |

Grammar: *prej* takes the ablative, so "prej **Kishës** Jeta Triumfale" (the standard has "nga Kisha"). Only *Kisha* changes form, as 15.1.c.

#### 19.3.3 Ribbon, skip link, header, navigation

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): `nav.*` (including `nav.aria_main`), `header.btn` and `crumb.*` are retired. Still used: ribbon keys, skip.link, header.menu_btn, top.link. The Gheg jump-menu keys are in 21.3.*

| Key | GEG |
|---|---|
| ribbon.text | Propozim dizajni · Kjo nuk âsht faqja zyrtare e kishës. |
| ribbon.short | Propozim dizajni · Jo faqja zyrtare |
| ribbon.aria | Njoftim |
| skip.link | Kaloni te përmbajtja |
| a11y.menu_btn (header.menu_btn) | Menyja |
| nav.aria_main | Navigimi kryesor |
| nav.aria_footer | Navigimi në fund të faqes |
| nav.home | Ballina |
| nav.about | Rreth nesh |
| nav.ministries | Shërbesat |
| nav.sermons | Predikimet |
| nav.events | Ngjarjet |
| nav.contact | Kontakt |
| header.btn | Planifikoni vizitën |
| crumb.aria | Ju jeni këtu |
| crumb.home | Ballina |
| top.link | Kthehuni nalt |

*Njoftim* (notice) is fine here: as a noun it means "notice, announcement" across the north too.

#### 19.3.4 Footer (all pages)

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): `footer.col_about`, `footer.about_text` and `footer.col_links` are retired. The footer translation line now uses `trans.short`.*
⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): the `footer.contact.*` rows (example address, phone, email). The footer builds its contact lines from `loc.label_*` + `loc.address`, `loc.city`, `loc.phone`, `loc.email`.

| Key | GEG |
|---|---|
| sign.name (brand, footer) | Kisha Jeta Triumfale / Sarandë (unchanged, proper name) |
| footer.tagline | Tue jetue fitoren në Krisht. |
| footer.col_about | Rreth nesh |
| footer.about_text | Nji bashkësi besimi në Sarandë, ku çdokush âsht i mirëpritun. |
| footer.col_times | Oraret |
| footer.times_line | Shërbesa e së dielës · ora 10:00 |
| footer.trans | Zakonisht me përkthim në anglisht |
| footer.col_links | Lidhje të shpejta |
| footer.col_contact | Na kontaktoni |
| footer.contact.address (new key: the footer address lines from 18.4) | Adresa: Lagjja nr. 1 / Sarandë 9701, Shqipni |
| footer.contact.phone (new key) | Telefoni: +355 69 000 0000 |
| footer.contact.email (new key) | Email: info@example.com |
| footer.col_follow | Na ndiqni |
| footer.copyright | © 2026 Kisha Jeta Triumfale. Të gjitha të drejtat e rezervueme. |
| ~~emblem.placeholder~~ RETIRED (edit 18, 21.8) | [Vendi për emblemën] |
| ~~emblem.note~~ RETIRED (edit 18, 21.8) | Emblema e vërtetë ka me ardhë prej tabelës së kishës. |

*Tue jetue* is the Gheg form of *duke jetuar* ("living"). The footer link list reuses the nav labels plus header.btn.

#### 19.3.5 Home page

*PARTLY RETIRED 2026-11-12 (KJT-SI-004): `sign.tagline`, `welcome.*`, `verse.*`, `service.when_text`, `trans.full`, `visit.*`, `min.*`, `home.*`, `msg.*` and `events.*` are retired. Still used: `hero.*` (not `hero.time`), `trans.short`, `service.heading`, `service.name`, `service.label_*`, `service.day`, `service.time`, `service.lang`, `loc.heading`, `img.map`. See 21.7.*
⚠ PARTLY SUPERSEDED 2027-01-01 by design/copy-deck.md section 21.14 (the docs writer): "`events.*` are retired" for `events.heading` (back, with new text) and the new `events.prayer.*` keys.

| Key | GEG |
|---|---|
| hero.eyebrow | Kisha Jeta Triumfale · Sarandë |
| hero.headline | Jeta triumfale fillon në Krisht |
| hero.subline | Nji bashkësi besimi në Sarandë, ku çdokush âsht i mirëpritun. |
| hero.time | ora 10:00 |
| hero.time_line | Shërbesa e së dielës · ora 10:00 |
| trans.short (hero.trans_short) | Zakonisht me përkthim në anglisht |
| hero.btn_primary | Planifikoni vizitën |
| hero.btn_secondary | Rreth nesh |
| sign.tagline | Ndërtojmë kishën ndërsa ecim me Perëndinë [verify] (unchanged, `lang="sq"`, no translation line) |
| welcome.heading | Mirë se vini! |
| welcome.body | Jemi të gëzuem që jeni këtu. Kisha Jeta Triumfale âsht nji vend ku mundeni me njoftë Perëndinë, me u rritë në besim dhe me gjetë nji familje. Cilado qoftë e kaluemja juej, këtu ka vend për ju. |
| welcome.link | Mësoni ma shumë |
| verse.welcome | "Por ta falënderojmë Perëndinë që na jep fitoren me anë të Zotit tonë Jezu Krisht." (unchanged, `lang="sq"`, see 19.1.2.e) |
| verse.welcome.ref | 1 Korintasve 15:57 |
| service.heading | Bashkohuni me ne në adhurim |
| service.when_text | Çdo të diel, ora 10:00 |
| trans.full | Shërbesat tona zakonisht kanë përkthim në anglisht. |
| service.name | Shërbesa e së dielës |
| service.label_day | Dita |
| service.day | E diel |
| service.label_time | Ora |
| service.time | 10:00 |
| service.label_lang | Gjuha |
| service.lang | Shqip, zakonisht me përkthim në anglisht |
| visit.subheading | Çka mundeni me pritë |
| visit.heading | Vizita juej e parë |
| visit.card1.title | Mikpritje e ngrohtë |
| visit.card1.text | Kemi me ju pritë me krahë hapun dhe me ju ndihmue me u ndie si në shpi. |
| visit.card2.title | Adhurim |
| visit.card2.text | Këndojmë bashkë, lutemi dhe ndigjojmë Fjalën e Perëndisë. |
| visit.card3.title | Për fëmijët |
| visit.card3.text | Fëmijët mësojnë për Jezusin në nji mjedis të sigurt dhe të gëzuem. |
| visit.btn | Planifikoni vizitën |
| min.heading | Shërbesat tona |
| min.subheading | Ka nji vend për çdo moshë. |
| min.link | Mësoni ma shumë |
| home.min.link_all | Shikoni të gjitha shërbesat |
| msg.heading | Mesazhi i fundit |
| msg.link_all | Të gjitha mesazhet |
| events.heading | Ngjarjet që vijnë |
| events.link_all | Shikoni të gjitha ngjarjet |
| loc.heading | Ku gjindemi |
| img.map | [Harta] |
| home.tagline.trans_note (optional) | (Përkthim në anglisht) |

1. The home ministry cards use min.p.card1–4 (19.3.8). The home message and events blocks use the keys in 19.3.9.
2. *Cilado qoftë e kaluemja juej* = "whatever your past may be". It keeps the meaning of the standard "Pavarësisht nga e kaluara juaj" in a natural Gheg shape.
3. *Ngjarjet që vijnë* ("events that are coming") is what a northern reader says. *E ardhshme* is a standard-language coinage.

#### 19.3.6 Location and example contact data

⚠ SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): the Gheg example values below (Lagjja nr. 1, 9701, +355 69 000 0000, info@example.com), `loc.btn_directions` and `contact.example_note` are history. Current Gheg: 21.11.

| Key | GEG |
|---|---|
| loc.label_address | Adresa |
| loc.address | Lagjja nr. 1 |
| loc.city | Sarandë 9701, Shqipni |
| loc.address_full (pv.where.address) | Lagjja nr. 1, Sarandë 9701, Shqipni |
| loc.label_phone | Telefoni |
| loc.phone | +355 69 000 0000 |
| loc.label_email | Email |
| loc.email | info@example.com |
| loc.btn_directions | Merrni udhëzime |
| loc.btn_facebook | Na ndiqni në Facebook |
| contact.example_note | Adresa, telefoni dhe emaili janë shembuj për këtë propozim. |

*Shqipni* is the Gheg name of the country (standard *Shqipëri*). The map stand-in's city tag uses loc.city too.

#### 19.3.7 Rreth nesh (About Us)

| Key | GEG |
|---|---|
| about.title | Rreth nesh |
| about.subtitle | Njoftohuni me kishën tonë dhe me njerëzit e saj. |
| about.story.heading | Historia jonë |
| about.story.text | Çdo kishë ka nji histori. Së shpejti kemi me ju tregue tonën. |
| about.mission.heading | Misioni ynë |
| about.mission.text | Së shpejti kemi me nda këtu misionin tonë. |
| sign.member | Anëtare e Vëllazërisë Ungjillore të Shqipërisë (VUSH) [verify] (unchanged: the organisation's own name) |
| about.beliefs.heading | Çka besojmë |
| about.beliefs.intro (RETIRED 2026-11-12, see 21.8) | Ma poshtë janë pikat kryesore të besimit tonë. |
| about.beliefs.item1 | Bibla |
| about.beliefs.item2 | Perëndia |
| about.beliefs.item3 | Jezu Krishti |
| about.beliefs.item4 | Shpëtimi |
| about.beliefs.item_text | Përshkrimi ka me u shtue mbas konfirmimit me kishën. |
| about.leaders.heading | Udhëheqja |
| about.leaders.intro | Njoftohuni me njerëzit që e udhëheqin kishën tonë. |
| about.leader1.name | Pastori i kishës |
| about.leader1.role | Predikimi dhe kujdesi baritor |
| about.leader2.name | Ekipi i adhurimit |
| about.leader2.role | Muzika dhe adhurimi |
| about.leader3.name | Shërbesa e fëmijëve |
| about.leader3.role | Mësime biblike për ma të vegjlit |
| about.cta.heading | Ejani me na njoftë |
| about.cta.text | Kemi me u gëzue me ju takue. |
| about.cta.btn | Planifikoni vizitën |

1. about.subtitle says "its people" (*njerëzit e saj*) instead of "the people who make it up". Same meaning, and it avoids a rare Gheg form of *përbëj*.
2. about.cta.heading drops "nga afër" (up close). "Ejani me na njoftë" ("Come and get to know us") is the natural Gheg invitation; the "up close" was only emphasis.

#### 19.3.8 Shërbesat (Ministries)

| Key | GEG |
|---|---|
| min.page.title | Shërbesat |
| min.page.subtitle | Ka nji vend për ju në familjen e kishës. |
| min.page.intro | Këtu keni me gjetë mënyrat si mundeni me u bâ pjesë e jetës së kishës. |
| min.page.sample_note | Kjo listë âsht vetëm shembull dhe ka me u konfirmue me kishën. |
| min.p.card1.title | Fëmijët |
| min.p.card1.text | Nji vend ku fëmijët mësojnë për Jezusin. |
| min.p.card2.title | Të rinjtë |
| min.p.card2.text | Nji vend ku të rinjtë rriten në besim dhe miqësi. |
| min.p.card3.title | Gratë |
| min.p.card3.text | Gra që inkurajojnë njana-tjetrën në besim dhe në jetë. |
| min.p.card4.title | Burrat |
| min.p.card4.text | Burra që forcojnë njani-tjetrin në besim. |
| min.p.card5.title | Lutja |
| min.p.card5.text | Lutemi bashkë për njani-tjetrin dhe për qytetin tonë. |
| min.p.card6.title | Studimi biblik |
| min.p.card6.text | Studiojmë bashkë Fjalën e Perëndisë. |
| min.p.when | Orari ka me u shpallë së shpejti |
| min.p.link | Mësoni ma shumë |
| min.trans | reuse pv.trans.heading + pv.trans.text (19.3.11) |
| min.cta.heading | Dëshironi me u përfshi? |
| min.cta.text | Na shkruani dhe kemi me ju ndihmue me gjetë vendin tuej. |
| min.cta.btn | Na kontaktoni |

The hidden heading on this page (`min-list-h`) uses min.heading: *Shërbesat tona*.

#### 19.3.9 Predikimet (Sermons) and Ngjarjet (Events)

| Key | GEG |
|---|---|
| sermons.title | Predikimet |
| sermons.subtitle | Mesazhe prej Fjalës së Perëndisë për jetën e përditshme. |
| sermons.featured.label | Mesazhi i fundit |
| sermons.empty | Mesazhet kanë me u shtue së shpejti. |
| sermons.stream_note | [Për me u konfirmue: a i transmeton kisha shërbesat drejtpërdrejt] |
| sermons.facebook | Shikoni në Facebook |
| events.title | Ngjarjet |
| events.subtitle | Çka po ndodh në kishën tonë. |
| events.list.heading | Ngjarjet që vijnë |
| events.sunday.name | Shërbesa e së dielës |
| events.sunday.date | Çdo të diel |
| events.sunday.time | ora 10:00 |
| events.sunday.place | Kisha Jeta Triumfale, Sarandë |
| events.sunday.text | Adhurim, lutje dhe Fjala e Perëndisë. Zakonisht me përkthim në anglisht. |
| events.btn_details | Ma shumë detaje |
| events.empty | Tash për tash nuk ka ngjarje të tjera të planifikueme. |
| events.empty_more | Rikthehuni së shpejti ose na ndiqni në Facebook. |

The event date tile uses service.day + service.time (*E diel* / *10:00*). The Sermons page closing band uses service.heading + service.when_text + header.btn.

#### 19.3.10 Kontakt (Contact)

| Key | GEG |
|---|---|
| contact.title (also the section `aria-label`) | Kontakt |
| contact.subtitle | Jemi këtu për ju. Na shkruani ose na telefononi. |
| contact.form.heading | Na dërgoni nji mesazh |
| notice.form (also the form's `data-notice`) | Ky formular âsht vetëm shembull dhe hala nuk dërgon mesazhe. |
| contact.form.required | Fushat me * janë të detyrueshme. |
| contact.form.first | Emni |
| contact.form.last | Mbiemni |
| contact.form.email | Email |
| contact.form.phone | Telefoni (opsional) |
| contact.form.message | Mesazhi |
| contact.form.privacy | Të dhënat tueja kanë me u përdorë vetëm për me ju përgjigjë. [verify] |
| contact.form.submit | Dërgoni |
| contact.form.err_empty (`data-err-empty`) | Ju lutemi, plotësoni këtë fushë. |
| contact.form.err_email (`data-err-email`) | Ju lutemi, shkruani nji adresë email të vlefshme. |

1. The info column heading on this page uses footer.col_contact (*Na kontaktoni*).
2. *Të dhënat* (personal data) is kept in its standard spelling. It is the fixed legal term, the same in the north.

#### 19.3.11 Planifikoni vizitën (Plan Your Visit)

| Key | GEG |
|---|---|
| pv.title | Planifikoni vizitën |
| pv.subtitle | Ju presim me gëzim. Ja çka duhet me ditë para se me ardhë. |
| pv.trans.heading | Merrni me vete edhe miqtë tuej |
| pv.trans.text | Shërbesat tona zakonisht kanë përkthim në anglisht. Nëse keni miq ose të afërm që flasin anglisht, merrini me vete! |
| pv.where.heading | Ku gjindemi |
| pv.parking.heading | Parkimi |
| pv.parking.text | Informacioni për parkimin ka me u shtue së shpejti. |
| pv.kids.heading | Për fëmijët |
| pv.kids.text | Detajet e programit për fëmijët kanë me u shtue së shpejti. |
| pv.faq.heading | Pyetje të shpeshta |
| pv.faq.q5 | A ka përkthim në anglisht? |
| pv.faq.a5 | Po, zakonisht shërbesat kanë përkthim në anglisht. |
| pv.faq.q1 | Si duhet me u veshë? |
| pv.faq.q2 | Sa zgjat shërbesa? |
| pv.faq.q3 | A ka program për fëmijët? |
| pv.faq.q4 | A mundem me ardhë nëse nuk kam kenë kurrë në kishë? |
| pv.faq.answer | Përgjigjja ka me u shtue së shpejti. |
| pv.form.heading | Na lajmëroni që po vini |
| pv.form.intro | Na tregoni kur keni me ardhë dhe kemi me ju pritë. |
| pv.form.name | Emni |
| pv.form.email | Email |
| pv.form.date | Data e vizitës |
| pv.form.people | Sa veta keni me ardhë? |
| pv.form.message | Mesazh (opsional) |
| pv.form.submit | Dërgoni |

1. **pv.trans:** "Merrni me vete… merrini me vete!" ("take them along"). The standard *sillni* (bring) is less natural in the north, where "bring" is usually *bjer*. *Merrni me vete* works for every reader.
2. **pv.faq.q1** stays in the visitor's own voice and gender-neutral: *Si duhet me u veshë?* ("How should one dress?").
3. **pv.form.heading** uses *lajmëroni* (let us know), not *njoftoni*, for the reason in 19.1.2.d.
4. The page also reuses: visit.* (19.3.5), service.* (19.3.5), loc.* (19.3.6), notice.form and the form errors (19.3.10), flag.confirm (19.3.12).

#### 19.3.12 Flags

*RETIRED 2026-11-12 (KJT-SI-004): `flag.confirm` and `flag.verify` are not in the live strings files. The Gheg placeholder flag is `ph.flag` (21.5).*

| Key | GEG |
|---|---|
| flag.confirm | [Për me u konfirmue me kishën] |
| flag.verify | [verify] |

#### 19.3.13 Photos: alt text and captions (section 18.6)

Section 18.6 numbers the photos but gives them no keys. These keys follow its numbering. In use today: `photo1.alt`, `photo4.alt`, `photo4.caption`. The rest are kept for a possible swap (21.7).

| Key | GEG |
|---|---|
| photo1.alt (sarande-bay) | Pamje e Sarandës prej kodrës: qyteti, gjiri dhe nji anije në det, me male në horizont. |
| photo1.caption (type.caption) | Sarandë, buzë Detit Jon |
| photo2.alt (beach-group) | Nji grup i madh të rritunish dhe fëmijësh në nji plazh me zhavorr; dy prej tyne mbajnë certifikata dhe disa përshëndesin me dorë. Në sfond: çadra plazhi, palma dhe nji rrotë panoramike. |
| photo2.caption | Nji ditë gëzimi buzë detit |
| photo3.alt (baptism) | Pagëzim në det: dy burra, në ujë deri në bel, qëndrojnë pranë nji grueje të moshueme; njani prej tyne lexon prej nji flete. |
| photo3.caption | Pagëzim në det |
| photo4.alt (shared-meal) | Nji grup njerëzish të ulun rreth nji tryeze të gjatë me ushqim në sallën e kishës; mbas tyne, nji banderolë me nji kryq të kuq dhe nji libër të hapun me fjalën BIBLA. |
| photo4.caption | Rreth nji tryeze |
| photo5.alt (kids-group) | Fëmijë dhe disa të rritun buzëqeshin dhe pozojnë për nji foto në nji sallë të bardhë me nji kryq në mur; disa bâjnë shenjën e zemrës ose çojnë gishtin e madh nalt, disa mbajnë libra të vegjël. |
| photo5.caption | Për ma të vegjlit |
| photo6.alt_cropped (gift-boxes, as used on the site) | Fëmijë të gëzuem çojnë nalt kuti dhuratash në nji sallë. |
| photo6.alt_full | Fëmijë të gëzuem çojnë nalt kuti dhuratash në nji sallë, ndërsa nji burrë bân nji selfi në plan të parë. |
| photo6.caption | Gëzimi i dhënies |

1. "BIBLA" stays as written: it is the word printed on the banner.
2. photo6.caption keeps the standard noun *dhënia* (giving). It is understood everywhere, and I am not certain of a written Gheg noun form, so I did not guess one.

### 19.4 Tosk version: changes

**No text changes.** The current root pages are the Tosk version as they stand.

Only the language switch changes, on every root page and every `en/` page:
1. Replace the `SQ | EN` switch with the language dropdown in 19.2.
2. Add the `sq-x-geg` and `x-default` alternates to each page's `<head>` (19.1.3.d).
   ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 2 "Site map and search engines" (the docs writer): item 2. There is no `sq-x-geg` alternate, and the Gheg page has no alternates at all.
3. Retire lang.short, lang.sq and lang.en (17.1.4).

## 20. Fixes (added 2026-10-23, ticket KJT-SK-002)

*RETIRED 2026-11-12 (KJT-SI-004): the people-count field and both forms are removed; this fix no longer applies.*

### 20.1 Number error on "Sa persona do të vini?"

Code review found that the people-count field on Planifikoni vizitën showed the "fill in this field" error for 0, a negative number or a decimal. It gets its own message.

| Key | TOSK | GEG | EN |
|---|---|---|---|
| contact.form.err_min | Ju lutemi, shkruani një numër të plotë, 1 ose më shumë. | Ju lutemi, shkruani nji numër të plotë, 1 ose ma shumë. | Please enter a whole number, 1 or more. |

1. Key name follows its siblings (contact.form.err_empty, contact.form.err_email), which every form already reuses (19.3.11 note 4).
2. *Numër i plotë* is the everyday word for a whole number. Polite "ju", as section 0.
3. Gheg uses *nji* and *ma* (19.1.2.b.vii). Everything else is the same in both dialects.

## 21. One-page site (added 2026-11-12, ticket KJT-SI-004)

Rob: "I want to really simplify the site so that it just has the information we need." The 7 pages became one scrolling page per language. Phase 2 (same day): real VUSH text, history and logo (21.9), VUSH's Statement of Faith (21.10) and the pastor title "Pastor" (21.4). Strings below are copied from `tools/strings/sq.json`, `sq-x-geg.json` and `en.json`. The strings files are the source; update both together. Same rules as section 0: polite "ju", keep every ë and ç. Gheg follows 19.1.2. The 10 held languages do not have these keys yet.

### 21.1 Page sections (order and ids)

1. `#ballina` hero · 2. `#oraret` worship times · 3. `#adresa` address · 4. `#pastori` pastor · 5. `#historia` history · 6. `#besimi` statement of faith · 7. `#vush` VUSH · 8. `#klubi` English Club · 9. `#pyetje` FAQ · 10. `#kontakt` contact. Ids are Albanian in every language.
⚠ PARTLY SUPERSEDED 2027-01-01 by design/copy-deck.md section 21.14 (the docs writer): "8. `#klubi` English Club". Section 8 is now `#ngjarjet` Events.

### 21.2 Real text and its source

1. **Pastor bio** (keys `pastor.*`): Rob's own text. Tosk is his, with one typo fix: "kishes" to "kishës". Gheg and English were written by the Albanian linguist, adding nothing.
2. **Denomination:** the bio calls the church "ungjillore" (evangelical). That is the church's own text. No other section adds a denomination. This partly supersedes 18.5.2 note 3.
3. **Other real text:** Sunday 10:00, English translation usually available, the Facebook link, all 5 FAQ answers in 21.6 (`pv.faq.a1` to `a5`), the church's address, phone and email in 21.11, the VUSH section text in 21.9 (facts about VUSH, not about the church), and VUSH's Statement of Faith in 21.10 (VUSH's text, marked [verify] until the pastor confirms the church holds it).
   ⚠ PARTLY SUPERSEDED 2026-12-11 by design/site-spec.md section 3 "Dress-code answer, structured" (the docs writer): "(`pv.faq.a1` to `a5`)" in item 3 above. Answer 1 now uses the structured keys `pv.faq.a1.title`, `.p1`, `.p2`, `.li1` to `.li4`, `.principle_label`, `.principle`, `.verse`, `.verse_ref` (Gheg also `.verse_lang`); the plain key `pv.faq.a1` is gone. Answers 2 to 5 keep their plain keys.
4. **Example data:** none left. Address, phone and email are real since KJT-SI-004 edit 9 (21.11). The VUSH membership line stays plain text marked [verify]; the membership is not verified (21.9).
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): "marked [verify]" in items 3 and 4 above. The tag is gone from the pages (Rob: "Remove all [verify] tags"); the membership is still not verified.
   ⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.11 (the docs writer): the earlier "Not real (example data): address, phone, email".

### 21.3 Jump menu and headings (new keys)

| Key | Tosk | Gheg | English |
|---|---|---|---|
| jump.label | Në këtë faqe | Në këtë faqe | On this page |
| jump.times | Oraret | Oraret | Service Times |
| jump.where | Adresa | Adresa | Address |
| jump.pastor | Pastori | Pastori | Pastor |
| jump.history | Historia | Historia | History |
| jump.faith | Besimi | Besimi | Faith |
| jump.vush | VUSH | VUSH | VUSH |
| jump.club | Klubi i anglishtes | Klubi i anglishtes | English Club |
| jump.faq | Pyetje | Pyetje | FAQ |
| jump.contact | Kontakt | Kontakt | Contact |
| pastor.heading | Pastori ynë | Pastori ynë | Our Pastor |
| faith.heading | Deklarata e besimit | Deklarata e besimit | Statement of Faith |
| vush.heading | Kush është Vëllazëria Ungjillore e Shqipërisë (VUSH)? | Kush âsht Vëllazëria Ungjillore e Shqipërisë (VUSH)? | Who is the Evangelical Brotherhood of Albania (VUSH)? |
| club.heading | Klubi i anglishtes | Klubi i anglishtes | English Club |

⚠ PARTLY SUPERSEDED 2027-01-01 by design/copy-deck.md section 21.14 (the docs writer): the 3 texts of the `jump.club` row above, and `club.heading` as a section heading (same words, now a tile heading inside Events).

### 21.4 Pastor section (new keys)

| Key | Tosk | Gheg | English |
|---|---|---|---|
| pastor.name | Elmas Shehu | Elmas Shehu | Elmas Shehu |
| pastor.title | Pastor | Pastor | Pastor |
| pastor.bio1 | Elmas Shehu është pastor dhe predikues i krishterë në Sarandë, Shqipëri. Ai ka përfunduar studimet Bachelor në Teologji pranë International School of Theology and Leadership (ISTL Albania). | Elmas Shehu âsht pastor dhe predikues i krishterë në Sarandë, Shqipni. Ai ka përfundue studimet Bachelor në Teologji pranë International School of Theology and Leadership (ISTL Albania). | Elmas Shehu is a Christian pastor and preacher in Sarandë, Albania. He completed his Bachelor's studies in Theology at the International School of Theology and Leadership (ISTL Albania). |
| pastor.bio2 | Ai shërben në kishën ungjillore "Jeta Triumfale", ku i është përkushtuar predikimit të Fjalës së Perëndisë, formimit të dishepujve dhe ndërtimit të një komuniteti të mbështetur në dashurinë, besimin dhe shpresën në Krishtin. | Ai shërben në kishën ungjillore "Jeta Triumfale", ku i âsht përkushtue predikimit të Fjalës së Perëndisë, formimit të dishepujve dhe ndërtimit të nji komuniteti të mbështetun në dashurinë, besimin dhe shpresën në Krishtin. | He serves at the evangelical church "Jeta Triumfale", where he is devoted to preaching the Word of God, forming disciples, and building a community grounded in love, faith and hope in Christ. |
| pastor.bio3 | Vizioni i tij është të ndihmojë njerëzit të gjejnë jetë tek Perëndia, të ecin me Perëndinë dhe të bëhen pjesë aktive e ndërtimit të kishës. | Vizioni i tij âsht me ndihmue njerëzit që të gjejnë jetë tek Perëndia, të ecin me Perëndinë dhe të bâhen pjesë aktive e ndërtimit të kishës. | His vision is to help people find life in God, walk with God, and become an active part of building the church. |
| pastor.photo.alt (changed, edit 15) | Pastori Elmas Shehu | Pastori Elmas Shehu | Pastor Elmas Shehu |
| ~~pastor.photo.label~~ RETIRED (edit 15) | [Vendi për foton e pastorit] | [Vendi për foton e pastorit] | [Pastor photo placeholder] |

1. **pastor.title** changed 2026-11-12. Rob: "Change the titles under Elmas Shehu to just "Pastor"". It was "Pastor | Predikues | Bachelor në Teologji" (Tosk and Gheg) / "Pastor | Preacher | Bachelor in Theology" (English). The bio is unchanged; it still names the degree.
2. **Pastor photo (edit 15, 2026-11-12).** Rob: "Use this image for the pastor. You can crop this down, but zoom in on the guy in the cap and gown". The real photo replaced the stand-in tile. `pastor.photo.alt` is now the plain name (copied verbatim from the 3 live strings files). It was "Vendi për foton e pastorit. Kjo nuk është foto e tij." / "Vendi për foton e pastorit. Kjo nuk âsht foto e tij." / "Placeholder for the pastor's photo. This is not a picture of him." `pastor.photo.label` is deleted from the 3 live files (linkcheck fails if it returns).
   ⚠ PARTLY SUPERSEDED 2026-11-29 by CLAUDE.md "Pastor photo (edit 19)" (the docs writer): the photo source in this item (the graduation photo, "the guy in the cap and gown"). The alt-text change in this item still holds.
3. **Pastor photo file (edit 19, 2026-11-29).** Rob: "replace the image we have for Elmas Shehu with this one, and see how it looks locally." `pastor-elmas-shehu.jpg` is now 432×540, cropped from `design/elmas.jpg` (part of the church's baptism photo). `pastor.photo.alt` is unchanged. Deployed to the login-protected preview on 2026-11-29. Details: CLAUDE.md "Pastor photo (edit 19)".

### 21.5 Placeholders and English Club (new keys; the club is real text since edit 8)

| Key | Tosk | Gheg | English |
|---|---|---|---|
| ph.flag (visible) | Tekst i përkohshëm — do të zëvendësohet | Tekst i përkohshëm — ka me u zëvendësue | Placeholder text — to be replaced |
| ph.sr_note (screen readers only) | Kjo pjesë ka ende vetëm tekst të përkohshëm, që do të zëvendësohet me tekstin e vërtetë. | Kjo pjesë ka hala vetëm tekst të përkohshëm, që ka me u zëvendësue me tekstin e vërtetë. | This section only has placeholder text for now. It will be replaced with the real text. |
| ph.lorem1 | Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. | (same) | (same) |
| ph.lorem2 | Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. | (same) | (same) |
| club.label_place | Vendi | Vendi | Place |
| club.text | Një grup i vogël të rriturish dhe fëmijësh që mësojnë të flasin anglisht si gjuhë të dytë. Sponsorizohet nga Kisha Jeta Triumfale. | Nji grup i vogël të rritunish dhe fëmijësh që mësojnë me folë anglisht si gjuhë të dytë. Sponsorizohet nga Kisha Jeta Triumfale. | A small group of adults and children learning to speak English as a second language. Sponsored by Triumphant Life Church. |
| club.day | E mërkurë | E mërkurë | Wednesday |
| club.time | 17:30 | 17:30 | 5:30 PM |
| club.place | Kisha Jeta Triumfale | Kisha Jeta Triumfale | Triumphant Life Church (English changed 2026-12-10, see 21.13) |
| ~~club.ph_day~~ RETIRED (edit 8) | [Dita] | [Dita] | [Day] |
| ~~club.ph_time~~ RETIRED (edit 8) | [Ora] | [Ora] | [Time] |
| ~~club.ph_place~~ RETIRED (edit 8) | [Vendi] | [Vendi] | [Place] |

⚠ PARTLY SUPERSEDED 2027-01-01 by design/copy-deck.md section 21.14 (the docs writer): the 3 texts of the `club.label_place` row above ("Vendi" / "Vendi" / "Place").

1. The lorem keys are the same in all three files on purpose (not translated). The lorem paragraphs carry `lang="la"` and `aria-hidden`; screen readers hear ph.sr_note instead.
2. RETIRED (KJT-SI-004 edit 8): the English Club is no longer a placeholder. Its rows still use the labels `service.label_day`, `service.label_time` and `club.label_place`; the values are now `club.day`, `club.time`, `club.place`.
3. English Club source (Rob, KJT-SI-004 edit 8): "English Club / Content = "A small group of adults and children learning to speak English as a second language. Sponsored by Kisha Jeta Triumfale" / Day: Wednesday / Time: 5:30PM / Place: Kisha Jeta Triumfale". English adds a final full stop; "5:30PM" shows as "5:30 PM" to match "10:00 AM". No cost or sign-up info (Rob gave none).
4. **Club address (edit 14, 2026-11-12).** Rob: "For the English Club, add this below "Kisha Jeta Triumfale" "Rruga Musa Demi 1 Saranda, Albania". The address can be on one line, and a map pin so clicking it opens Maps in a new tab". No new keys: the line is `loc.address` + ", " + `loc.city` (21.11), so it shows "Rruga Musa Demi 1, Sarandë, Shqipëri" (Tosk), "Rruga Musa Demi 1, Sarandë, Shqipni" (Gheg), "Rruga Musa Demi 1, Saranda, Albania" (English). The link also carries the hidden `a11y.new_tab` note.

### 21.6 FAQ

1. **Kept, real, shown first and open:** `pv.faq.q5` + `pv.faq.a5` ("A ka përkthim në anglisht?" / "Po, zakonisht shërbesat kanë përkthim në anglisht.").
2. **Answers 1 to 4 are real (Rob, KJT-SI-004 edit 12, 2026-11-12).** Each is one plain paragraph; no placeholder. Copied verbatim from the 3 live strings files:
   ⚠ PARTLY SUPERSEDED 2026-12-11 by design/site-spec.md section 3 "Dress-code answer, structured" (the docs writer): "Each is one plain paragraph" for answer 1. Answer 1 is structured (keys `pv.faq.a1.title`, `.p1`, `.p2`, `.li1` to `.li4`, `.principle_label`, `.principle`, `.verse`, `.verse_ref`, Gheg also `.verse_lang`); answers 2 to 4 stay one plain paragraph.

| Key | Tosk | Gheg | English |
|---|---|---|---|
| pv.faq.q1 | Si duhet të vishem? | Si duhet me u veshë? | What should I wear? |
| pv.faq.a1 (changed, edit 16) | Vishuni rehat. Veshje e përditshme, kostum apo fustan, varet nga ju. | Veshuni rehat. Veshje e përditshme, kostum apo fustan, varet prej jush. | Dress comfortably. Casual attire, a suit, or a dress, it's up to you. |
|   | ⚠ PARTLY SUPERSEDED 2026-12-11 by tools/strings/sq.json, sq-x-geg.json, en.json (the docs writer): the 3 cells of the a1 row above. The plain key `pv.faq.a1` is gone; answer 1 is now the structured set `pv.faq.a1.*` in bullet "a1 structured" below. Live is still the old text until the next deploy. | (same) | (same) |
|   | ⚠ PARTLY SUPERSEDED 2026-12-12 by design/site-spec.md (the docs writer): "Live is still the old text until the next deploy" in the row above. The structured answer 1 is LIVE since 2026-12-12 07:47:19 UTC, release `releases/20261212T074719Z`. | (same) | (same) |
| pv.faq.q2 | Sa zgjat shërbesa? | Sa zgjat shërbesa? | How long is the service? |
| pv.faq.a2 (new) | Shërbesa zgjat rreth një orë e gjysmë. | Shërbesa zgjat rreth nji orë e gjysmë. | The service runs about 1.5 hours. |
| pv.faq.q3 | A ka program për fëmijët? | A ka program për fëmijët? | Is there a program for kids? |
| pv.faq.a3 (new) | Ka një kënd lojërash për fëmijët. | Ka nji kënd lojërash për fëmijët. | Yes, we have a play area available for children during the service, where parents can supervise their children and still hear the message. |
|   | ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/sq.json, sq-x-geg.json and en.json (the docs writer): the Albanian cells and the English cell of the a3 row above. They are OLD. Current, live since 2026-12-10 10:48 UTC: see the "a3 current" row just below. | (same) | Rob, 2026-12-10, item 4. Old English: "There is a play area for the children." |
| pv.faq.a3 (current, live) | Po! Na gëzon shumë kur familjet janë mes nesh, ndaj gjatë shërbesës kemi një kënd lojërash të posaçëm për fëmijët. Jeni të mirëpritur të qëndroni aty me të vegjlit tuaj sa herë që ju duhet. Këndi është rregulluar që edhe aty ta dëgjoni qartë predikimin, ndërsa fëmijët tuaj luajnë. | Po! Na gëzon shumë kur familjet janë mes nesh, ndaj gjatë shërbesës kemi nji kënd lojërash të posaçëm për fëmijët. Jeni të mirëpritun me qëndrue aty me të vegjlit tuej sa herë që ju duhet. Këndi âsht rregullue që edhe aty ta ndigjoni qartë predikimin, ndërsa fëmijët tuej luajnë. | Yes! We love having families with us, so we offer a dedicated play area during the service. You are welcome to stay with your little ones there whenever you need to—it’s set up so you can still clearly hear the message while your children play. |
|   | Albanian by the Albanian linguist, from Rob's English. "The message" is "predikimin" (the sermon), as in the pastor bio. | (same) | Rob, 2026-12-10: "I changed the FAQ for "Is there a program for kids?" to ... and we need that translated for Tosk and Geg". |
| pv.faq.q4 | A mund të vij nëse nuk kam qenë kurrë në kishë? | A mundem me ardhë nëse nuk kam kenë kurrë në kishë? | Can I come if I've never been to church? |
| pv.faq.a4 (new) | Patjetër! Ju ftojmë që ardhja në kishë të jetë gjëja më e rëndësishme për ju këtë javë. | Patjetër! Ju ftojmë që ardhja në kishë të jetë gjëja ma e rëndësishme për ju këtë javë. | Absolutely! Whether you are exploring faith for the first time or just visiting Saranda, we would love to welcome you. |
|   | ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/sq.json and sq-x-geg.json (the docs writer): the 2 Albanian cells of the a4 row above are the OLD wording. Current, live: see the "a4 current" row just below. The English cell stands. | (same) | Rob, 2026-12-10, item 3. Old English: "We’d love for you to join us at church this week—make it the highlight of your Sunday!" |
| pv.faq.a4 (current, live) | Patjetër! Qoftë nëse po njiheni me besimin për herë të parë, qoftë nëse thjesht po e vizitoni Sarandën, do të gëzohemi shumë t'ju mirëpresim. | Patjetër! Qoftë nëse po njiheni me besimin për herë të parë, qoftë nëse thjesht po e vizitoni Sarandën, kemi me u gëzue shumë me ju mirëpritë. | Absolutely! Whether you are exploring faith for the first time or just visiting Saranda, we would love to welcome you. |
|   | Albanian by the Albanian linguist. It was rewritten because the old Albanian said something different ("make coming to church the most important thing for you this week"). | (same) | Same as the English cell above. |

   Old English (kept as history): "Absolutely! Make it the highest priority you have this week."
   ⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/en.json (the docs writer): English pv.faq.a4 (the old English line just above; the English column now shows Rob's own wording, with a curly ’ and an em dash —).
   - **Translation hold:** the Tosk and Gheg texts of `pv.faq.a4` are unchanged and wait on Rob's site review (translation hold, Rob, 2026-12-10). Until then they no longer match the English. The new English is not live yet either (deploys are on hold).
     ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): this whole bullet. Rob, 2026-12-10: "I upped my limit so we can finish and deploy." The hold ended; Tosk and Gheg a3 and a4 are translated and live (release `releases/20261210T104852Z`), and so is the new English.
   - **Fact:** question q4 is "Can I come if I've never been to church?". The new answer does not begin with "yes" but still reads as an answer.

   - **a1 structured (2026-12-11; in the files, uncommitted, NOT live).** Rob, 2026-12-11: "Change the FAQ for clothing to this:" followed by a Tosk dress-code text (church copy). The plain key `pv.faq.a1` is removed from the 3 live strings files and replaced by these keys. Question `pv.faq.q1` is unchanged ("Si duhet të vishem?" / "Si duhet me u veshë?" / "What should I wear?"). The 10 held files still carry the old plain `pv.faq.a1` and must be updated from the final text before publishing. Tosk is Rob's text as given (the Albanian linguist found no typos; only the period after the reference was dropped, because the build adds the dash). Gheg is the Albanian linguist's translation. English is the linguist's translation; the verse is from the World English Bible (public domain).
     ⚠ PARTLY SUPERSEDED 2026-12-12 by design/site-spec.md (the docs writer): "(2026-12-11; in the files, uncommitted, NOT live)" in the bullet title above. The structured answer 1 is LIVE since 2026-12-12 07:47:19 UTC, release `releases/20261212T074719Z`, and is merged into `main` (PR #3, ticket KJT-2).

| Key | Tosk | Gheg | English |
|---|---|---|---|
| pv.faq.a1.title | Etika e veshjes | Etika e veshjes | Dress Etiquette |
| pv.faq.a1.p1 | Në Kishën Jeta Triumfale besojmë se mënyra se si vishemi duhet të pasqyrojë respektin për Perëndinë, për veten dhe për njëri-tjetrin. | Në Kishën Jeta Triumfale besojmë se mënyra si veshemi duhet me pasqyrue respektin për Perëndinë, për veten dhe për njani-tjetrin. | At Triumphant Life Church, we believe the way we dress should reflect respect for God, for ourselves, and for one another. |
| pv.faq.a1.p2 | Ne inkurajojmë një veshje të pastër, të rregullt, modeste dhe të përshtatshme për një ambient adhurimi. | Na inkurajojmë nji veshje të pastër, të rregullt, modeste dhe të përshtatshme për nji ambient adhurimi. | We encourage clothing that is clean, neat, modest, and appropriate for a place of worship. |
| pv.faq.a1.li1 | Të vishemi me dinjitet dhe thjeshtësi. | Me u veshë me dinjitet dhe thjeshtësi. | Dress with dignity and simplicity. |
| pv.faq.a1.li2 | Të shmangim veshjet tepër provokuese ose të papërshtatshme për ambientin e kishës. | Me i shmangë veshjet tepër provokuese ose të papërshtatshme për ambientin e kishës. | Avoid clothing that is overly provocative or inappropriate for church. |
| pv.faq.a1.li3 | Të tregojmë respekt ndaj të tjerëve përmes paraqitjes sonë. | Me tregue respekt ndaj të tjerëve përmes paraqitjes sonë. | Show respect for others through the way we present ourselves. |
| pv.faq.a1.li4 | Të kujtojmë se modestia dhe karakteri i krishterë janë më të rëndësishëm se pamja e jashtme. | Me kujtue se modestia dhe karakteri i krishterë janë ma të randësishëm se pamja e jashtme. | Remember that modesty and Christian character matter more than outward appearance. |
| pv.faq.a1.principle_label | Parimi ynë: | Parimi ynë: | Our principle: |
| pv.faq.a1.principle | Ne nuk e vlerësojmë njeriun nga veshja e tij, por dëshirojmë që gjithçka të bëhet me dinjitet dhe për lavdinë e Perëndisë. | Na nuk e vlerësojmë njeriun prej veshjes së tij, por duem që gjithçka të bâhet me dinjitet dhe për lavdinë e Perëndisë. | We do not judge a person by what they wear, but we want everything to be done with dignity and for the glory of God. |
| pv.faq.a1.verse | "Zbukurimi juaj të mos jetë i jashtëm..." | "Zbukurimi juaj të mos jetë i jashtëm..." (standard Albanian, same as Tosk) | "Let your beauty come not from the outward adorning..." |
| pv.faq.a1.verse_ref | 1 Pjetrit 3:3-4 | 1 Pjetrit 3:3-4 | 1 Peter 3:3-4 (WEB) |
| pv.faq.a1.verse_lang | (not set) | sq | (not set) |

     - **i.** How it shows: question 1 stays the heading line. `pv.faq.a1.title` is a small bold title at the top of the answer (`<p class="answer-title">`, not a heading, so the outline and jump menu do not change). Then 2 paragraphs, a 4-item list, a bold principle line (label + text), and the verse as a blockquote with a dash and the reference.
     - **ii.** Gheg keeps the verse in standard Albanian and marks it `lang="sq"` through `pv.faq.a1.verse_lang`, as the Statement of Faith does. Optional note from the Albanian linguist, not applied: the full Bible line reads "të mos jetë ai i jashtëm".
     - **iii.** The other 4 answers stay one plain paragraph each.
   - **a0.** **a1 changed (edit 16, 2026-11-12).** Rob: "Change "Dress comfortably. If you like casual attire, a suit or a dress, then wear that." to "Dress comfortably. Casual attire, a suit, or a dress, it's up to you."" The table shows the new text in all 3 languages. Old a1: "Vishuni rehat. Qoftë veshje e përditshme, kostum apo fustan, vishni atë që ju pëlqen." / "Veshuni rehat. Qoftë veshje e përditshme, kostum apo fustan, veshni atë që ju pëlqen." / "Dress comfortably. If you like casual attire, a suit or a dress, then wear that."
   - **a.** English is Rob's wording with small fixes: "suit" and "a" in a1 (history: the old a1), and a2 written as "The service runs about 1.5 hours." The kids' answer (a3) is only "There is a play area for the children."; nothing more is said about a kids' program.
     ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): the a3 sentence above. The English a3 is now Rob's longer play-area answer; the Albanian a3 is unchanged and waits.
     ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): "the Albanian a3 is unchanged and waits". The Albanian a3 is translated and live.
   - **b.** Tosk and Gheg follow Rob's English, polite "ju". All Albanian is checked by the Albanian linguist before it ships (standing rule).
   ⚠ PARTLY SUPERSEDED 2026-11-12 by design/copy-deck.md section 21.6 (the docs writer): the earlier note 2, "Questions kept, answers are placeholders (lorem + flag)".
3. `pv.faq.answer` ("Përgjigjja do të shtohet së shpejti.") is no longer used.

### 21.7 Reused keys (unchanged)

`title.home`, `meta.home`, `skip.link`, `header.menu_btn`, `top.link`, the ribbon keys, `lang.group_label`, `lang.label`, the `hero.*` keys (primary button jumps to `#oraret`, the "About us" button to `#historia`), `trans.short` (hero line and footer), `service.heading`, `service.name`, `service.label_day`, `service.label_time`, `service.label_lang`, `service.day`, `service.time`, `service.lang` (the times card), `loc.*` (labels, address, phone, email, Facebook button; values changed in 21.11), `contact.subtitle`, `footer.col_contact`, `footer.col_follow`, `footer.col_times`, `footer.times_line`, `footer.tagline`, `footer.copyright`, `about.story.heading` (History heading), `about.vush`, `about.beliefs.item1` to `item4` (faith topic labels; `item5` to `item7` are new, 21.10), `pv.faq.heading`, `photo1.alt` (bay hero), `photo4.alt` and `photo4.caption` (shared meal).
⚠ PARTLY SUPERSEDED 2026-12-10 by tools/strings/languages.json (the docs writer): the ribbon keys are not shown (ribbon off in the built files, still shown live until the next deploy), and the History keys (`about.story.heading`, `photo4.*`, the "About us" hero button to `#historia`) are not shown (History hidden since 2026-12-10, `showHistory` is `false`). The keys stay in the files.

1. The jump menu is labelled by its visible text (`jump.label`, through `aria-labelledby`). It has no separate label key.
2. **Kept in the files but not used today:** `photo1.caption` (the hero has no caption) and the alt and caption keys of `photo2`, `photo3`, `photo5`, `photo6`. They are kept on purpose, with their reviewed text, so a photo can be swapped back in (see the photo list in `tools/build-site.js`).

### 21.8 Retired keys and sections

Retired with the 6 inner pages and the removed parts: `title.about` to `title.visit`, `meta.about` to `meta.visit`, `nav.about` to `nav.contact`, `crumb.*`, `notice.form`, `contact.form.*`, `pv.form.*`, `pv.title`, `pv.subtitle`, `pv.parking.*`, `pv.kids.*`, `pv.faq.answer`, `visit.*`, `min.*`, `msg.*`, `sermons.*`, `events.*`, `about.title`, `about.subtitle`, `about.mission.*`, `about.leaders.*`, `about.leader1` to `about.leader3.*`, `about.cta.*`, `welcome.*`, `verse.*`, `sign.tagline`, `footer.col_about`, `footer.about_text`, `nav.aria_footer`. Whether each is still present in the strings files is the engineer's cleanup; the build does not read them. (The photo2, photo3, photo5 and photo6 keys are NOT retired: they are kept on purpose, 21.7 note 2.) Sections 3, 5 to 8, 11, 17.3 to 17.8, 19.3.7 to 19.3.11 and 20 above are marked retired.
⚠ PARTLY SUPERSEDED 2027-01-01 by design/copy-deck.md section 21.14 (the docs writer): "`events.*`" in the retired list above, for `events.heading` (back, with new text) and the new `events.prayer.*` keys. The other old `events.*` keys stay retired.

**Removed in the review fix loop (2026-11-12).** The English band under the hero, the English-translation callout, the lead line in `#oraret` and the long translation paragraph are gone. These keys were deleted from the 3 live strings files (`sq.json`, `sq-x-geg.json`, `en.json`): `service.when_text`, `trans.full`, `trans.callout.heading`, `trans.callout.text`, `nav.aria_main`, and (in `en.json` and `sq-x-geg.json` only) `en.trans.banner.lead` and `en.trans.banner.rest`. The 10 held strings files still contain them; they are dropped when those files are updated from the final text. The other `en.trans.*` and `pv.trans.*` keys are retired too (18.2). Sunday 10:00 now shows in the hero, the times card and the footer. "English translation usually available" shows in the hero, the times card (Language row), the footer and FAQ q5.

**Retired in phase 2 (2026-11-12):** `about.beliefs.intro` ("Më poshtë janë pikat kryesore të besimit tonë." / "Below are the core points of our faith."). It said "our faith"; the IP ruling says the lead must name VUSH as the source instead (`faith.lead`, 21.10). It is gone from the 3 live strings files; the 10 held files still have it. The faith placeholder block (lorem + flag under the four topics) is retired too; `#besimi` now holds VUSH's real text.

**Retired in edits 15 and 18 (2026-11-12):** `pastor.photo.label` (the stand-in tile is gone; the real photo uses `pastor.photo.alt`, 21.4) and `emblem.placeholder`, `emblem.note` (the emblem stand-in is gone, 16.9). Deleted from the 3 live strings files; the 10 held files still have `emblem.*`. (`emblem.*` was listed as reused in 21.7 until edit 18.)

**Retired in edits 9 to 12 (2026-11-12):** `contact.example_note` ("Adresa, telefoni dhe emaili janë shembuj për këtë propozim." / "The address, phone and email are examples for this concept."): the contact data is real now. `loc.btn_directions` ("Merrni udhëzime" / "Get Directions"): replaced by `map.open_link` ("Hapeni në Google Maps" / "Open in Google Maps"; Rob, edit 11: "Or just change "GET DIRECTIONS" to "OPEN IN GOOGLE MAPS""). Neither key is in the 3 live strings files any more; the 10 held files may still have them. The FAQ answer placeholder blocks are retired too (21.6).

### 21.9 VUSH section (new keys, KJT-SI-004 phase 2, 2026-11-12)

Rob: "For the VUSH section, use this page and their logo and flesh out a information about VUSH, and a link to their official site: https://vush.al/". Then (edit 4): "With Vush, provide a paragraph on what happened to it before 1992. Let's do at least a paragraph or 2 on it's history." Written fresh by the Albanian linguist. Facts from vush.al, the U.S. Department of State (2000) and the Konrad Adenauer Foundation (2025); Albanian Wikipedia was a fact check only. No sentence is copied or translated from any source (IP attorney's rulings 1 and 2). VUSH's president is not named, on purpose. Copied verbatim from the 3 live strings files.

| Key | Tosk | Gheg | English |
|---|---|---|---|
| vush.text1 | VUSH flet në emër të kishave ungjillore të Shqipërisë, të bashkimeve të tyre dhe të organizatave ungjillore. | VUSH flet në emën të kishave ungjillore të Shqipnisë, të bashkimeve të tyne dhe të organizatave ungjillore. | VUSH speaks on behalf of Albania's evangelical churches, their unions and the country's evangelical organisations. |
| vush.text2 (changed) | Vëllazëria u krijua në vitin 1892 nga Gjerasim Qiriazi dhe disa atdhetarë, me qëllim që të përhapnin Ungjillin, të botonin letërsi në shqip dhe të ngrinin shkolla shqipe. Ungjillorët e asaj kohe hapën në Korçë një kishë, një shkollë vajzash dhe një shkollë të së dielës, dhe nxorën gazetën "Letra e Vëllazërisë". Në vitin 1908 ata ishin ndër organizatorët e Kongresit të Manastirit. Bashkësia ungjillore u rrit me vite dhe në vitin 1940 numëronte disa qindra anëtarë. Regjimi komunist i persekutoi ungjillorët, dhe në vitin 1967 shteti ndaloi çdo praktikë fetare e mbylli institucionet fetare. Në fund të asaj kohe, kisha ungjillore që Korça kishte pasur para luftës ishte pakësuar në rreth pesë burra besimtarë. | Vëllazëria u krijue në vitin 1892 prej Gjerasim Qiriazit dhe disa atdhetarësh, për me përhapë Ungjillin, për me botue letërsi në shqip dhe për me ngritë shkolla shqipe. Ungjillorët e asaj kohe hapën në Korçë nji kishë, nji shkollë vajzash dhe nji shkollë të së dielës, dhe nxorën gazetën "Letra e Vëllazërisë". Në vitin 1908 ata ishin ndër organizatorët e Kongresit të Manastirit. Bashkësia ungjillore u rrit me vite dhe në vitin 1940 numëronte disa qindra anëtarë. Regjimi komunist i persekutoi ungjillorët, dhe në vitin 1967 shteti ndaloi çdo praktikë fetare e mbylli institucionet fetare. Në fund të asaj kohe, kisha ungjillore që Korça kishte pasë para luftës ishte pakësue në rreth pesë burra besimtarë. | The Brotherhood was founded in 1892 by Gjerasim Qiriazi and several patriots, with the aim of spreading the Gospel, publishing literature in Albanian and setting up Albanian schools. Evangelicals of that time opened a church, a girls' school and a Sunday school in Korçë, and published the newspaper "Letra e Vëllazërisë" (The Brotherhood's Letter). In 1908 they were among the organisers of the Congress of Manastir. The evangelical community grew over the years, and in 1940 it numbered several hundred members. The communist regime persecuted evangelicals, and in 1967 the state banned all religious practice and closed religious institutions. By the end of that period, Korçë's pre-war evangelical church was down to about five believing men. |
| vush.text3 (changed) | Me rënien e komunizmit u rikthye liria fetare. Në vitin 1992 Vëllazëria e nisi sërish punën, duke vazhduar rrugën e Gjerasim Qiriazit, Grigor Cilkës, Kristo Dakos dhe ungjillorëve të tjerë të hershëm. Sot ka kisha ungjillore në çdo qytet të Shqipërisë, dhe VUSH i nxit ato të jenë më të bashkuara e mbështet ungjillizimin në vend. | Me rënien e komunizmit u rikthye liria fetare. Në vitin 1992 Vëllazëria e nisi prap punën, tue vazhdue rrugën e Gjerasim Qiriazit, Grigor Cilkës, Kristo Dakos dhe ungjillorëve të tjerë të hershëm. Sot ka kisha ungjillore në çdo qytet të Shqipnisë, dhe VUSH i nxit ato me kenë ma të bashkueme e mbështet ungjillizimin në vend. | With the fall of communism, religious freedom returned. In 1992 the Brotherhood began its work again, carrying on the path of Gjerasim Qiriazi, Grigor Cilka, Kristo Dako and other early evangelicals. Today there are evangelical churches in every city in Albania, and VUSH encourages them to be more united and supports evangelism in the country. |
| vush.text4 | VUSH njihet me ligj nga shteti shqiptar si bashkësi fetare dhe bën pjesë në Aleancën Ungjillore Evropiane e në Aleancën Ungjillore Botërore. | VUSH njihet me ligj prej shtetit shqiptar si bashkësi fetare dhe bân pjesë në Aleancën Ungjillore Evropiane e në Aleancën Ungjillore Botërore. | VUSH is recognised in law by the Albanian state as a religious community and belongs to the European Evangelical Alliance and the World Evangelical Alliance. |
| vush.link_label | Faqja zyrtare: vush.al | Faqja zyrtare: vush.al | Official website: vush.al |
| vush.source (changed) | Burimet: vush.al; Departamenti i Shtetit i SHBA-së (2000); Fondacioni Konrad Adenauer (2025) | Burimet: vush.al; Departamenti i Shtetit i SHBA-së (2000); Fondacioni Konrad Adenauer (2025) | Sources: vush.al; U.S. Department of State (2000); Konrad Adenauer Foundation (2025) |
| vush.logo_alt | Logoja e Vëllazërisë Ungjillore të Shqipërisë (VUSH) | Logoja e Vëllazërisë Ungjillore të Shqipërisë (VUSH) | Logo of the Evangelical Brotherhood of Albania (VUSH) |

1. **Order on the page:** `vush.heading` (21.3) · the official logo on a white tile, linked to https://vush.al/ (alt `vush.logo_alt`) · `vush.text1` to `text4` · text link `vush.link_label` to https://vush.al/ · small credit line `vush.source` (plain text, no links) · membership line `about.vush` with [verify].
2. **Changed in phase 2 (edit 4):** `vush.text2` and `vush.text3` are now two history paragraphs (before 1992, then 1992 to today). The earlier one-sentence versions are replaced. `vush.source` now names three sources; it was "Burimi: vush.al" / "Source: vush.al". Do not add Wikipedia to the source line (IP ruling 2).
3. **Qiriazi link (Rob, edit 5):** "Create a hyperlink using "Gjerasim Qiriazi" to go to https://sq.wikipedia.org/wiki/Gjerasim_Qiriazi". The build links the first mention only, the whole word ("Gjerasim Qiriazi" in Tosk and English, "Gjerasim Qiriazit" in Gheg). The strings stay plain text; do not add a link to them.
4. **Membership is NOT verified.** No source names Kisha Jeta Triumfale or a member church in Sarandë. Until it is confirmed, the section is information about VUSH, not a membership claim. `about.vush` keeps its [verify] mark.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): "keeps its [verify] mark". The mark is gone from the page; the line shows with no tag. The membership is still NOT verified.
5. **Wording rule:** never "approved by", "endorsed by" or "official partner", in any language. The logo alt text must not claim membership or approval.
6. **Logo:** the official file only, unchanged, once, in this section only, after the heading, at most 180×90 px. Never draw, redraw or alter it (IP rulings 1 and 2). Go-live conditions: `design/site-spec.md` section 9.

### 21.10 Statement of Faith (new keys, KJT-SI-004 phase 2, 2026-11-12)

Rob (edit 3): "For "Statement of Faith" look through the VUSH site and see if you can find it". The text is VUSH's own "Deklarata e Besimit e VUSH", all 7 articles word for word, from https://vush.al/wp-content/uploads/2020/08/Deklarata-e-Besimit-te-VUSH.pdf (linked, never re-hosted). Copied verbatim from the 3 live strings files.

| Key | Tosk | Gheg | English |
|---|---|---|---|
| faith.lead | Më poshtë është Deklarata e Besimit e Vëllazërisë Ungjillore të Shqipërisë (VUSH), fjalë për fjalë. | Ma poshtë âsht Deklarata e Besimit e Vëllazërisë Ungjillore të Shqipërisë (VUSH), fjalë për fjalë. | Below is the Statement of Faith of the Evangelical Brotherhood of Albania (VUSH). |
|   | (unchanged) | (unchanged) | ⚠ English changed 2026-12-10 (Rob, item 5): the words ", translated from Albanian" are dropped from the lead; the note at the bottom (`faith.translation_note`) says it once. |
| faith.we_believe | Ne besojmë në… | Ne besojmë në… | We believe in… |
| about.beliefs.item1 | Bibla | Bibla | The Bible |
| about.beliefs.item2 | Perëndia | Perëndia | God |
| about.beliefs.item3 | Jezu Krishti | Jezu Krishti | Jesus Christ |
| about.beliefs.item4 | Shpëtimi | Shpëtimi | Salvation |
| about.beliefs.item5 (new) | Fryma e Shenjtë | Fryma e Shenjtë | The Holy Spirit |
| about.beliefs.item6 (new) | Kisha | Kisha | The Church |
| about.beliefs.item7 (new) | Ringjallja | Ringjallja | The Resurrection |
| faith.text1 | Shkrimin e Shenjtë të Biblës siç u dha fillimisht nga Perëndia, të frymëzuar në mënyrë hyjnore, të pagabueshëm, tërësisht të besueshëm; dhe si autoritetin më të lartë në të gjitha çështjet e besimit dhe të sjelljes. | (same as Tosk) | The Holy Scripture of the Bible as originally given by God, divinely inspired, infallible, entirely trustworthy; and as the highest authority in all matters of faith and conduct. |
| faith.text2 | Një Perëndi, përjetësisht ekzistues në tre persona, Ati, Biri dhe Fryma e Shenjtë. | (same as Tosk) | One God, eternally existing in three persons, the Father, the Son and the Holy Spirit. |
| faith.text3 | Zotin tonë Jezu Krisht—Perëndia i shfaqur në mish, lindjen e tij virgjërore, jetën e tij njerëzore pa mëkat, mrekullitë e Tij hyjnore, vdekjen e Tij zëvendësuese dhe shlyese, ringjalljen e Tij trupore, ngritjen e Tij në Qiell, veprën e Tij ndërmjetësuese, dhe kthimin e Tij personal në pushtet dhe lavdi. | (same as Tosk) | Our Lord Jesus Christ—God manifested in the flesh, His virgin birth, His sinless human life, His divine miracles, His substitutionary and atoning death, His bodily resurrection, His ascension into Heaven, His mediating work, and His personal return in power and glory. |
| faith.text4 | Shpëtimin e njeriut të humbur dhe mëkatar përmes gjakut të derdhur të Zotit tonë Jezu Krisht me anë të besimit pavarësisht nga veprat, dhe ripërtëritjen me anë të Frymës së Shenjtë. | (same as Tosk) | The salvation of lost and sinful man through the shed blood of our Lord Jesus Christ, by faith apart from works, and regeneration by the Holy Spirit. |
| faith.text5 | Frymën e Shenjtë, brenda-banimi i së Cilit aftëson besimtarin të jetojë një jetë të shenjtë, që të mund të dëshmojë dhe punojë për Zotin Jezu Krisht. | (same as Tosk) | The Holy Spirit, whose indwelling enables the believer to live a holy life, so that he may witness and work for the Lord Jesus Christ. |
| faith.text6 | Unitetin e Frymës së të gjithë besimtarëve të vërtetë, Kishës, Trupit të Krishtit. | (same as Tosk) | The unity of the Spirit of all true believers, the Church, the Body of Christ. |
| faith.text7 | Ringjalljen si për të shpëtuarit ashtu edhe për të humburit; ata që janë shpëtuar në ringjalljen e jetës, ata që janë të humbur në ringjalljen e mallkimit. | (same as Tosk) | The resurrection of both the saved and the lost; those who are saved to the resurrection of life, those who are lost to the resurrection of damnation. |
| faith.translation_note | (not in this file) | (not in this file) | This is an unofficial translation. The Albanian original is the official text. |
| faith.source | Burimi: Deklarata e Besimit e VUSH, vush.al | Burimi: Deklarata e Besimit e VUSH, vush.al | Source: VUSH Statement of Faith, vush.al (translated from Albanian) |
| faith.link_label | Dokumenti origjinal (PDF, vush.al) | Dokumenti origjinal (PDF, vush.al) | Original document in Albanian (PDF, vush.al) |

1. **Order on the page:** `faith.heading` (21.3) · `faith.lead` + [verify] (the tag is gone since 2026-12-10, see 21.13) · one quote: `faith.we_believe`, then 7 numbered items, each a small topic label (`about.beliefs.itemN`, ours, not VUSH's) over `faith.textN` (VUSH's) · English only: `faith.translation_note` · `faith.source` · `faith.link_label` (link to the PDF).
2. **Word for word.** `faith.text1` to `text7` and `faith.we_believe` are VUSH's text, unchanged, including its spelling ("tij" / "Tij"). Never edit them. The only allowed change: VUSH's row of dots became one "…".
3. **Gheg quotes the standard Tosk text** (`lang="sq"` on the quote). The Gheg file must hold the exact Tosk values for `faith.we_believe` and `faith.text1` to `text7`; the check compares them. Gheg's own words are only in `faith.lead`.
4. **English is unofficial.** It is the linguist's literal translation, not WEA's wording. The note (`faith.translation_note`, English file only) says so; the IP ruling set its wording.
5. **The lead names VUSH, never "our faith".** [verify] stays until the pastor confirms the church holds this statement. Then the linguist puts this in Albanian: "Our church holds the Statement of Faith of the Evangelical Brotherhood of Albania (VUSH)." Never "approved by VUSH".
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): "[verify] stays until the pastor confirms". Rob had every [verify] tag removed, so the tag is gone. The church has still not confirmed it holds this statement (go-live items 2, 5 and 6 stand).
   ⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): "The church has still not confirmed it holds this statement". Closed per Rob. VUSH's part of items 2 and 5 is still open. The lead is unchanged.
6. **Topic labels 5 to 7 are new** (Fryma e Shenjtë, Kisha, Ringjallja). Labels 1 to 4 are the old headings (18.5.2), reused.
7. **No "social justice" wording** (Rob, edit 7: "Remove anything that remotely states "social justice""). This applies to every key in every language. VUSH's statement has none. If quoted material ever has it, drop that line; never reword it.

### 21.11 Address, contact and map (KJT-SI-004 edits 9 and 11, 2026-11-12)

Rob (edit 9): "WHere to find us: / Address: Rruga Musa Demi 1, Saranda, Albania / Phone: 0695731274 / Email: kishasarande@gmail.com / Update the map to be a real Google Map so the end-user can zoom in and out". Edit 11: "Leave the "SHOW MAP" button, since we want to warn people about tracking cookies and IP address. Still, remove the link "Open in GOogle Maps", because it is too busy. … Or just change "GET DIRECTIONS" to "OPEN IN GOOGLE MAPS"". Copied verbatim from the 3 live strings files.

| Key | Tosk | Gheg | English |
|---|---|---|---|
| loc.heading | Ku ndodhemi | Ku gjindemi | Where to Find Us |
| loc.label_address | Adresa | Adresa | Address |
| loc.address (changed) | Rruga Musa Demi 1 | Rruga Musa Demi 1 | Rruga Musa Demi 1 |
| loc.city (changed) | Sarandë, Shqipëri | Sarandë, Shqipni | Saranda, Albania |
| loc.label_phone | Telefoni | Telefoni | Phone |
| loc.phone (changed) | 069 573 1274 | 069 573 1274 | +355 69 573 1274 (changed 2026-12-10, see 21.13) |
| loc.label_email | Email | Email | Email |
| loc.email (changed) | kishasarande@gmail.com | kishasarande@gmail.com | kishasarande@gmail.com |
| loc.btn_facebook | Na ndiqni në Facebook | Na ndiqni në Facebook | Follow Us on Facebook |
| img.map (stand-in tag) | [Harta] | [Harta] | [Map] |
| map.title (new; iframe title) | Harta: Kisha Jeta Triumfale, Rruga Musa Demi 1, Sarandë | Harta: Kisha Jeta Triumfale, Rruga Musa Demi 1, Sarandë | Map: Triumphant Life Church, Rruga Musa Demi 1, Saranda (changed 2026-12-10, see 21.13) |
| map.show_btn (new) | Shfaqni hartën | Shfaqni hartën | Show map |
| map.notice (new) | Harta ofrohet nga Google. Ngarkimi i hartës i lejon Google të marrë adresën tuaj IP dhe të vendosë cookies. | Harta ofrohet prej Google. Ngarkimi i hartës i lejon Google me marrë adresën tuej IP dhe me vendosë cookies. | The map is provided by Google. Loading it lets Google receive your IP address and set cookies. |
| map.open_link (new; the red button) | Hapeni në Google Maps | Hapeni në Google Maps | Open in Google Maps |

1. **The street stays in Albanian on every page** (`lang="sq"` on English). The town line: "Sarandë" on Albanian pages; English uses Rob's "Saranda, Albania" (this supersedes 15.2.c). No postcode.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): the English map title (church name) in `map.title`; and "Sarandë" is gone from the English page's visible text.
2. **Phone:** shown as "069 573 1274" (local form, grouped for reading); the link is `tel:+355695731274` (international form, leading 0 dropped). **Email:** a `mailto:` link. Both link targets live in `tools/contact-links.js`, not in the strings.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): "shown as 069 573 1274" for the English page. English now shows "+355 69 573 1274". Tosk and Gheg still show the local form. The `tel:` link is unchanged.
3. **Map wording:** `map.notice` sits next to "Show map" and warns before anything loads (compliance ruling 1). When the privacy page exists (go-live item G-1), the note links to it.
4. **One button:** `map.open_link` replaced `loc.btn_directions` ("Merrni udhëzime" / "Get Directions", retired, 21.8). There is no second "Open in Google Maps" link in the map panel.
5. Where they show: `#adresa` (street, town, button, map), `#kontakt` and the footer (street, town, phone, email).

### 21.12 New-tab note (KJT-SI-004 edit 13, 2026-11-12)

Rob: "Make all links to external sites use a new tab."

| Key | Tosk | Gheg | English |
|---|---|---|---|
| a11y.new_tab (new; screen readers only) | (hapet në një skedë të re) | (hapet në nji skedë të re) | (opens in a new tab) |

1. Visually hidden, at the end of every link to another site; the build adds it (`extLink`). Never type it into a string.
2. It is in the page's language, also when the link text itself is marked as another language (for example the Albanian "Gjerasim Qiriazi" on the English page).

### 21.13 Round 3 changes (2026-12-10; in the files, NOT live)

Rob, 2026-12-10: "1. Remove all [verify] tags 2. When I select English, the name of the Church is "KISH JETA TRIUMFALE" and the city is "Sarande", but for Albanian, both Tosk and Geg, are in English. ... 3. Change, "Absolutely! We invite you to make coming to church the most important thing for you this week." to "Absolutely! Whether you are exploring faith for the first time or just visiting Sarandë, we would love to welcome you." 4. Change, "There is a playground for children." to "Yes, we have a play area available for children during the service, where parents can supervise their children and still hear the message." 5. Streamline the Statement of Faith ... Keep just the bottom note to keep the intro clean. 6. ... Change 069 573 1274 to +355 69 573 1274 so they can tap-to-call without dialing errors. 7. Remove the ribbon. Make those changes for my review"

Live is still the morning release (ribbon, old FAQ, [verify] tags, the Albanian name on the English page).
⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): the heading's "NOT live" and the line above. Round 3 is LIVE since 2026-12-10 10:48:52 UTC (release `releases/20261210T104852Z`). The English a3 changed again after Rob's item 4: see the a3 row in the table below and in 21.6.

| Key | Tosk | Gheg | English |
|---|---|---|---|
| brand.name (new) | (no key; the build shows "Kisha Jeta Triumfale") | (same) | Triumphant Life Church |
| brand.city (new) | (no key; shows "Sarandë") | (same) | Saranda |
| loc.sign_name (new) | (no key) | (no key) | Kisha Jeta Triumfale |
| title.home | Kisha Jeta Triumfale (unchanged) | (unchanged) | Triumphant Life Church |
| meta.home | (unchanged) | (unchanged) | Triumphant Life Church is a community of faith in Saranda, where everyone is welcome. |
| hero.eyebrow | (unchanged) | (unchanged) | Triumphant Life Church · Saranda |
| hero.subline | (unchanged) | (unchanged) | A community of faith in Saranda, where everyone is welcome. |
| footer.copyright | (unchanged) | (unchanged) | © 2026 Triumphant Life Church. All rights reserved. |
| club.text, club.place | (unchanged) | (unchanged) | "...Sponsored by Triumphant Life Church." / "Triumphant Life Church" |
| map.title | (unchanged) | (unchanged) | Map: Triumphant Life Church, Rruga Musa Demi 1, Saranda |
| pastor.bio1, pastor.bio2 | (unchanged) | (unchanged) | bio1 says "Saranda, Albania"; bio2 says "the evangelical Triumphant Life Church" |
| photo1.caption, photo1.alt | (unchanged) | (unchanged) | "Saranda" instead of "Sarandë" |
| faith.lead | (unchanged) | (unchanged) | Below is the Statement of Faith of the Evangelical Brotherhood of Albania (VUSH). |
| loc.phone | 069 573 1274 | 069 573 1274 | +355 69 573 1274 |
| pv.faq.a3 | ⚠ OLD ("waiting for Rob's OK on the English"). Now: Po! Na gëzon shumë kur familjet janë mes nesh, ndaj gjatë shërbesës kemi një kënd lojërash të posaçëm për fëmijët. Jeni të mirëpritur të qëndroni aty me të vegjlit tuaj sa herë që ju duhet. Këndi është rregulluar që edhe aty ta dëgjoni qartë predikimin, ndërsa fëmijët tuaj luajnë. | ⚠ OLD (same). Now: Po! Na gëzon shumë kur familjet janë mes nesh, ndaj gjatë shërbesës kemi nji kënd lojërash të posaçëm për fëmijët. Jeni të mirëpritun me qëndrue aty me të vegjlit tuej sa herë që ju duhet. Këndi âsht rregullue që edhe aty ta ndigjoni qartë predikimin, ndërsa fëmijët tuej luajnë. | ⚠ OLD: "Yes, we have a play area available for children during the service, where parents can supervise their children and still hear the message." Now (Rob's text): Yes! We love having families with us, so we offer a dedicated play area during the service. You are welcome to stay with your little ones there whenever you need to—it’s set up so you can still clearly hear the message while your children play. |
| pv.faq.a4 | ⚠ OLD ("waiting for Rob's OK on the English"). Now: Patjetër! Qoftë nëse po njiheni me besimin për herë të parë, qoftë nëse thjesht po e vizitoni Sarandën, do të gëzohemi shumë t'ju mirëpresim. | ⚠ OLD (same). Now: Patjetër! Qoftë nëse po njiheni me besimin për herë të parë, qoftë nëse thjesht po e vizitoni Sarandën, kemi me u gëzue shumë me ju mirëpritë. | Absolutely! Whether you are exploring faith for the first time or just visiting Saranda, we would love to welcome you. |

1. **[verify] tags: all removed (item 1).** The faith intro and the VUSH membership line show no tag on any page. Rob: "Remove all [verify] tags". ⚠ **Only the visible tag is gone. The VUSH membership is still not verified, and the church has not confirmed it holds VUSH's statement.** Go-live items 2, 5 and 6 (`design/site-spec.md` section 9, project `CLAUDE.md`) still stand. The line `about.vush` now shows plain, as a claim, until someone confirms it or removes it. The checks now FAIL if `[verify]` or a `class="mark"` element is on any page. The tagline and privacy rows in older sections that mention [verify] are history (those keys are not on the live pages).
   ⚠ PARTLY SUPERSEDED 2027-01-02 by CLAUDE.md "Pastor's approval" (the docs writer): "the church has not confirmed it holds VUSH's statement", item 6, and the pastor's half of items 2 and 5. Closed per Rob. VUSH has still not confirmed the membership.
2. **English page: church name and town (item 2).** This is the team's reading of Rob's words: on the English page the name is "Triumphant Life Church" and the town is "Saranda", everywhere it shows (header, eyebrow, subline, title, description, footer, English Club, map title, photo caption and alt text, pastor bio). The build uses `brand.name` and `brand.city` for the header and footer; a language without those keys keeps the Albanian name and town, as before (Tosk and Gheg files untouched).
3. **The Albanian name shows once on the English page,** as the first line of the address block in `#adresa` (key `loc.sign_name`, `lang="sq"`), because that is what is written on the church sign. The checks fail if it shows more than once, or if "Sarandë" shows in the page text. The Google Maps link address still has Sarandë inside it (the link only, never shown).
   ⚠ PARTLY SUPERSEDED 2027-01-01 by tools/contact-links.js (the docs writer): "The Google Maps link address still has Sarandë inside it". The link now carries the pin's coordinates.
4. **Statement of Faith intro (item 5):** English `faith.lead` no longer says "translated from Albanian". The bottom note `faith.translation_note` stays and says it once. `faith.source` is unchanged (it still ends "(translated from Albanian)").
5. **Phone (item 6):** the English page shows "+355 69 573 1274" in the contact block and footer. The `tel:+355695731274` link is unchanged. Tosk and Gheg keep "069 573 1274". The checks fail if the English page shows the local form or an Albanian page shows the international form.
6. **FAQ (items 3 and 4):** English only. Albanian a3 and a4 wait for Rob's OK on the English (Rob, 2026-12-10: "Wait until I review the entire site before we do anymore deployments and translations."). Until then the Albanian pages say the old thing.
   ⚠ PARTLY SUPERSEDED 2026-12-10 by design/copy-deck.md section 21.13 (the docs writer): "Albanian a3 and a4 wait for Rob's OK" and "the Albanian pages say the old thing". Rob, 2026-12-10: "I upped my limit so we can finish and deploy." Tosk and Gheg a3 and a4 are translated by the Albanian linguist and live since 2026-12-10 10:48 UTC. The English a3 is now Rob's own text (table above). linkcheck pins all six texts.
7. **Ribbon (item 7):** already off in the files since the earlier commit (`showConceptRibbon` is false); absent from all 3 built pages. Still on the live site until the next deploy.
8. **The 10 held languages are untouched.** Their update-from-final-text note still stands.

### 21.14 Events section (2027-01-01; LIVE)

Rob, 2026-12-15: "We want to add another recurring event, like we have for English Club, and that is "Payer Group", which will be Tuesdays at 17:00. I think we should change the current section, "English Club" into "Events", and then in that section have the English Club and Prayer Group. Additionally, I whink we can change the label, "COUNTRY" to "LOCATION"". ("Country" was his browser's translation of the old Albanian label "Vendi".)

Rob, 2027-01-01: "Yes, finish, merge and deploy Events." Live since 2027-01-01 12:35:23 UTC, release `releases/20270101T123518Z`. The Albanian words were chosen by the Albanian linguist. Copied from the 3 live strings files.
⚠ PARTLY SUPERSEDED 2027-01-01 by deploy/apache/README.md (the docs writer): "release `releases/20270101T123518Z`" is the release Events first went live in. The current release is `releases/20270101T144106Z`.
⚠ PARTLY SUPERSEDED 2027-01-02 by deploy/apache/README.md (the docs writer): the current release in the mark above. It is now `releases/20270102T112937Z`.

| Key | Tosk | Gheg | English |
|---|---|---|---|
| events.heading (new text) | Ngjarjet | Ngjarjet | Events |
| jump.club (changed) | Ngjarjet | Ngjarjet | Events |
| events.prayer.name (new) | Grupi i lutjes | Grupi i lutjes | Prayer Group |
| events.prayer.day (new) | E martë | E martë | Tuesday |
| events.prayer.time (new) | 17:00 | 17:00 | 5:00 PM |
| club.heading (unchanged text) | Klubi i anglishtes | Klubi i anglishtes | English Club |
| club.label_place (changed) | Vendndodhja | Vendndodhja | Location |
| club.place (unchanged; also in the Prayer Group tile since KJT-13) | Kisha Jeta Triumfale | Kisha Jeta Triumfale | Triumphant Life Church |

1. **Section:** `#ngjarjet` replaces `#klubi`. The old anchor is dropped, with no redirect. The jump entry keeps the key `jump.club`.
2. **Order:** heading `events.heading` (in the standard `sec-head` wrapper), then two tiles in day order: the Prayer Group, then the English Club. Both use the labels `service.label_day` and `service.label_time`.
3. **Prayer Group:** name, day, time and place. Rob, 2027-01-01, asked "Where does the Prayer Group meet?": "at the church". The place row reuses `club.label_place` and `club.place` (no new strings). No description, no street address, no link. KJT-13: in the files on branch `KJT-13-prayer-group-place`, NOT live yet; the live page still shows name, day and time only.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by deploy/apache/README.md (the docs writer): "NOT live yet" and the rest of that sentence. Live since 2027-01-02 11:29:43 UTC.
   ⚠ PARTLY SUPERSEDED 2027-01-02 by design/site-spec.md section 3 "Prayer Group address" (the docs writer): "no street address, no link". The tile now has the address link, reusing `loc.address` and `loc.city` (no new strings). In the files on branch `KJT-17-prayer-group-map-link`, not live yet.
4. **English Club:** text, day, time, place and address are unchanged. `club.heading` is now an `h3`.
5. **Held languages:** the 10 held files do not have `events.prayer.*`, `jump.club` or `club.label_place`. Their `events.heading` is the old one from the retired events page ("Upcoming events"). All of these need new text before publishing. Each also needs a matching `EVENTS` entry in `tools/checks/linkcheck.js`, which fails any published language without one. The build checks keys for published languages only. Since KJT-13 the Prayer Group tile also shows `club.place`, and the `EVENTS` entry needs `prayerPlace`.
