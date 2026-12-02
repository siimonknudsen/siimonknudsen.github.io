# Søren Schrøder: design analysis

The whole site is one page (no sub-pages, no case studies). Built in Framer.
Measured live at 1440×900 on 2026-12-01.

**In one line:** a product designer's portfolio as a calm two-pane app: a sticky profile on the left,
a long stream of big product shots on the right, all in Neue Montreal at small sizes.

> Note on relevance: this is the closest to *your* situation of the eight (a UX/UI lead showing app and
> design-system work, Danish clients). It shows how product-design work can look premium without
> case-study pages.

---

## 1. Typography

**PP Neue Montreal, two cuts: Regular and Medium.** Tracking 0 everywhere.

| Role | Cut | Size | Line height | Colour |
|---|---|---|---|---|
| Client marquee (Maersk, Novo Nordisk, DR…) | Medium | 40px | 1.00 | ink |
| "Hi, I'm Søren" | Medium | 16px | 1.20 | ink |
| Intro paragraph | Regular | 16px | 1.30 | ink |
| Resume rows, buttons, project titles | Medium | 14px | 1.20 | ink (or white on dark images) |
| Project tags, years, secondary | Regular / Medium | 14px | 1.20 | **ink at 40%** (white at 40% on dark images) |
| "Resume" label | Regular | 14px | 1.20 | grey `#808080` |

- **Only three sizes on the whole site: 14, 16 and 40px.** No big headline at all. The work is the hero.
- **Medium for names and labels, Regular for sentences.** Weight carries the hierarchy at small sizes,
  since size barely changes.
- **Greys by opacity (40%),** the same rule as Solvstrom and Chris Fairchild.
- **Arrows in data:** "2022 →" for a current role.

## 2. Visual imagery + motion of imagery

- **Each project is a large tile (928×701, ratio about 4:3)** showing the product in a bright, single
  colour world: a yellow phone with a health card (Sundhedskort), a sky-blue scene with three phones
  (Driver app), a deep navy tile with a tilted banking app (Nightpay), a light-grey tile of design-system
  components (Dansk Industri). Read: **one flat background colour per project, matched to the brand,
  with soft-shadowed 3D phones.** Polished and consistent.
- **Each tile is a horizontal carousel** (up to ~20 slides side by side, 928px each); the caption sits
  inside the tile: project name bottom-left (14px Medium), tags under it at 40%, year bottom-right.
- **Some tiles are videos.**
- **No rounded corners** on tiles or images.
- **A round avatar photo** (48×48) top-left is the only personal image.

## 3. Spacing and layout

- **Two panes:** a **sticky left column (480px wide, `top: 0`)** and a scrolling right column (928px).
  Left: avatar (40px from the top and left), "Hi, I'm Søren", a 16px intro, "All work done through
  Signifly", a pill "Get in touch" button + LinkedIn / X icons, then a **resume ledger**:
  `2022 → | Head of Design, Signifly` with hairlines.
- **Right:** project tiles stacked with about 10px gaps, top at 16px. No section titles.
- **Ends with a 40px client-name marquee** running across the full width.
- **One page, about 9,300px.** You never leave it.

## 4. Animations and micro-interactions

- **No CSS transitions measured.** Motion comes from the carousels inside each tile, the marquee, and
  videos.
- **Page load fades in** (the page is white for about a second).
- The left column never moves, so the profile and contact button are always one click away.

## What makes it feel the way it does (read)

1. Small type, two weights, one family → quiet, product-like, "this person designs interfaces".
2. Colour-blocked project tiles → bold visual rhythm from the work itself.
3. Sticky profile + stream of work → no navigation needed; scanning is effortless.
4. The client marquee at the end → credibility without a logo wall.
