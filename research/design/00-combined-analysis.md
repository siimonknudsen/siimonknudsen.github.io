# Combined analysis: 8 reference sites (2026-12-01)

Sites: **Sana Labs** (north star), ElevenLabs, Seed, Volander, Chris Fairchild, Solvstrom,
Søren Schrøder, Rehtrew. Each has its own file in this folder (01-08) with every measured value.
Everything below is measured at 1440px wide unless marked "read" (my interpretation).

Your priority order is kept: **1 typography · 2 imagery + its motion · 3 spacing and layout ·
4 animations and micro-interactions.**

---

## The comparison at a glance

| | Font | Weights used | Sizes used | Display size | Body | Display tracking | Small-text tracking | Gutter | Media radius |
|---|---|---|---|---|---|---|---|---|---|
| **Sana Labs** | Sana Sans (custom, variable + opsz) | 400-500 | 14·16·18·22·32·48 + hero | 48 (hero 67-83) | 16 / 14 UI | -1 to -2% | -1% | ~32px | 12-16px panels |
| ElevenLabs | Waldenburg Light + Inter | 300 / 400 | 14-20, 32, 44 | 44 | 15-16 | -2% | **+1%** | ~16px + hairline frame | 16px |
| Seed | Seed Sans (custom) | **350**, 300, 500 | 14-24, 32-48, 64 | 40-48 | 16 | -1 to -3% | -1% | ~32px | 16-32px |
| **Volander** | Aeonik | **400 only** | **52.8 · 16** | 52.8 | 16 | 0 | +0.6% | **16px** | 4px |
| **Chris Fairchild** | Neue Montreal* | **500 only** | 10·14·26·42·55·84·408 | 42-55 (name 408) | 14 | -2 to -5% | **+1.4%** (caps +4-5%) | ~30px | 0 |
| Solvstrom | Neue Montreal | 400 | 18·20·24·34·48·68·148 | 48 | **20** | 0 | 0 | **10px** | 0 |
| Søren Schrøder | Neue Montreal | 400 + Medium | **14 · 16 · 40** | none (40) | 14-16 | 0 | 0 | 16px | 0 |
| Rehtrew | General Sans | **500** | 13·14·20·24·40·44 | 44 | 14 | 0 | -1% | 15px | 10px |
| *Our site today* | SK Sans / SK Sans Display (BDO) | 450 / 400 | 14·16·18·32·48 + hero | 48 | 16 | -1% | -1% | **80px** | 8px |

\* Logged as Neue Montreal in DESIGN_KNOWLEDGE; the Cargo file has no public name, so not confirmed from the page.

---

## 1. Typography: what they all do

1. **One family, almost always.** 7 of 8 use a single sans family; only ElevenLabs pairs a display
   face with Inter. **Four use Neue Montreal or something very close** (Solvstrom, Søren, Chris
   Fairchild, and Volander's Aeonik is in the same family of neo-grotesks).
2. **One or two weights. No bold.** Volander uses only 400, Chris Fairchild only 500, Rehtrew
   almost only 500, Sana 400-500. Nobody uses 600-700 for headings.
3. **Very few sizes.** Volander: 2. Søren: 3. Sana: 5 plus the hero. Even the most "expressive" (Chris)
   has 7. Hierarchy comes from size jumps and grey, not from many in-between sizes.
4. **Headlines are smaller than you'd expect: 44-55px** (ElevenLabs 44, Rehtrew 44, Seed 48,
   Sana 48 section titles, Volander 52.8, Chris 55). Each site allows **one** extreme moment:
   Sana's 83px hero, Solvstrom's 148px "Say hello.", Chris's 408px name.
5. **Display line height 0.9-1.1.** Body 1.3-1.5.
6. **Greys are the ink at lower opacity** (30-50%), not separate grey colours. Labels and metadata
   are grey; content is ink.
7. **Two-tone sentences:** first phrase in ink, the rest in grey (Chris Fairchild, Solvstrom,
   ElevenLabs). Hierarchy inside a single sentence, no extra size or weight needed.
8. **Tracking follows the font, not a rule.** Fonts drawn wide (Sana Sans, Seed Sans, Neue Montreal at
   display size on Chris's site) get negative tracking at large sizes. Fonts drawn tight (Aeonik,
   General Sans, Neue Montreal on Solvstrom) stay at 0. **Small text splits:** Inter-like faces go
   *positive* (+0.6 to +1.4%, Volander, ElevenLabs, Chris), Sana and Rehtrew go -1%.
9. **Tiny structural labels:** 10px uppercase with +4-5% tracking (Chris), mono eyebrows (Seed),
   brackets "( Scroll )" / "[ See work ]" (Chris, Solvstrom), arrows "→ ↓ ←" in text.

**Where they differ**
- **Optical size:** only Sana (and Inter at ElevenLabs) uses a font with an optical-size axis. Sana
  sets `opsz 24` for the hero, `18` for titles, `14` for body. This is the single biggest reason Sana's
  type looks right at every size. (Read: this is also the case for Inter / Inter Display, which we'll
  compare against BDO later.)
- **Body size:** 14px (Chris, Rehtrew, Søren) vs 16px (Sana, Volander, Seed) vs 20px (Solvstrom).

## 2. Visual imagery + motion of imagery

**Shared**
1. **The UI is black, white and grey; all colour lives in the images.** True for all eight.
2. **Work is shown in the world, not flat.** Laptops on café tables and walnut desks, phones on an
   upholstered chair, billboards in subway tiles (Volander, Chris, Solvstrom, Sana's laptop on a stack
   of books). Or graded film footage (Rehtrew, Seed).
3. **Images are big:** full content width or two-up. Volander 696px tiles; Solvstrom 1420px; Rehtrew
   1410px; Chris full-bleed 1440px.
4. **Warm, soft, shallow-depth-of-field light.** No hard flash, no stock-photo look.
5. **People appear:** portraits (Solvstrom's B&W self-portrait, Chris's B&W About photo, Sana's team
   carousel), customers (Sana's Spotify story, Seed members).

**Where they differ**
- **Stills vs video:** Rehtrew and Seed lean on autoplaying video; Volander and Solvstrom are stills.
- **Abstract vs literal:** ElevenLabs uses blurred, abstract imagery and thin line drawings; Volander
  and Søren show the literal product.
- **One colour world per project** (Søren: yellow tile, navy tile, sky-blue tile) vs one photographic
  grade for everything (Chris, Solvstrom).

**Motion of imagery**
- Chris: full-screen project scenes **cross-fade on scroll**; Work list shows an **image on hover**.
- Volander: hover runs a **3-frame flip-book** (hard cuts, 1.8s loop).
- Rehtrew: **slow 0.9s ease-out zoom** on media.
- Søren: each project tile is a **sideways carousel**.
- Sana / Seed: video and floating product fragments.

## 3. Spacing and layout

**Shared**
1. **Small outer gutters for media: 10-32px.** Volander 16, Solvstrom 10, Rehtrew 15, Søren 16,
   Chris ~30, Sana ~32. Images feel huge because they almost touch the edge. **Ours is 80px.**
2. **Grids of 6 or 12 columns with text in narrow columns** (Volander's nav starts at column 4;
   Rehtrew and Solvstrom put intros in the right half).
3. **Label-left / content-right ledgers with hairlines** for About-type content: Volander /information,
   Solvstrom /info experience, Chris /about services, Rehtrew /about, Sana /about offices, Søren's resume.
   *(Note: you've said you dislike hard borders. These are 1px very light hairlines `#ebebef`-ish used
   only inside lists. Every one of your favourites uses them; worth a conscious decision.)*
4. **Case-study template = meta + statement + images.** Volander: sticky accordion (Project · Challenge
   · Outcome · Credits) beside a column of images. Solvstrom: meta left in grey, 48px statement right.
   Chris: index · title · TYPE/INDUSTRY · VIEW SITE in one row, then a full-width image, then big metrics.
   Rehtrew: About left, Client / Category / Year right.
5. **Every page ends with a contact moment** (Solvstrom's 148px "Say hello.", Chris's "So, what's
   next?", Rehtrew's black footer CTA) and often a **"Next project"** link.

**Where they differ**
- **Space between sections:** Sana and ElevenLabs use modest padding (40px) and let big panels/images
  create the breathing room; Volander and Solvstrom have almost no "sections" at all, just a stream of
  images. Nobody uses 200px empty gaps the way we do; the *images* are the breathing room.
- **Panels vs no panels:** Sana, ElevenLabs and Seed put content in rounded panels; the portfolios
  don't (images sit straight on white).
- **Centred (Sana, Seed, Chris CTAs) vs left-aligned (Volander, Solvstrom, Rehtrew).**

## 4. Animations and micro-interactions

**Shared**
1. **Very little UI motion.** Hovers are colour/opacity changes in 0.15-0.3s.
2. **One house easing per site:** Sana `cubic-bezier(0.16, 1, 0.3, 1)` at 0.4s (expo-out); ElevenLabs
   and Rehtrew the standard `(0.4, 0, 0.2, 1)`; Seed `(0.75, 0, 0.25, 1)` at 0.6s for big moves.
3. **Scroll reveals are small:** Volander moves 12px over 0.6s; Rehtrew fades up; Solvstrom
   blurs in. Nothing flies across the screen.
4. **The interesting motion is in the content:** cross-fading scenes, hover image previews,
   flip-books, carousels, video.
5. **Reduced motion is respected** (Volander turns off reveals and the flip-book).

**Where they differ**
- **Springs:** only Sana uses a real spring (CSS `linear()` with ~26% overshoot) and only on small
  floating cards.
- **Smooth-scroll / page loaders:** Chris uses a custom scroll container and a page loader; the others
  use native scroll.
- **Glass:** Seed (big 37.5px blur panels over photos), Rehtrew (12px blur on the fixed header).
  The rest have no glass at all.

---

## What this means for our portfolio (proposals, nothing changed yet)

Ranked by your priorities. Sana Labs is the north star; the portfolios show how to apply it to a
personal site.

### Typography
1. **Keep the Sana scale we already have (14 · 16 · 18 · 32 · 48 + one hero).** It's confirmed:
   Sana uses exactly this, plus one 22px size on product pages.
2. **Cut to one or two weights.** Every reference does. Today we use 450 body + 400 display; that's
   fine. Don't add more.
3. **Optical sizing is the real gap.** Sana's secret is `opsz` 14 / 18 / 24 per role. BDO has no
   optical-size axis; Inter does (14-32). This is the key question for the later Inter vs BDO test.
4. **Tracking curve, set per size and per font:** about -2% at 48px and up, -1% at 32px, 0 to -1% at
   16-18px, and test **0 vs +0.5%** at 14px (Inter-style fonts read better with a little air at small sizes).
5. **Adopt two-tone sentences** (ink + grey) for statements, and **greys as ink opacity** (we already do 0.8 / 0.6 / 0.4).
6. **Allow one extreme type moment per page** (we have the fading footer name already; Solvstrom's
   148px "Say hello." is the same idea).

### Imagery + motion of imagery
1. **Biggest gap vs all eight: our project images.** They all show work staged in real-world,
   warm-lit scenes (devices on tables, chairs, walls) or graded video. This matters more than any CSS.
2. **Make images bigger: full content width or two-up,** with a smaller gutter for media (16-32px)
   while text keeps a wider inset.
3. **One image motion idea, not five:** pick one of hover image preview in a project list (Chris),
   flip-book hover (Volander) or slow zoom (Rehtrew).

### Spacing and layout
1. **Rethink the 80px gutter for media** (references: 10-32px).
2. **Rethink the 200px section gaps:** the references get their air from big images, not empty space.
   Test 120-160px with bigger media before deciding.
3. **Case-study template:** Volander's sticky accordion (Project · Challenge · Outcome · Credits) next
   to a column of large images is the cleanest match for "images first, words on demand". Add Chris's
   big metric row for outcomes.
4. **About:** a label-left / content-right ledger (Solvstrom, Rehtrew, Volander) for experience,
   services and clients.

### Animations and micro-interactions
1. **One house easing:** Sana's `cubic-bezier(0.16, 1, 0.3, 1)` at 0.4s for hovers and state changes.
2. **Reveals: 12px travel, 0.6s, opacity + transform** (Volander). Optionally a soft blur-in for
   headlines (Solvstrom).
3. **Keep glass for floating chrome only** (header, menus), as Seed and Rehtrew do. Matches our rule.

### Fonts (for the later Inter vs BDO decision)
- 4 of 8 favourites use Neue Montreal or a close neo-grotesk. The two product sites you rank highest
  (Sana, ElevenLabs) use a font with optical sizes (Sana Sans, Inter).
- Test plan when we get there: set the same 5 type roles in **BDO** and in **Inter (opsz 14) + Inter
  Display (opsz 32)**, with the tracking curve above, on 1x and 2x screens, and compare side by side.
