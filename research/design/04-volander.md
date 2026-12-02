# Volander Studio: design analysis (favourite portfolio #1)

All pages studied: home, /snapshots, /information, and all 6 case studies (/project/peaq, flatpay,
januar, aeonian, dimo, ventech). Measured live at 1440×900 on 2026-12-01.

**In one line:** the most reduced site of the eight. One font, one weight, two sizes, a 6-column
grid with 16px gaps, and the work does all the talking.

> Note: the site has been rebuilt since we logged it in DESIGN_KNOWLEDGE §6.1. The colour-block bento,
> 3D brand collage and type specimens we noted now live *inside the case-study images*, not as page
> layouts. The page itself is now pure grid + images.

---

## 1. Typography

**One font: *Aeonik* (CoType Foundry), weight 400 only.** `antialiased`.

The entire site uses exactly **two text styles** (measured on every page):

| Role | Size | Line height | Tracking | Colour |
|---|---|---|---|---|
| Display (page title, project statement) | **52.8px** (`--text-display: 3.3rem`; 24px on phones) | **1.00** | 0 | ink `#0e0d07` |
| Everything else (nav, captions, body, accordion, footer) | **16px** | **1.40** | **+0.6%** | ink, or muted `#75757f` |

- **Hierarchy comes only from size and colour (ink vs muted grey).** No bold, no small caps, no
  uppercase, no second size for body.
- **Display line height is exactly 1.0, tracking 0.** Aeonik is drawn tight enough not to need negative
  tracking. Two-line statements ("Selected case studies and self-initiated projects.") are the hero.
- **Body has slight positive tracking (+0.6%)** at 16px.
- **Ink is warm near-black `#0e0d07`;** secondary is a cool grey `#75757f`; hairlines `#ebebef`.
- **Case-study headlines are full sentences** that say what the client *does*: "Peaq is building the
  infrastructure for a world run by machines." / "Flatpay. Simple, transparent payments. No hidden fees."

## 2. Visual imagery + motion of imagery

- **Images are the whole site.** Home = 6 project cards in 2 columns, each 696px wide, alternating
  square (696×696) and landscape (696×497) so the two columns stagger.
- **Every image is a staged mock-up in a real environment:** a laptop on a café table, a billboard in
  a subway tile wall, posters on a stand. Product and brand work shown *in the world*, photographed.
- **Radius 4px on all media** (`--radius-media: .25rem`). Barely rounded.
- **Hover = a 3-frame slideshow.** Each card holds 3 stacked images; on hover they cycle with
  `step-end` (hard cuts, no fade) over 1.8s, looping. Off for touch and for reduced motion.
  Read: a flip-book, not a cross-fade, so it feels like flicking through work.
- **Case studies:** 10-17 images per project, mostly full content width (1071px) with some pairs
  (527px + 527px), 16-28px gaps. No text between images.
- **/snapshots:** a 4-column masonry of 340px tiles at natural heights, 16px gaps: posters, renders,
  apparel sketches, UI. A visual scrapbook.
- **No video on any page.**

## 3. Spacing and layout

- **Gutter = 16px** (`--gutter: 1rem`) for page edges *and* grid gaps. The grid nearly touches the
  browser edge. Very different from our 64-80px gutters.
- **6-column grid** (`.grid-site`, 221px columns at 1440, 2 columns on phones) for header, footer and
  content.
- **Header:** "Volander Studio" far left, nav (Projects · Snapshots · Information) starting at column 4,
  a small dark-mode circle far right. Plain text, no bar, no background.
- **Page title starts ~200px from the top,** project grid at 320px.
- **Case-study layout:** title across the top; below it a **sticky left column** (`top: 16px`, columns 1-2)
  holding an **accordion of `<summary>` rows: Project · Challenge · Outcome · Credits**, separated by
  hairlines `#ebebef`; images run in columns 3-6. Every case study uses this same template.
  The text is *hidden by default*: you open only what you want to read.
- **/information:** a ledger. Label in column 1 (Bio, Capabilities, Recognition, Availability), content
  in columns 3-6, hairline between rows. Then an "Index" of all 20+ projects by year: year · name ·
  one-line description (muted).
- **Footer:** email left, LinkedIn · Instagram at column 4. Same 16px.

## 4. Animations and micro-interactions

| What | How |
|---|---|
| Scroll reveal | `[data-reveal]`: opacity 0 → 1 and `translateY(0.75rem)` → 0, **0.6s ease**. 12px of travel only. |
| Hover colours | `0.2s cubic-bezier(0.4, 0, 0.2, 1)` |
| Card hover | 3-frame image cycle, 1.8s `step-end` loop |
| Accordion | native `<details>`, opens instantly |
| Reduced motion | reveal and cycle both switched off |

- **Almost no motion.** The one "trick" is the flip-book hover, and it's honest (it shows more work).

## What makes it feel the way it does (read)

1. Two text styles in one weight → total calm; the work becomes the typography's subject.
2. 16px gutters and big images → the images feel enormous and confident.
3. Work shown in real-world mock-ups → professional, tangible, "this shipped".
4. Hidden-by-default case-study text → respects the viewer; images first, words on demand.
