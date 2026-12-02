# Sana Labs: design analysis (north star)

Sites studied: sanalabs.com (home) and sanalabs.com/about, measured live at 1440×900 on 2026-12-01.
"Measured" = read from the page's computed styles. "Read" = my interpretation.

**In one line:** a white, quiet, product-company site where one variable typeface does everything,
from an 83px headline down to 14px nav, and big warm photography carries the emotion.

---

## 1. Typography

**The font.** One custom variable font, *Sana Sans* (`SanaSans-Variable.woff2`, weight axis 400-700,
plus an **optical-size axis `opsz`**). Supporting fonts: *SanaSerif* (regular + italic, used sparingly)
and *JetBrains Mono*. Rendering: `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`,
`font-feature-settings: "kern"`.

**Optical size is set per role (measured).** This is the single most important detail for us:

| Role | Size | Weight (axis) | opsz | Line height | Tracking |
|---|---|---|---|---|---|
| Hero h1 (home) | 83.2px (fluid; 66.9px on /about) | 500 | 24 | 0.95 | -1% |
| Section title | 48px | 500 | n/a | 1.00 | -2% |
| Quote / statement | 32px | 500 | 18 | 1.10 | -1% |
| Large body / product name | 18px | 450 | 18 | 1.40 (1.24 for one-liners) | -0.9 to -1% |
| Body | 16px | 400-450 | 14 | 1.40 | -1% |
| UI / nav / links / footer | 14px | 450 (labels 500) | 14 | 1.40 | -1 to -1.1% |
| Button | 14-16px | 450 | 14 | 1.0-1.4 | -1% |

- **Only five sizes carry the whole site:** 14 · 16 · 18 · 32 · 48, plus one fluid hero. (We already copied this scale.)
- **Weights stay in a tight band, 400-500.** No bold anywhere. Hierarchy comes from size, not weight.
- **Tracking is negative everywhere,** even at 14px (-1%). Display goes to -2% at 48px, but the 83px hero
  uses only -1% because the `opsz 24` cut is already drawn tighter. Read: the font's optical size does
  part of the tightening, so the CSS doesn't over-squeeze.
- **Display line height is below 1** (0.95 at 83px, 1.00 at 48px). Body sits at 1.40.
- **Text colour is near-black `rgb(9,9,9)`**, not pure black. Secondary text in the nav/footer is the
  same ink, smaller, not greyed out.
- **Centred hero, left-aligned everything else.** The headline sits on one line at 1376px wide.

## 2. Visual imagery + motion of imagery

- **Imagery is the colour.** The UI is black/white/grey; colour arrives only through photos and product
  shots (yellow product screen, red sweater, green summit graphic, warm skin tones).
- **Big, edge-to-edge photography:** hero images 1440×1215 and 1376×953 (full or near-full width).
  A product laptop sits on a stack of real books: product UI shown inside a *physical, photographed scene*,
  not a flat mock-up.
- **Portrait storytelling:** a customer quote set in white 32px type directly on a warm, cinematic
  close-up portrait (Spotify story). Text left, face right, no card behind the text.
- **Floating UI fragments:** small product cards and avatars float around the product shot (and a sticky
  "See what's new" widget) like stickers. Read: playful, but small and few.
- **Event block as a scattered collage:** "Sana AI Summit" uses loose photos of different sizes scattered
  across a white panel, with big type on the left. Editorial, magazine-like.
- **/about: hand-drawn line characters** (a cloud character running, a blob) in thin black line.
  Same idea as ElevenLabs' line icons: drawings in ink, never colourful illustration.
- **/about: a photo carousel** of black-and-white and colour team photos with a pill-shaped progress bar
  and a pause button.
- **Logo strip** of customers in a single row that fades out at the edges.

## 3. Spacing and layout

- **Max content width 1496px** (8 elements), page gutter about 32px at 1440. Narrow text columns at
  480px, 685px and 912px.
- **Tight top:** the hero h1 starts 116px from the top (56px header + 60px). Read: Sana does *not* use
  giant top padding; the headline is the first thing you see.
- **Sections sit in big rounded panels** (radius 12-16px) on a white page, some panels light grey
  (`#f0f0ee`-ish) and some photographic. Panels are inset from the edge by the gutter.
- **Section padding is modest (32-40px inside panels);** the breathing room comes from the panels
  themselves and from huge images, not from empty space between sections.
- **/about uses a 12-column feel:** big statement left (32px), details right in a two-column list
  (city / address), separated by **thin full-width hairlines.**
- **Footer:** logo top-left, three link columns pushed right, newsletter and copyright along the bottom,
  all 14px.

## 4. Animations and micro-interactions

Measured transitions on the page:

| Count | Transition |
|---|---|
| 58 | `all 0.4s cubic-bezier(0.16, 1, 0.3, 1)` (expo-out: fast start, long soft landing) |
| 10 | `all 0.6s cubic-bezier(0.16, 1, 0.3, 1)` |
| 7 | `opacity 1s ease` (reveals) |
| 6 | `transform 1s linear(...)` (a real **spring** with a ~26% overshoot, written as a CSS `linear()` curve) |
| 5 | `all 0.6s cubic-bezier(0.83, 0, 0.17, 1)` (strong ease-in-out, for things that move across the screen) |
| 3 | `transform 0.2s cubic-bezier(0.83, 0, 0.17, 1)` (quick press feedback) |

- **One house easing:** expo-out `cubic-bezier(0.16, 1, 0.3, 1)` at 0.4s for almost every hover and state.
- **Springs only on transforms** (floating cards), via CSS `linear()`, no JS library.
- **A 4s linear gradient animation** on a link (a shimmer on "See what's new").
- **Buttons:** pill (radius 32px), 38px tall, 14-16px text, black / white / one product colour
  (Sana blue `#0055ff`, Workday orange `#ff6400`).

## What makes it feel the way it does (read)

1. One typeface, optical sizes, tiny weight range → calm and expensive.
2. All colour lives in the photos → the type and UI never compete with the imagery.
3. Real-world, warm photography of people and objects → human, not "AI-tech".
4. Few, soft, fast animations with one easing → feels responsive, never showy.

---

## Page: /products/sana-learn (product page, 11,465px tall)

- **Type adds one size, 22px** (opsz 18, weight 500, lh 1.20, -1%) for a mission paragraph, and a
  **secondary body grey `rgb(70,70,70)`**. Otherwise the same 14 · 16 · 18 · 32 · 48 + hero scale.
- **Hero headline (66.9px) animates in word by word;** the page is empty for a moment before the words arrive.
- **13 sections, almost all with 40px top/bottom padding** (two "big" ones at 70px). The rhythm comes
  from the *content* inside each section (huge images, panels), not from big gaps.
- **Product UI shown at a slight 3D tilt** inside a light-grey rounded panel ("Meet Sana Learn"),
  so a flat screenshot looks like an object.
- **Card carousel captions use a bold lead-in + grey sentence** on one line:
  "**1:1 learning experience.** A personal tutor at every learner's fingertips." A pattern worth copying
  for project captions.
- **Carousel controls are tiny:** a pill progress bar + a pause button, centred under the row.
- **Centred section titles (48px) with a two-line centred intro below in 16px,** then the panel.
- **"Security you can stand by":** small line icons in a row with 14px labels inside a grey panel.
