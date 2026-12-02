# Seed: design analysis (the glass + light reference)

Pages studied: seed.com (home, 7,691px tall) and seed.com/approach ("Our Science", 12,903px tall).
Measured live at 1440×900 on 2026-12-01.

**In one line:** a health brand that feels like a science journal printed on soft paper: a custom
light grotesk at weight 300-350, deep forest green instead of black, frosted glass floating over
macro photography.

---

## 1. Typography

**One custom family, *Seed Sans*,** loaded at weights **300, 350, 400, 500**, plus *Seed Sans Mono*
for small labels. The working weight is **350**, between Light and Regular. Read: that in-between
weight is a big part of why Seed feels soft and premium. Our own SK Sans sits at 450 for body; Seed
goes *lighter*.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Home hero h1 | 48px | 350 | 1.10 | -2.5% |
| Section titles | 40-48px | 350 | 1.10 | -1 to -2% |
| Science page statement | 32px | 300 | 1.25 | 0 |
| Science "chapter" word ("Strains") | 64px | 300 | n/a | -3.1% |
| Card / product titles | 24px | 350 | 1.17-1.20 | -1.5% |
| Benefit titles | 18px | 500 | 1.40 | -1% |
| Body | 16px | 350 | 1.30-1.40 | -1% |
| Buttons | 16px | 350 | normal | -0.3% |
| Small labels | 14px | 500 | 1.40 | -1% |
| Mono eyebrow ("SCIENCE /") | 16px | 400 mono | 1.50 | +1.5%, uppercase |

- **Headlines are not huge: 40-48px on the home page.** The *Science* page goes to 64px for its
  numbered chapter words, still light (300).
- **Tracking is negative on almost everything,** stronger at display sizes (-2 to -3%).
- **Ink is forest green `rgb(28,58,19)`** on a cream background (`rgb(252,252,247)` used as the
  "white" for text on dark). No pure black, no pure white.
- **Inline icons and symbols inside headlines:** the footer line "Pioneering ⟳ microbiome science [R+D]
  for human and planetary health 🌐 since 2016" mixes little drawn icons and a boxed "[R+D]" tag into
  the sentence. Also "Seed【 】" brackets and ® / ° superscripts. Read: typographic play at small
  scale, always in the same ink.
- **Mono for structure:** "SCIENCE / Microbiome 101" breadcrumbs, numbered chapters "01 Strains" on the
  science page (Seed *does* use numbers, but as real chapter structure on a long scientific page, not as
  decoration).

## 2. Visual imagery + motion of imagery

- **Macro nature and science photography** as the backdrop: plants, soil, a microscope view of
  bacteria (pale blue), the product on a dark table with a glass of water. Everything **warm-graded,
  shallow depth of field, very calm.**
- **5 videos on the home page.** Product shots and member stories are moving images.
- **Frosted glass over photography:** a large panel (1376px wide, radius 32px) with
  `backdrop-filter: blur(37.5px)` and a green-grey tint `rgba(87,94,85,0.35)` floats over a leafy
  photo, holding the headline, a capsule render and small annotation labels with thin leader lines.
  This is the "seed.com glass" you liked: **big blur (37.5px), low-opacity tinted fill, large radius.**
- **Annotation callouts:** thin lines from the capsule out to small all-caps labels ("PROBIOTIC OUTER
  CAPSULE"), a scientific diagram language.
- **Product on plain cream** in a 4-up shop row: jars photographed straight-on, no shadows, no props.
- **Stories row** mixes shapes: a circle-cropped photo, tall portrait crops, a selfie video and a
  quote card, side by side. Playful but all in the same warm grade.
- **Footer sits on a full-bleed macro photo** (green leaves) under a solid green block.

## 3. Spacing and layout

- **Max width 1440px** (9 uses), with inner text columns at 350-450px and 608-750px.
- **Floating chrome:** the nav is a **glass pill top-left** (logo + 3 links) and a separate glass
  "Sign in" pill top-right, not a full-width bar.
- **Hero is a full-bleed photo card with rounded bottom corners only** (`0 0 32px 32px`).
- **Section rhythm is relaxed** (about 120-160px between sections), with centred titles over centred
  product rows, or a split 50/50 image-text layout.
- **Science page is editorial:** a big 32px statement paragraph across ~60% of the page, then
  numbered chapters separated by **a full-width hairline with "01" left and "Strains" mid-page**,
  then two-column text blocks under wide photography. Long, slow, magazine-like.
- **Radii:** pills 1000px everywhere (26 uses), cards 16px, big glass panels 32px.
- **Buttons:** pill, 48-52px tall, 16px weight 350, cream on green or green on cream.

## 4. Animations and micro-interactions

| Count | Transition |
|---|---|
| 9 | `width 0.6s cubic-bezier(0.75, 0, 0.25, 1)` (strong ease-in-out, for expanding things) |
| 8 | `all 0.2s ease` |
| 7 | `transform 0.6s cubic-bezier(0.75, 0, 0.25, 1)` |
| 6 | `opacity, background-color 0.2s ease-in-out` |
| 2 | `background-color, color, backdrop-filter 0.3s ease-in-out` (glass nav tint change on scroll) |

- **Slow, symmetrical easing (0.6s, 0.75/0/0.25/1)** for anything that grows or slides; quick 0.2s for hovers.
- **The glass nav changes tint as you scroll** (backdrop-filter and background transition together).
- Motion is mostly *in the media* (videos), the UI itself barely moves.

## What makes it feel the way it does (read)

1. Weight 350 and negative tracking → soft, confident, never heavy.
2. Coloured ink (green) on cream instead of black on white → warm and natural.
3. Glass only where it floats over photography, with a big blur → the "light" feeling.
4. Science-diagram details (callout lines, mono labels, numbered chapters) → credible, not salesy.
