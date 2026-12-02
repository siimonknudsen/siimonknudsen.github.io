# SK Sans: typography review and comparison

Date: 2026-11-30. For Simon, to steer the next decisions on his own font.

Three inputs:
- **Measurements I took** of five fonts with the same method (Font Lab `metrics`, per 1000 units): SK Sans (current Sana-tuned build), Sana Sans (measured on sanalabs.com), PP Neue Montreal, SF Pro (Text and Display) and Inter.
- **A 1x pixel test:** each font drawn at 14px and 16px the way a Mac draws text (grey smoothing, no hinting), blown up so you can see the pixels: [`pixels-1x-450.png`](pixels-1x-450.png). Sana Sans is missing from the picture because we don't have its file, only its measurements.
- **Desk research** on textbook type design, screen rendering and why Inter looks sharp: [`research-type-design-and-screen-rendering.md`](research-type-design-and-screen-rendering.md) (with all sources).

Words used below:
- **x-height:** the height of lowercase letters like x.
- **Overshoot:** how far round letters (o, c, s) go past the flat lines, so they don't look smaller.
- **Sidebearing:** the empty space a letter carries on its left and right.
- **Optical size (opsz):** a font that changes its drawing for small or large text.

---

## TL;DR

1. **SK Sans now has the proportions of a display font, and the site uses it for small text.** Its spacing, word space and widths sit right next to Sana Sans and SF Pro Display. Inter and SF Pro Text, the two that look so clean small, have about 20-35% more space around each letter. That is the main reason small SK Sans text looks "squeezed" on a 1x screen.
2. **Sana Sans solves this with an optical-size axis:** a looser "text" drawing for small sizes and a tighter "display" drawing for big sizes. SF Pro and Inter do the same. SK Sans has one drawing for every size, so it can only be right for one end.
3. **Inter's clarity is mostly in the drawing, not a trick:** tall x-height (75% of cap height), generous spacing, small overshoot (7 units vs our 17), horizontals thinner than verticals, and a separate text design. On a Mac, hinting does nothing (macOS ignores it), so the outline has to do all the work.
4. **Our CSS makes small text tighter and lighter still:** `letter-spacing: -1%` at every size, and `-webkit-font-smoothing: antialiased` on the whole site (it thins text on Macs). Both are cheap to test.
5. **The font file has messy line settings:** a 286-unit line gap and uneven top/bottom space (882 / 172). Every reference font uses gap 0 and more even values. Easy to fix in the Font Lab.
6. **Recommended direction:** keep the Sana-like drawing for headings, and add a "Text" optical size (looser spacing, wider word space, smaller overshoot, a touch taller x-height) for 12-18px, the way Sana, SF and Inter work. You choose the targets below.

---

## 1. The five fonts side by side (weight 450, per 1000 units)

| Measure | SK Sans | Sana Sans | Neue Montreal Text Book | SF Pro Text | SF Pro Display | Inter |
|---|---|---|---|---|---|---|
| Cap height | 710 | 710 | 715 | 705 | 705 | 728 |
| x-height | 516 | 517 | 510 | 528 | 510 | 546 |
| x-height / cap height | 0.73 | 0.73 | 0.71 | 0.75 | 0.72 | 0.75 |
| Ascender (d) | 710 | 710 | 715 | 737 | 705 | 728 |
| Descender (p) | 173 | 173 | 177 | 176 | 171 | 204 |
| Overshoot (o) | **17** | 17 | 13 | 10 | 10 | **7** |
| Lowercase text width | 496 | 499 | 511 | 521 | 464 | 520 |
| Capital width (average) | 656 | 655 | 685 | 681 | 636 | 685 |
| Figure width (average) | 548 | 546 | 543 | 614 | 584 | 598 |
| Word space | **228** | 230 | 263 | 277 | 204 | **274** |
| Space beside n | **64** | 66 | 86 | 78 | 54 | **75** |
| Space beside o | **36** | 36 | 58 | 51 | 30 | **49** |
| Stem l | 104 | 104 | 65 | 95 | 94 | 98 |
| Crossbar H / stem H | 85% | 81% | 88% | 88% | 88% | 87% |
| Counter n (inside) | 240 | 231 | 279 | 251 | 241 | 251 |
| Line gap in the file | **286** | ? | 0 | 0 | 0 | 0 |

Notes:
- Neue Montreal at 450 is its separate "Text Book" cut, which is much lighter (stem 65). Its Regular (400) has stem 80.
- Sana Sans was measured at its small-text optical size (opsz 14) on sanalabs.com. Sana's other site (sana.ai) pins opsz a bit differently per size (16px → 16.2; see the research file).

---

## 2. Where they agree, and where they differ most

**They agree on (all within a few %):**
- Cap height 705-728, x-height about 0.71-0.75 of cap height.
- Short, equal ascenders (about cap height) and descenders of about 170-205.
- Stems of about 95-105 at 450 (except the light NM Text Book).
- No bold-looking contrast: horizontals are 81-88% of verticals.

So the "skeleton" of all five is the same family of neo-grotesk.

**They differ most on (this is the real choice):**

| Group | Fonts | Spacing (space beside o) | Word space | Overshoot | Feel |
|---|---|---|---|---|---|
| **Tight / display** | SK Sans, Sana Sans (opsz 14), SF Pro Display | 30-36 | 204-230 | 10-17 | dense, editorial, best at 24px+ |
| **Open / text** | Inter, SF Pro Text, Neue Montreal Text | 49-58 | 263-277 | 7-13 | airy, clear at 12-16px |

Smaller differences:
- **Figures:** SK Sans and Sana have narrow figures (548); Inter and SF Pro are about 10% wider (598-614), which reads clearer in tables and dates.
- **Overshoot:** SK Sans and Sana have the biggest overshoot (17). At 16px that is a quarter of a pixel, which blurs the tops and bottoms of round letters into grey. Inter keeps it at 7.
- **Contrast:** Sana and SK Sans have slightly heavier horizontals relative to stems (81-85%) than SF, Inter and NM (87-88%). This barely matters.

---

## 3. Why small text looks "squeezed" or "smudged" on a normal screen

Look at [`pixels-1x-450.png`](pixels-1x-450.png): SK Sans letters at 14px almost touch ("Product designer"), while Inter and SF Pro Text have clear white between every letter.

What a 1x screen does: at 14-16px a stem is about 1.3-1.7 pixels wide. A Mac never snaps it to whole pixels (it ignores hinting), so most stems straddle two pixels and turn grey. What keeps text clear anyway:
- **Space between letters:** grey edges of neighbours don't merge. This is SK Sans's biggest weakness at small sizes.
- **A tall x-height:** more pixels per lowercase letter. SK Sans 0.73 is fine, Inter 0.75 is better.
- **Small overshoot:** round letters stay on the same pixel row as flat letters.
- **Even strokes and open shapes** (c, e, s, a with open ends): fine in SK Sans.

Things on our side that make it worse right now:
- `letter-spacing: -1%` on body text tightens an already tight font. Sana tightens its *display* sizes, but its small text uses the looser opsz 14 drawing.
- `-webkit-font-smoothing: antialiased` (in `src/index.css`) makes all text thinner on Macs. Hypothesis: this is part of why 400 looked too thin and you preferred 450.

---

## 4. Why Inter looks so clean (from the research)

1. **Built for screens from day one:** it started as a font fitted to an 11px pixel grid. Rasmus later loosened that, but kept the habits: tall x-height, open shapes, even strokes.
2. **Tall x-height** (0.75 of cap height) and **generous spacing** in the text design.
3. **Small overshoot** (16-32 of 2048 units, about 7-15 per 1000).
4. **Horizontals about 14% thinner than verticals,** so crossbars don't clog the letter.
5. **Ink traps** (small notches where strokes meet) in the small-size design only, so joins don't blob into dark spots.
6. **Two designs in one file:** optical size 14-32, text vs display.
7. **Size-based tracking** published as a formula: looser at 10-12px, about -1.1% at 16px, -2.2% at 32px and up. Apple publishes the same idea for SF Pro as a table.
8. **Clean line metrics:** typo metrics flag on, line gap 0.
9. **Hinting matters only on Windows.** It doesn't explain the Mac look. (Observed: the Fontsource Inter file in the Font Lab does contain hinting tables, but Macs ignore them.)

What we can copy:
- **Into SK Sans (Font Lab):** points 2, 3, 4, 6 and 8. Ink traps would need hand drawing.
- **Into the site's CSS:** point 7 (tracking per size), and testing the smoothing setting.

---

## 5. Review of SK Sans today

**Good:**
- Proportions match Sana Sans within 1% at all weights; heights, widths and stems are consistent across 300-900.
- Terminals are now level (no slanted cuts) across 55 glyphs, rings centred, slashes clear.
- Square dots, tabular figures, case-sensitive forms and fractions exist (inherited from BDO Grotesk).

**Problems, in order of impact on how the site looks:**

| # | Problem | Effect | Fix | Where | Effort |
|---|---|---|---|---|---|
| 1 | One drawing for all sizes, tuned tight | small text looks squeezed | add a Text optical size (looser spacing, wider word space, smaller overshoot) | Font Lab | medium |
| 2 | -1% tracking at body sizes | tighter still | size-based tracking: about 0 to +1% at 12-16px, -1% at 18-24, -2% at 32+ | CSS tokens | small |
| 3 | `-webkit-font-smoothing: antialiased` | text renders thinner on Macs | test with and without on a 1x screen | CSS | small |
| 4 | Line gap 286, top/bottom 882 / 172 | odd spacing when `line-height: normal`, uneven vertical centring in buttons | gap 0, about 960 / 240 like NM and Inter | Font Lab | small |
| 5 | Overshoot 17 | round letters blur at 14-16px | 10-12 in the text size (keep 17 for display if you like Sana's look) | Font Lab | small |
| 6 | Narrow figures (548) | dates and numbers feel cramped | widen tabular figures toward 580-600 | Font Lab | small |
| 7 | No kerning review | some pairs (To, Ay, r.) may gap | check the inherited BDO kerning after the width changes | Font Lab | medium |
| 8 | Windows rendering untested | unhinted text may look soft on Windows | optional: run ttfautohint on a static TTF | build step | small |

---

## 6. Decisions for you

**A. Which font should SK Sans follow?** They split into the two groups above, so this is really a choice between two feelings:
- **Sana Sans (now):** dense, editorial, very close to SF Pro Display. Best for headlines.
- **SF Pro Text / Inter:** open, calm, clearest at small sizes.
- **Neue Montreal:** in between. Its Regular is tighter, its Text cut is the most open of all.
- **My recommendation:** do what Sana, SF and Inter do. Keep the Sana drawing for big sizes and add a Text drawing that matches SF Pro Text / Inter spacing for 12-18px, with an opsz axis that blends between them. Then small text gets Inter's clarity and headlines keep Sana's look.

**B. Your "make all these as close to 0 as possible" table** compares against Neue Montreal. Pushing to 0 there would undo the Sana match. Once you pick A, I'll solve to zero against that target, for each optical size.

**C. Quick CSS tests on your MacBook** (no font work): size-based tracking instead of a flat -1%, and the smoothing setting on and off. I can put both behind a toggle on the design-system page so you can compare live.

Not verified: how Sana Sans renders at 1x (we don't have its file), and how text looks on Windows. The pixel test uses FreeType, which is close to, but not the same as, what macOS draws.
