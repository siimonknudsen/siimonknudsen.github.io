# Type design knowledge base: building a variable sans

A practical textbook for drawing a variable sans-serif from scratch: geometry made in Python, built as one variable font, weights 100-900, for display text (32px and up) and UI text (12-18px). Written 2026-11-30.

**How to read this**
- **Fact:** a statement with a source link next to it.
- **Measured:** a number I read myself from public source files (mostly Inter's open source on GitHub). Inter uses 2048 units per em (UPM). I add the value per 1000 units in brackets so you can compare with SK Sans.
- **Practice:** common workshop knowledge or my own synthesis. Treat it as a starting point and check it by eye.
- **Unverified:** I could not confirm it.

**What is already covered elsewhere (not repeated here):**
- [`research-type-design-and-screen-rendering.md`](research-type-design-and-screen-rendering.md): screen rendering, hinting, macOS smoothing, vertical metrics (hhea / typo / win), Inter's dynamic tracking formula, Apple's SF tracking table, proportions of Inter / SF / Helvetica, basic Tracy spacing, basic kerning.
- [`typography-review.md`](typography-review.md): SK Sans measured against Sana Sans, Neue Montreal, SF Pro and Inter, plus the list of SK Sans problems.
- [`../sanalabs-typography-vs-ours.md`](../sanalabs-typography-vs-ours.md): how Sana uses its font on its website.

This file adds: vocabulary, optical corrections in detail, the order of work, sidebearing tables with real numbers, glyph-by-glyph drawing notes, the variable-font build (designspace, compatibility, avar, STAT, opsz), five case studies and a review checklist.

---

## Part 1. Foundations

### 1.1 Vocabulary

| Term | Plain meaning | Why it matters for a screen sans |
|---|---|---|
| **Stem** | The main vertical stroke (l, n, H). | Its thickness sets the weight. Every other stroke is tuned against it. |
| **Bowl** | A curved stroke that encloses a space (b, d, o, p). | Must look as heavy as a stem, so it is drawn slightly thicker at its widest point. |
| **Counter** | The white space inside a letter, closed (o) or partly open (n, c). | Small text fails when counters fill in. Counters and the space between letters are designed together. |
| **Aperture** | The opening of a partly open counter (c, e, s, a, C, G, S). | The strongest single factor for legibility at small sizes ([Typotheque](https://typotheque.com/articles/sans-for-small-text-sizes)). |
| **Terminal** | The end of a stroke that has no serif (top of c, ends of s). | Its angle controls the aperture: a horizontal cut forces the stroke to curl further, which closes the opening. |
| **Spur** | A small vertical point where a curve meets a stem without a full stroke (some G, some b/q). | A style signal. Spurs help G look different from C at small size. |
| **Crotch** | The inside corner where two strokes meet at an angle (inside v, between the arm and leg of k, inside M). | Ink and grey pile up here. It needs thinning or a notch. |
| **Join / junction** | Where a curve leaves a stem (shoulder of n, top of a bowl in b). | Joins are drawn thinner than the stem or they look like a dark blob. |
| **Shoulder** | The arch of n, h, m. | Its thickness and where it leaves the stem define the font's character. |
| **Spine** | The middle diagonal curve of S and s. | Usually the thickest part of S ([Ohno Type School: S](https://ohnotype.co/blog/ohno-type-school-s)). |
| **Ink trap** | A deliberate notch cut into a crotch or join. Google calls it intentional negative space that "traps" ink at stroke meetings ([Google Fonts: Ink trap](https://fonts.google.com/knowledge/glossary/ink_trap)). | On screens it keeps joins from turning into grey blobs at small sizes. Inter has them only in its text design ([rsms.me/inter](https://rsms.me/inter/)). |
| **Overshoot** | How far round or pointed letters go above the x-height / cap height and below the baseline ([Google Fonts: Overshoot](https://fonts.google.com/knowledge/glossary/overshoot)). | Without it, o and O look smaller than x and H. Too much makes small text blurry. |
| **x-height** | Height of the lowercase without ascenders ([Google Fonts: x-height](https://fonts.google.com/knowledge/glossary/x_height)). | Sets how big text looks at a given font size. |
| **Sidebearings** | The empty space a glyph carries on its left (LSB) and right (RSB). Advance width = LSB + drawing + RSB. | Spacing is 100% sidebearings plus kerning. |
| **Contrast** | The difference between the thickest and thinnest strokes ([Google Fonts: Contrast](https://fonts.google.com/knowledge/glossary/contrast)). | A "monolinear" sans still has some contrast: horizontals and joins are thinner than stems. |
| **Stress / translation / expansion** | Where the thin parts of a curve sit. Noordzij named two models: translation (broad pen, thin parts on a diagonal) and expansion (pointed pen, thin parts at top and bottom) ([Typemedia: The Stroke](https://typemedia.org/noordzij/stroke/)). | Grotesk sans types use vertical stress (thins at 12 and 6 o'clock), like expansion. |
| **Extremes** | Points on a curve at its leftmost, rightmost, highest and lowest place. | Needed for clean outlines, hinting and interpolation ([Glyphs: Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths)). |
| **Master** | One fully drawn version of the font (for example Thin, Regular, Black). | A variable font is built by blending masters. |
| **Instance** | A named point between masters (for example Medium 500). | Users pick instances; you do not draw them. |
| **UPM** | Units per em: the size of the drawing grid (1000 or 2048 are common). | All numbers in this file are in font units. |

### 1.2 Optical corrections: why "mathematically equal" looks wrong

The core idea, from Apple's SF team: to make shapes look the same, you often have to draw them different (paraphrase of the WWDC 2015 talk, via [Jim Nielsen's summary](https://blog.jim-nielsen.com/2019/design-principles-applied-to-sf-fonts/)). Anton Studer calls it turning "the measured truth" into a visual one ([Typographica](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)).

**1. Overshoot.**
- Fact: common values are about 1-3% of the height; Peter Karow suggested 3% for O and 5% for a pointed A ([Wikipedia: Overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography))).
- Measured: Inter's alignment zones are 16 (Thin), 24 (Regular) and up to 32 (Black) units of 2048 [8 / 12 / 16 per 1000]. So overshoot grows with weight: a thick round stroke loses more visual height.
- Fact (SF transcript summary): SF Text adjusts the overshoots of round letters so they "pop out" from the x-height at small sizes ([WWDC 2015 session 804 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/)).
- Practice: pointed shapes (A, V, v, w apexes) need more overshoot than round ones, or a flat cut at the point. Keep overshoot the same in every glyph of a group: o, c, e, s, a, g share one value; O, C, G, Q, S share another.
- Tension to know about: Apple makes small-size overshoot more visible; Inter keeps it small so round letters stay on the same pixel row. The earlier review found SK Sans at 17 per 1000, Inter at 7 (see [`typography-review.md`](typography-review.md)). Test both at 14px on a 1x screen.

**2. Horizontals thinner than verticals.**
- Fact: a horizontal stroke looks heavier than a vertical stroke of the same width, so it is drawn thinner (Hochuli, quoted in [Typographica](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)).
- Fact: diagonals also look heavier than verticals, but less than horizontals ([Ohno Type School: K](https://ohnotype.co/blog/ohno-type-school-k)).
- Measured (Inter cap stems): Thin 46 / 46 (100%), Regular 160 / 185 (86%), Black 326 / 404 (81%). The ratio drops as weight rises.
- Practice rule of thumb: horizontals 85-90% of the stem at Regular, 78-85% at Black, close to 100% at Thin. Diagonals 92-97% of the stem.

**3. Round strokes thicker than straight ones.**
- Practice: the widest point of the o bowl is about 3-8% thicker than the n stem, or the o looks lighter. The thin parts of o (top and bottom) follow the horizontal value.

**4. Joins and crotches are thinned.**
- Fact: where strokes meet, keep the weight lighter than the main strokes; even weight at a joint looks too heavy ([Ohno Type School: A](https://ohnotype.co/blog/ohno-type-school-a)).
- Fact: in bold weights, thick strokes get much heavier while joins (for example in n) get only slightly heavier ([Wikipedia: Regular and bold diagram](https://en.wikipedia.org/wiki/File:Regular_and_bold.png)).
- Practice: the n shoulder at the point where it leaves the stem is typically 55-75% of the stem at Regular, and thinner in relative terms at Black. Diagonals meeting at a crotch (v, w, k, x, M) taper over the last 15-25% of their length.
- Practice, crotch notching: in heavy weights the inside corner of v, w, y, k and M is cut by a small notch or a rounded cut so the white does not close. The notch is part of the design at text sizes (an ink trap) and can be smaller or gone in the display master, as Inter does.

**5. Vertical placement of middles.**
- Fact: the bar of H sits a bit above the middle; the bottom bowl of S is a bit bigger than the top (Studer on Helvetica, [Typographica](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)). The E crossbar sits slightly above the geometric center ([Ohno Type School: E](https://ohnotype.co/blog/ohno-type-school-e)).
- Practice: the same applies to B (top bowl smaller and narrower), 3, 8, x (crossing slightly above center), K/k (junction slightly above center), and the A crossbar (lower than center, so the triangle counter above is not too small).

**6. O is not a circle.**
- Fact: O is drawn a little squarer than a circle, even in geometric types ([Ohno Type School: O](https://ohnotype.co/blog/ohno-type-school-o)).
- Practice: in a grotesk the o is a "superellipse": curve handles of about 60-70% of the distance to the corner, not the 55% of a true circle. [Glyphs: Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths) gives the same range (circle about 55-56%, type usually under 60% to over 70%).

**7. Spacing is optical too.**
- Fact: round sides get less sidebearing than straight sides, because round shapes already have white next to them (Tracy; see [the Tracy method notes](https://github.com/n8willis/kernall/blob/master/tracy.md)).
- Fact: making counter space equal to letter space often fails; light, very large, sans or heavy designs space tighter ([Ohno Type School: N](https://ohnotype.co/blog/ohno-type-school-n)).

---

## Part 2. The design process of a sans

### 2.1 Order of work

Practice, matching what FontForge's guide and most courses teach ([Design with FontForge: Creating o and n](https://github.com/fontforge/designwithfontforge.com/blob/gh-pages/en-US/Creating_o_and_n.md)):

1. **Decide the vertical grid:** UPM, baseline 0, x-height, cap height, ascender, descender, overshoot per weight. Lock these in code as constants per master.
2. **Draw the control characters at Regular:** n and o first, then H and O. Test as "nnonnoonn" and "HHOHHOOHH" at 14px and 64px.
3. **Draw the same four at Thin and Black** before going further. This checks your weight model early. Ohno also suggests drawing a bold to find weak spots ([Ohno Type School: K](https://ohnotype.co/blog/ohno-type-school-k)); a TypeDrawers designer tests a, g, s together with H, O, n, o at both weight extremes before moving on ([TypeDrawers: The letter S](https://typedrawers.com/discussion/1085/the-letter-s)).
4. **Grow the lowercase from n and o:** h, m, u, l, i, j, then b, d, p, q, then c, e, then a, s, g, then the diagonals v, w, x, y, k, z, then f, t, r.
5. **Grow the caps from H and O:** I, L, E, F, T, then C, D, G, Q, then B, P, R, then the diagonals A, V, W, X, Y, K, M, N, Z, then S, J, U.
6. **Figures and punctuation**, then symbols (&, @), then special letters (ß), then accents.
7. **Space everything** (Tracy method, below), then test words, then kern.
8. **Build the variable font and test instances**, then go back to step 2 for corrections. Expect several rounds.

Why this order: every later glyph reuses stems, curves and widths from n, o, H, O. If the control characters change, all others change too. With Python-generated geometry, write the control parameters (stem, horizontal, overshoot, shoulder thickness, curve tension) once and derive the rest from them.

### 2.2 Spacing method

**Tracy / Kindersley in short.** Walter Tracy (*Letters of Credit*, 1986) spaces n first, then o, then derives the other lowercase from these values; caps do the same with H and O ([Tracy method notes](https://github.com/n8willis/kernall/blob/master/tracy.md)). David Kindersley's method (*Optical Letter Spacing*) aims for equal optical area between letters; it is rarely used by hand today, but its idea, "equal white area, not equal distance", is the reason round letters get less space. (Kindersley summary: practice, I did not read the book for this file.)

**Starting values (Glyphs):** o sidebearing about one third of its inner counter width; n about 1.5 times the o sidebearing; test with "noononno"; loose spacing is easier to get right than tight ([Glyphs: Spacing](https://glyphsapp.com/learn/spacing)).

**Real numbers from Inter (measured, Regular, text and display designs):**

| Glyph | Inter text LSB / RSB | per 1000 | Inter Display LSB / RSB | per 1000 |
|---|---|---|---|---|
| n, h | 158 / 158 | 77 / 77 | 126 / 126 | 62 / 62 |
| l | 158 / 158 | 77 / 77 | 126 / 126 | 62 / 62 |
| o | 104 / 104 | 51 / 51 | 72 / 72 | 35 / 35 |
| b | 158 / 104 | 77 / 51 | 126 / 72 | 62 / 35 |
| c | 104 / 100 | 51 / 49 | | |
| s | 108 / 102 | 53 / 50 | 76 / 74 | 37 / 36 |
| a | 90 / 158 | 44 / 77 | 80 / 126 | 39 / 62 |
| r | 158 / 46 | 77 / 22 | 126 / 42 | 62 / 21 |
| t | 20 / 72 | 10 / 35 | 15 / 50 | 7 / 24 |
| v | 54 / 54 | 26 / 26 | 30 / 30 | 15 / 15 |
| x | 65 / 65 | 32 / 32 | | |
| H | 180 / 180 | 88 / 88 | 148 / 148 | 72 / 72 |
| O | 122 / 122 | 60 / 60 | 90 / 90 | 44 / 44 |
| E | 180 / 134 | 88 / 65 | 148 / 70 | 72 / 34 |
| S | 116 / 116 | 57 / 57 | 78 / 78 | 38 / 38 |
| A, V | 52 / 52 | 25 / 25 | 20 / 20 | 10 / 10 |

Source: glyph files in [Inter's source repository](https://github.com/rsms/inter/tree/master/src) (`Inter-Roman.glyphspackage`), read 2026-11-30. LSB/RSB measured from outline extremes.

What these numbers show (interpretation):
- **o / n ratio:** 0.66 in text, 0.57 in display. Round sides get about two thirds of straight sides.
- **H / n ratio:** about 1.14. Caps get a bit more space than lowercase.
- **Display is tighter by a fixed amount, not a percentage:** every sidebearing in Display Regular is 32 units smaller (16 per 1000) than in the text design. Straight and round alike.
- **Shapes that copy n take n's value exactly:** a's right side, b's left side, l, h, r's left side. This is Tracy's method in practice.
- **Open shapes (r right, t, v, A) get very little:** their white is already "inside" the advance.

**Spacing changes with weight (measured, Inter text design):**

| | Thin (100) | Regular (400) | Black (900) |
|---|---|---|---|
| n sidebearing | 198 | 158 | 102 |
| o sidebearing | 130 | 104 | 62 |
| H sidebearing | 232 | 180 | 96 |
| n advance width | 1196 | 1210 | 1330 |
| o advance width | 1186 | 1228 | 1280 |

So from Thin to Black, sidebearings roughly halve while the advance width grows only about 10%. The extra black goes into the letter, partly by widening it and partly by eating the sidebearings and the counters. This is the same advice Glyphs gives for heavier masters: thicker strokes, smaller counters, smaller sidebearings ([Glyphs: Multiple masters part 1](https://glyphsapp.com/learn/multiple-masters-part-1-setting-up-masters)).

**Sidebearing table: a template for your generator.** Practice, following Tracy's six values. Define these per master and let every glyph reference them:

| Name | Meaning | Used by (left / right) |
|---|---|---|
| `N` | n straight side | n, m, h, i, j(left), l, b(left), d(right), p(left), q(right), u(right), r(left), k(left), a(right) |
| `N+` | slightly more than N | u(left) and n(left) if the shoulder leaves a gap at the top |
| `O` | o round side | o, c(left), e(left), b(right), d(left), p(right), q(left) |
| `O-` | slightly less than O | c(right), e(right) |
| `MIN` | diagonal minimum | v, w, x, y, k(right), z (often slightly more) |
| By eye | no formula | a(left), f, g, s, t, z |
| `H`, `H/2`, `O_cap`, `MIN_cap` | caps | H, I, E/F/B/D/P/R left = H; E, F, L right = about H/2 or less; O, C(left), D(right), Q = O_cap; A, V, W, X, Y = MIN_cap |

Tracy's rule: n and H have the largest sidebearings in their case ([Tracy method notes](https://github.com/n8willis/kernall/blob/master/tracy.md)).

**Test strings (practice):** `nnnonnn`, `ooonooo`, `HHHOHHH`, `OOOHOOO`, `nnanbncndnenfngnh...` (each letter between n), `ooaoboco...`, `HAHBHCHD...`, `OAOBOCOD...`, and real words: "minimum", "illicit", "hamburgefontsiv", "Hamburgefontsiv". View at 12, 14, 16, 24, 48 and 96px, black on white and white on black.

**Spacing for size.** Fact: screen text needs looser spacing than print; Biľak calls it probably the most important attribute of a text typeface ([Typotheque](https://typotheque.com/articles/sans-for-small-text-sizes)). Fact: SF Text has "almost twice" the negative space of Display in Apple's example ([WWDC 2015 session 804 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/)). So spacing should be a property of the opsz axis, not just CSS tracking.

### 2.3 Kerning strategy

Facts from [Glyphs: Kerning](https://glyphsapp.com/learn/kerning): kern late, after spacing is final; use kerning groups; fix real problem pairs (cap pairs, cap plus punctuation, diacritics); avoid overkerning, never more than about 40% of a glyph's width. Apple: kerning is a micro-correction for certain pairs, tracking changes all spacing ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)).

Practice:
- **Groups (classes) by side shape**, not by letter. Left-side groups: straight (H, B, D, E, F...), round (O, C, G, Q), A-like, V-like (V, W), T, Y, J. Right-side groups: straight (H, I, M, N), round (O, D, Q), A-like, V-like, T, Y, L, K/X, P/F (overhanging top), R. Same for lowercase: n-like left, o-like left, o-like right, v-like, r, f, t, j.
- **Pairs that matter most in UI and display English:** T with lowercase (To, Te, Ta, Ty, Tr), V/W/Y with lowercase and A, A with V/W/Y/T, L with T/V/W/Y and quotes, P/F with period, comma and A, r with period and comma, f with quotes and closing parentheses, quotes with A, figure pairs like 1 with figures (or use a narrower 1), and the slash with figures for dates.
- **Inter's numbers as a guide (fact):** Inter Tight had to keep the same kerning while spacing changed, which works because kerning is relative to spacing ([inter-gf-tight README](https://github.com/rsms/inter-gf-tight)). Interpretation: if spacing changes along the opsz axis by a constant, most kerning can stay the same in both masters.
- **Kerning must interpolate:** in a variable font every master needs the same pairs (a pair can be 0). Kern Thin, Regular and Black; check 300 and 700 instances.
- **Check after each width change.** The earlier review flagged that SK Sans's inherited kerning was never checked after the width changes ([`typography-review.md`](typography-review.md)).

### 2.4 Widths and proportions per glyph group

Practice, for a neo-grotesk at Regular. Values are advance width relative to n (n = 100). Tune by eye; these are typical ranges, not rules.

| Group | Members | Width vs n | Notes |
|---|---|---|---|
| Straight narrow | i, l, j | 40-45 | stem plus two N sidebearings |
| Arch | n, h, u | 100 | the reference |
| Double arch | m | 150-160 | counters slightly narrower than n's, or m looks too wide |
| Round | o, c, e | 95-102 | o about equal to n in grotesks; c and e a bit narrower than o |
| Bowl + stem | b, d, p, q, a | 100-104 | built from o's curve plus n's stem |
| Diagonals | v, x, y | 90-95 | w about 130-140 |
| Narrow | r, t, f, s, z | r 60-65, t 55-60, f 55-60, s 85-90, z 85-90 | |
| Caps straight | H, N, U | about 120-125 | E, F, L narrower (80-90% of H); T about 90% of H |
| Caps round | O, Q, C, G, D | O widest of the normal caps, about 105-110% of H | C narrower than O |
| Caps diagonals | A, V, X, Y | about 100% of H | M about 120% of H, W the widest letter |
| Figures | 0-9 | one tabular width, often about 105-115% of n | proportional figures: 1 narrow, 0 and others vary |

Fact: Inter's tabular figures keep the same width in every weight ([rsms.me/inter](https://rsms.me/inter/)). Practice: if tabular width changed with weight, a number would jump in width when the weight animates.

Interpretation from the Inter numbers above: a narrower Display drawing (n width 1210 → 1120, about 7% narrower) is a mix of 64 units less spacing and about 26 units narrower letters.

### 2.5 Drawing specific glyphs: how, and the usual mistakes

All entries below are **practice** (workshop knowledge and my synthesis) unless a link is given. Check every point by eye.

**S (cap)**
- Build: the spine is usually the thickest part ([Ohno Type School: S](https://ohnotype.co/blog/ohno-type-school-s)). Bottom half wider and a little larger than the top ([Typographica](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)). The spine is a diagonal, so it gets the diagonal stroke value, a bit heavier than horizontals.
- Outline: keep spine nodes mostly horizontal or vertical except at the inflection; a TypeDrawers designer prefers a short straight spine segment that may taper and interpolates well between Thin and Black; another adds spine nodes last and shapes the spine from the top and bottom bowls ([TypeDrawers: The letter S](https://typedrawers.com/discussion/1085/the-letter-s)).
- Check: flip it horizontally, vertically and upside down while drawing ([Ohno Type School: S](https://ohnotype.co/blog/ohno-type-school-s)). Upside down it should look top-heavy.
- Mistakes: spine too thin (S looks like it leans or breaks); spine too flat (looks like a Z); top and bottom equal (looks like it is falling forward); terminals that do not match C and G; S that tips left or right because the spine angle is off.

**s (lowercase)**
- Build: same rules as S, but relatively wider (s is about 85-90% of n wide, S about 85-95% of H) because the small counters need room. Terminals match c and e.
- Mistakes: copying S scaled down (strokes get too thin and counters too small); too-closed apertures with horizontal terminals (the s turns into an 8 at 12px). For the text design, cut terminals less curled than in display, as SF Text and Neue Montreal Text do ([WWDC 2015 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/); [Pangram Pangram: Neue Montreal](https://pangrampangram.com/products/neue-montreal)).

**K and k**
- Build: balance the three white pockets around the junction; most of the work is there ([Ohno Type School: K](https://ohnotype.co/blog/ohno-type-school-k)). The arm (upper diagonal) is usually thinner than the leg; the leg can start from the arm instead of from the stem.
- k: the arm must stay at or below x-height; students often let it rise above ([Ohno Type School: K](https://ohnotype.co/blog/ohno-type-school-k)).
- Mistakes: a bulky junction where three strokes overlap (thin both diagonals near the stem, or notch the crotch); the upper pocket much smaller than the lower one; k leg too wide so the letter needs kerning against everything.

**G**
- Build: starts as C. The bar (horizontal) sits a bit below the middle; the vertical part can have a spur or not. A spur helps tell G from C at small size. Inter even ships a "G with spur" alternate (`cv10`) ([rsms.me/inter](https://rsms.me/inter/)).
- Mistakes: top terminal and bar both too long, which closes the aperture; bar too heavy (it is a horizontal, so thinner than the stem); the bottom right corner too sharp or blobby where the curve meets the vertical.

**R**
- Build: from P; the bowl is a little smaller than in P or B's lower bowl, so the leg has room. The leg can come from the bowl or from the junction at the stem; straight leg is the grotesk standard.
- Mistakes: leg too light (it is a diagonal and must look like a stem); crotch between bowl and leg filled in at bold (notch it); R wider than the eye expects, which makes "RR" look gappy.

**a (two-storey)**
- Build: the right side is a stem with n's sidebearing (measured, Inter a RSB = n RSB = 158). The bowl is smaller than half the x-height and its top joins the stem thinly. The top hook copies c's terminal. Balance the upper counter against the bowl.
- Text vs display: SF Text opens the aperture of a, s and g ([WWDC 2015 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/)).
- Mistakes: bowl too big (the aperture closes and a looks like a closed blob at 12px); the join of the bowl to the stem too heavy; a lighter than n because the bowl strokes are thin.

**e**
- Build: from o. The bar is horizontal and thin; place it so the eye (closed counter) is a bit smaller than the open lower part, or about equal in a text design. Terminal matches c.
- Mistakes: eye too small (fills in at small size); bar at the same weight as the stem (looks dark); aperture too closed. Making e and c share the same left half saves time and keeps them consistent.

**g**
- Build: three white spaces (upper counter, lower loop, the gap between) should be similar in size; the single-storey g hangs an o from the x-height ([Ohno Type School: G](https://ohnotype.co/blog/ohno-type-school-g)). For a grotesk the single-storey form with a flat or hooked descender is standard.
- Mistakes: the descender tail too long or too short compared with the other descenders (p, y, j); the tail terminal not matching the top of c; the bowl drawn smaller than o (it should look the same size).

**2**
- Build: a curve that ends in a diagonal or a curved neck down to a flat base. The base is a horizontal (thinner than a stem). The neck is the thickest part of the diagonal.
- Mistakes: the neck too thin where it joins the base (the 2 looks broken); the top bowl too round so the figure tips left; base too wide so it does not sit with the other figures.

**3**
- Build: like B in figure form: top bowl smaller than the bottom one; the middle joint slightly above center. Flat-top 3 is a style choice (Inter `cv09`) ([rsms.me/inter](https://rsms.me/inter/)).
- Mistakes: middle join too heavy (two curves meet there: thin it); top and bottom the same size.

**5**
- Build: the flag (top bar) is horizontal and thin; the vertical connects to a bowl that is larger than half the height. The bowl's terminal matches 3, 6 and 9.
- Mistakes: the corner between vertical and bowl gets a dark spot; the bowl looks too small so 5 looks top-heavy.

**6 and 9**
- Build: 9 is not always a rotated 6, but they share a bowl. The stroke that enters the bowl joins thinly. An open terminal helps small sizes: Inter ships "open six" and "open nine" (`cv03`, `cv04`) ([rsms.me/inter](https://rsms.me/inter/)).
- Mistakes: a 6 rotated into 9 without optical fixes (the bowl of 9 must sit a little higher and the tail a little different, or 9 looks like it is falling); terminal curled so far that 6 reads as 0 or b at small sizes.

**&**
- Build: a figure-8 form with a diagonal leg. Many sans faces simplify it. Make it the same weight as the letters, not the figures, and check it in "Lorem & Ipsum" at text size.
- Mistakes: too many strokes meeting in the middle (dark spot); too tall (it usually sits at cap height or slightly below).

**@**
- Build: a lowercase a (often single-storey for this use) inside a circle that is thinner than the stems. Center it on the x-height or between baseline and cap height, not on the baseline.
- Mistakes: circle at full stem weight (much too dark); vertical position too low, so it looks like it is falling out of the line in "name@domain.com".

**ß (German sharp s)**
- Build: a tall stem going up to the ascender, with an upper part like a narrow 3 or a single curved stroke and a lower bowl. Inter ships an alternate German double s (`cv07`) ([rsms.me/inter](https://rsms.me/inter/)). Practice: also draw the capital ẞ (U+1E9E) and decide its form.
- Mistakes: it looks like a B or a β (Greek beta); the bottom joint too heavy; too wide.

**Shared checks for all curves**
- Extremes at every horizontal and vertical extreme; no handles crossing; no inflections unless needed, because they cause kinks in interpolation ([Glyphs: Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths)).

---

## Part 3. Variable fonts

### 3.1 How a variable font works

Fact: a variable font has one default outline (the "origin" or default master) and stores the other masters as differences ("deltas") from it ([OpenType font variations overview](https://learn.microsoft.com/en-us/typography/opentype/spec/otvaroverview); [Google Fonts guide: variable](https://googlefonts.github.io/gf-guide/variable.html)). The `fvar` table lists axes and named instances ([fvar spec](https://learn.microsoft.com/en-us/typography/opentype/spec/fvar)). The `avar` table bends an axis so its middle is not linear ([avar spec](https://learn.microsoft.com/en-us/typography/opentype/spec/avar)). The `STAT` table names styles for apps ([STAT spec](https://learn.microsoft.com/en-us/typography/opentype/spec/stat)).

### 3.2 Designspace: the plan of the family

Fact: a `.designspace` file lists the axes, the source masters (usually UFO files) and their locations, instances, axis labels (like STAT), substitution rules and, since format 5, a `variable-fonts` element that defines which files to build. Axis mappings in format 5.1+ compile to `avar` version 2 ([fontTools designspaceLib](https://fonttools.readthedocs.io/en/latest/designspaceLib/index.html)).

A sketch for a weight + optical size font (practice):

```
axes:
  wght  min 100  default 400  max 900   (user values = CSS font-weight)
  opsz  min 14   default 14   max 48    (user values = point size)
masters (6, like Inter):
  Text Thin    (opsz 14, wght 100)
  Text Regular (opsz 14, wght 400)   <- default master
  Text Black   (opsz 14, wght 900)
  Display Thin / Regular / Black (opsz 48, ...)
axis map (avar):
  wght 100->100, 400->400, 500->?, 600->?, 700->?, 900->900
```

**Measured: Inter's real setup.** Six masters, exactly this grid: Thin, Regular, Black at opsz 14, and Display Thin, Display, Display Black at opsz 32. The weight axis mapping is 100→100, 400→400, 500→490, 600→580, 700→670, 800→780, 900→900; opsz 14→14, 32→32 (from `fontinfo.plist` in [Inter's source](https://github.com/rsms/inter/tree/master/src)). Interpretation: Inter pulls 500-800 lighter than a straight line between Regular and Black, so Medium and SemiBold do not jump.

**Default master choice.** Fact: Google Fonts requires the origin's style to match the file name, and says not to add a Regular master only to change the default ([Google Fonts guide: variable](https://googlefonts.github.io/gf-guide/variable.html)). Practice: make Regular 400 at the smallest opsz your default; it is the style shown when variations are not supported, and it is the one you will tune the most.

### 3.3 Interpolation compatibility

Facts:
- Masters need different coordinates; "you cannot interpolate between 100 and 100" ([Glyphs: Multiple masters part 1](https://glyphsapp.com/learn/multiple-masters-part-1-setting-up-masters)).
- Every numeric entry (stems, metrics, parameters) interpolates only if every master has the matching entry ([same source](https://glyphsapp.com/learn/multiple-masters-part-1-setting-up-masters)).
- Outer contours counter-clockwise, counters clockwise (PostScript convention); fixing direction also resets start points ([Glyphs: Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths)).
- Keep overlaps in sources for better interpolation and remove them at export ([same source](https://glyphsapp.com/learn/drawing-good-paths)).
- fontTools has a checker: `fonttools varLib.interpolatable` finds incompatible masters, wrong start points and contour order problems ([fontTools: interpolatable](https://fonttools.readthedocs.io/en/latest/varLib/interpolatable.html)).

The full compatibility list (practice, matches what the checkers test):

| Must match in every master | Typical bug if not |
|---|---|
| Number of contours and their order | glyph fails to build, or contours swap and fly across the letter |
| Number of points per contour, and on/off-curve type of each point | build error |
| Start point of each contour | the outline twists or "turns inside out" in middle weights |
| Contour direction | counters fill in at some weights |
| Components: same base glyphs, same order | accented letters fail or jump |
| Anchors: same names | marks land in the wrong place at middle weights |
| Kerning pairs and groups | kerning drops to zero at some weights |
| Glyph set | missing glyph in one master breaks the build |

Python advantage (interpretation): if one function draws a glyph for any parameter set (stem, width, overshoot...), the same code always outputs the same point structure, so compatibility comes for free. The risk moves to **logic branches**: an `if stem > X: add notch` adds points only in heavy masters and breaks compatibility. Solution: always emit the notch points, and give them zero size where the notch is not wanted.

Interpolation quality (practice):
- **Handle proportions:** keep similar handle ratios in all masters, or curves "hang through" (bulge) in between ([Glyphs: Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths)).
- **Check middle and extreme instances,** not just masters: 100, 200, 300, 450, 500, 700, 900, and every opsz step. Kinks appear between masters.
- **Avoid "extrapolation" ideas:** a variable font cannot go past its masters.

### 3.4 Designing the weight axis

**Stem progression.** Fact: three common models ([Glyphs: Multiple masters part 3](https://glyphsapp.com/learn/multiple-masters-part-3-setting-up-instances)):
- Linear: same added thickness per step; middle weights look too alike.
- Luc(as) de Groot: same percentage per step; small steps light, big steps bold.
- Impallari: de Groot at the light end, linear at the heavy end; good for very wide ranges.

Measured Inter: stems 46 (Thin) → 185 (Regular) → 404 (Black). The ratio Regular/Thin is 4.0, Black/Regular 2.2.

Practice for a 100-900 range: pick Thin and Black stems first (they are the extremes of what can exist), then Regular, then set `avar` so that 300, 450, 500, 600, 700 look like even steps. Since SK Sans uses 450 for body and 400 for display headings, check those two specifically against each other.

**How width and spacing change with weight.** Measured Inter (table in 2.2): sidebearings shrink about 50% from Thin to Black; advance widths grow about 10%. Glyphs' instruction for heavier masters: thicken strokes, shrink counters, reduce sidebearings ([Glyphs: Multiple masters part 1](https://glyphsapp.com/learn/multiple-masters-part-1-setting-up-masters)). Inter Tight keeps Thin's spacing unchanged and removes 48 units per side at Regular and 24 at Black, which shows that spacing need not scale linearly with weight ([inter-gf-tight README](https://github.com/rsms/inter-gf-tight); measured n, o, H in its source: each side exactly 48 units smaller than Inter at Regular).

**Protecting counters at heavy weights (practice):**
- Add weight more on the outside of a letter than on the inside: grow the letter's width and eat into sidebearings first, counters second.
- Thin the joins more in Black than in Regular (relative to the stem): Inter's horizontals fall from 86% to 81% of the stem, and the same logic applies to shoulders and bowl joins.
- Keep a minimum counter: as a rule of thumb the n counter at Black should stay at least about 60-70% of the stem width, and e's eye must stay open at 900. Check e, a, s, g, B, 8, & and @ first: they have the most strokes stacked vertically.
- Add notches (ink traps) in crotches of v, w, y, k, M, N in the Black master.
- Lower the bar of e and raise the shoulder of n slightly in heavy masters if the counters close (common practice, check by eye).
- Overshoot grows with weight (Inter 16 → 24 → 32 units).

**Light end (practice):** at Thin the issue is the opposite: joins can be the same weight as stems (no thinning needed at 46 units), letters may need to be narrower, and spacing wider. Inter Thin has the widest sidebearings and slightly narrower letters.

### 3.5 Designing the optical size (opsz) axis

Facts from the [opsz spec](https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_opsz):
- Values are text size in points; they must be greater than zero; 10-16 is recommended as the "regular" value.
- Applications may pick the value automatically from the text size, should clamp outside the range (not jump to default), and should offer an override.

Facts from case studies:
- SF: Text below 20pt, Display at 20pt and up; as a variable font it blends between 17 and 28pt ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- SF Text vs Display: Text has much more negative space inside and between letters, opener apertures in a, s, g, a bigger r flag, adjusted overshoots, bigger f and t, and a bigger i dot set higher ([WWDC 2015 session 804 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/)).
- Inter: opsz 14 to 32; text has ink traps and bridges; display has clean lines and delicate details ([rsms.me/inter](https://rsms.me/inter/)); measured: Display spacing is 32 units per side tighter at Regular, x-height 1118 → 1056.
- Google Fonts: integer opsz values, no named sizes like "Display" in the axis ([Google Fonts guide: variable](https://googlefonts.github.io/gf-guide/variable.html)).

What to change between the small and large master (practice, combining the above):

| Property | Text master (opsz 12-14) | Display master (opsz 32-48) |
|---|---|---|
| Spacing | looser (Inter: +32 units per side vs display) | tighter |
| x-height | taller (Inter 0.546 em) | lower (Inter 0.516 em) |
| Apertures | more open | can close a little |
| Joins | thinner, ink traps | smooth, no traps |
| Contrast | lower (horizontals closer to stems) | a little higher |
| Overshoot | small (or more visible, Apple's approach: test) | normal |
| Details | bigger i/j dots, more space between dot and stem, bigger punctuation | finer |
| Stem weight at same wght | a touch heavier | a touch lighter |

The last row is from Apple: matching two sizes can need a lighter weight at the larger size and a heavier one at the smaller ([Jim Nielsen's summary of WWDC 2015](https://blog.jim-nielsen.com/2019/design-principles-applied-to-sf-fonts/)).

**Browser fact to design for:** with `font-optical-sizing: auto`, browsers set opsz from the CSS px size ([MDN: font-optical-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing)). So if your text master sits at opsz 14 and your display master at opsz 48, a 32px heading gets a blend about 50/50 by default. Sana pins values by hand instead (see 4.5).

### 3.6 STAT and named instances

Facts ([STAT spec](https://learn.microsoft.com/en-us/typography/opentype/spec/stat)):
- STAT is required in all variable fonts.
- It holds one record per axis and "axis value" tables that give names to values (format 1: one value; format 2: a range, for example opsz ranges; format 3: a value plus a "linked" bold value, for example 400 links to 700; format 4: a combination of several axes).
- The "elidable" flag marks the normal value ("Regular") so apps can leave it out of names; `elidedFallbackNameID` gives the name to use if everything is elided.
- Every element of the named instances' names should have an axis value table.

Facts ([Google Fonts guide: variable](https://googlefonts.github.io/gf-guide/variable.html)): `wght` (and `ital`) should be the last axes in STAT; every `fvar` named instance must appear in STAT with matching values; Google does not recommend format 2; it builds STAT with `gftools gen-stat`. Inter split italic into a separate variable file because the `ital` axis was buggy in too many apps ([Inter v4.0-beta9h release](https://github.com/rsms/inter/releases/tag/v4.0-beta9h)).

Practice for SK Sans: named instances Thin 100, ExtraLight 200, Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700, ExtraBold 800, Black 900 (standard CSS names). Add a 450 "Book" instance only if you want it in design apps; CSS can reach 450 anyway. STAT: wght values with Regular elidable and linked to 700; opsz values (for example 14 "Text" elidable, 48 "Display"). In Python, `fontTools.otlLib.builder.buildStatTable` builds STAT from a simple list ([fontTools otlLib](https://fonttools.readthedocs.io/en/latest/otlLib/index.html)), and `fontTools.varLib` builds the variable font from a designspace ([fontTools varLib](https://fonttools.readthedocs.io/en/latest/varLib/index.html)).

### 3.7 Build pipeline (Python)

Practice, tools are real and maintained:
- **fontTools** (`varLib`, `designspaceLib`, `otlLib`, `feaLib`, `instancer`): build and inspect everything ([fonttools](https://github.com/fonttools/fonttools)).
- **fontmake / ufo2ft**: compile UFO or Glyphs sources plus designspace into TTF / OTF / variable fonts ([fontmake](https://github.com/googlefonts/fontmake); [ufo2ft](https://github.com/googlefonts/ufo2ft)). **fontc** is a newer Rust compiler for the same job ([fontc](https://github.com/googlefonts/fontc)).
- **skia-pathops**: remove overlaps at export ([skia-pathops](https://github.com/fonttools/skia-pathops)).
- **gftools**: builder and STAT generation ([gftools](https://github.com/googlefonts/gftools)). Inter Tight is built with `gftools builder` ([inter-gf-tight](https://github.com/rsms/inter-gf-tight)).
- **Font Bakery**: quality checks (metrics, names, STAT, fvar, outlines) ([fontbakery](https://github.com/fonttools/fontbakery)).
- **ttfautohint**: hints static TTFs for Windows ([ttfautohint docs](https://www.freetype.org/ttfautohint/doc/ttfautohint.html)).

Suggested loop: generate UFO masters → `fonttools varLib.interpolatable` on the masters → build VF → Font Bakery → render test strings at 12-96px for opsz 14 and 48 at wght 100, 300, 450, 700, 900 → compare against Inter and SF at the same sizes.

### 3.8 Hinting and small sizes (short)

Covered in detail in [`research-type-design-and-screen-rendering.md`](research-type-design-and-screen-rendering.md) (B2-B6). The essentials: Macs ignore TrueType hinting, so outlines must work alone; Windows uses hints; Inter's variable font ships unhinted, its static TTFs are hinted with ttfautohint. For a variable font, the cheapest wins are design ones: whole-unit alignment of x-height, cap height and baseline across glyphs, extremes on every curve, consistent stem widths, and blue zones in the font info.

---

## Part 4. Case studies

### 4.1 Inter and Inter Display (Rasmus Andersson)

- **What it is (fact):** a sans "carefully crafted & designed for computer screens", with a tall x-height ([Inter README](https://github.com/rsms/inter)). Inter 4 added six Display designs on an `opsz` axis, also shipped as a static family "Inter Display", moved UPM to 2048, and split italic into its own variable file ([Inter 4.0 release](https://github.com/rsms/inter/releases/tag/v4.0); [v4.0-beta9h](https://github.com/rsms/inter/releases/tag/v4.0-beta9h)).
- **Metrics (fact + measured):** UPM 2048, cap 1490, x-height 1118 (text) / 1056 (display), ascender 1984, descender -494, line gap 0, typo metrics on ([rsms.me/inter](https://rsms.me/inter/); source).
- **Spacing (measured):** n 158, o 104, H 180, O 122 at Regular text; display 32 units tighter per side. Weight: sidebearings halve from Thin to Black.
- **Apertures and terminals (interpretation from the glyphs):** fairly open apertures for a neo-grotesk; terminals cut close to horizontal but the strokes do not curl far, so apertures stay open. Optional alternates open them further (open 4, 6, 9; `ss01` open digits).
- **Distinctive glyphs (fact, alternates list):** cv01 alternate one, cv05 l with tail, cv08 I with serif, cv10 G with spur, cv11 single-storey a, cv12 compact f, cv13 compact t; ss02 / ss04 disambiguation sets ([rsms.me/inter](https://rsms.me/inter/)).
- **Why it looks good on screen (interpretation):** tall x-height, generous text spacing, small overshoot, ink traps only where they help (text), tabular figures with equal width in all weights, clean vertical metrics. History: it started fitted to an 11px pixel grid and was then loosened for better rhythm ([rsms.me/work/inter](https://rsms.me/work/inter/)).

### 4.2 Inter Tight

- **What changed (fact):** only spacing. The README lists space differences of 0 units at Thin, -48 at Regular, -24 at Black, built for Google Workspace, which has no letter-spacing control; it does not get Inter's later updates ([inter-gf-tight README](https://github.com/rsms/inter-gf-tight)).
- **Measured:** in its source, n, o and H at Regular are exactly 48 units smaller on each side than Inter (n 110 vs 158, o 56 vs 104, H 132 vs 180); Black n 78 vs 102 (-24); Thin unchanged.
- **Lesson (interpretation):** a "tight" display family can be made by subtracting a constant from every sidebearing, with a different constant per weight, and leaving kerning alone. It is a cheaper alternative to a full opsz master, but it does not change x-height, apertures or joins, so it is a spacing fix, not an optical size.

### 4.3 SF Pro Text vs SF Pro Display (Apple)

- **Optical sizes (fact):** Text below 20pt, Display 20pt and up; variable SF blends Text→Display between 17 and 28pt ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)). Apple describes "size-specific outlines and dynamic tracking" and nine weights, four widths and a rounded variant ([Apple Fonts](https://developer.apple.com/fonts/)).
- **What differs (fact, transcript summary):** more space inside and between letters in Text, opener a, s, g, bigger r flag, adjusted overshoots, larger f and t, larger i dot set higher; Display has nine weights, Text six; the extreme weights are for titles only ([WWDC 2015 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/)).
- **Tracking table (fact):** looser below 12pt, tighter from 14-20pt, then positive again from 24pt because Display is already drawn tight ([Apple HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography)). The full table is in the sibling research file.
- **Metrics (measured via Capsize, from the sibling file):** UPM 2048, cap 1443 (0.705 em), x-height 1040 (0.508 em).
- **Why it looks good on screen (interpretation):** it treats the size switch as a design change (spacing, apertures, details) and pairs it with a tracking table per design, so every size gets a corrected fit.

### 4.4 PP Neue Montreal (Pangram Pangram)

- **What it is (fact):** a grotesk by Mat Desjardins (version 3 with Francesca Bolognini), first released 2018, Hairline to Black, a variable weight axis, about 1,350 glyphs ([Pangram Pangram: Neue Montreal](https://pangrampangram.com/products/neue-montreal)). Known for tight spacing that suits display use ([Typewolf](https://www.typewolf.com/neue-montreal)).
- **Text version (fact):** a separate Text family with larger apertures on C, G, S, c, s, a, weight corrections for small sizes and more generous spacing ([Pangram Pangram](https://pangrampangram.com/products/neue-montreal)). No opsz axis mentioned.
- **Measured (from [`typography-review.md`](typography-review.md)):** Regular stem about 80, Text Book stem about 65 per 1000; x-height / cap 0.71; Text cut sidebearings beside o 58, beside n 86, the most open of the five fonts compared.
- **Lesson (interpretation):** even a display-first grotesk needed a separate text cut, with the same three levers as SF and Inter: apertures, spacing and weight.

### 4.5 Sana Sans (Sana Labs)

- **Who (fact):** Stockholm Design Lab made the Sana Labs identity, "Typography in collaboration with Letters from Sweden" ([Stockholm Design Lab: Sana Labs](https://www.stockholmdesignlab.se/work/sana-labs)). The page does not name the typeface or describe it. That Letters from Sweden drew Sana Sans is likely but **unverified**. A different retail "Sana Sans" by Latinotype exists and is unrelated ([MyFonts](https://myfonts.com/fonts/latinotype/sana-sans)).
- **What the public CSS shows (fact, read from sanalabs.com/css/base.css and web2.css, 2026-11-30):** one variable file `SanaSans-Variable.woff2`, declared `font-weight: 400 700`; a companion SanaSerif; opsz set by hand with `font-variation-settings`, using values 0, 14, 16, 18, 20, 24, 32, 56, 80, 100, paired with weights 400, 420, 450, 460 and 500; letter-spacing mostly -0.01em and -0.02em, with +0.04 / +0.06em for small labels. (sana.ai uses a different file and different opsz mapping, see the sibling research file.)
- **Observation:** an opsz value of 0 is used once; the spec says opsz must be greater than zero ([opsz spec](https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_opsz)). Hypothesis: the browser clamps it to the font's minimum, or the axis uses a non-point scale. Unverified, because I did not open the font file.
- **Measured (from [`typography-review.md`](typography-review.md), at opsz 14):** cap 710, x-height 517 per 1000 (0.73 of cap), overshoot 17, space beside o 36 and beside n 66, word space 230: proportions of a display design even at its text opsz.
- **Lesson (interpretation):** Sana uses the opsz axis as a tuning knob per role, with fine weight steps (420, 450, 460) next to it. That only works if the font's axes are smooth between masters, which is a strong argument for checking many in-between instances.

### 4.6 What the five have in common (interpretation)

1. A separate small-size design (opsz master or text family) with looser spacing, more open apertures and adjusted details.
2. Spacing tightened for display by a fixed amount per weight, not by scaling.
3. Overshoot and join-thinning that grow with weight.
4. Clean vertical metrics and tabular figures.
5. A published or built-in tracking rule per size.

---

## Part 5. Review checklist and references

### 5.1 Review checklist (run on any glyph set)

**Setup:** render at 12, 14, 16, 24, 48, 96px; wght 100, 300, 400, 450, 500, 700, 900; opsz min and max; black on white and white on black; on a 1x screen and Retina. Practice throughout; links point to the rule's source.

**Whole font**
- [ ] Vertical metrics: typo = hhea, line gap 0, USE_TYPO_METRICS on, win values cover all glyphs (sibling file A7).
- [ ] x-height, cap height, ascender, descender identical across all masters, or changed on purpose along opsz only.
- [ ] Overshoot value the same within each group (lowercase round, cap round, pointed).
- [ ] `fonttools varLib.interpolatable` passes; no kinks at 200, 300, 450, 600, 800 ([fontTools](https://fonttools.readthedocs.io/en/latest/varLib/interpolatable.html)).
- [ ] avar: 100-900 look like even steps; 400 vs 450 vs 500 clearly different.
- [ ] STAT present, names match fvar instances ([STAT spec](https://learn.microsoft.com/en-us/typography/opentype/spec/stat)).
- [ ] Tabular figures same width in every weight.
- [ ] Font Bakery passes.

**Straight lowercase (i, j, l, n, m, h, u, r)**
- [ ] Stems identical; n counter and m counters look equal.
- [ ] Shoulder join thinner than stem; join point the same height in n, h, m, r.
- [ ] i and j dots same size and height; dot gap visible at 12px.
- [ ] "minimum", "illicit" look evenly spaced.

**Round lowercase (o, c, e, b, d, p, q)**
- [ ] o bowl slightly thicker than n stem; o looks as tall as x.
- [ ] c and e apertures open at 12px; e eye not filling in at 900.
- [ ] b, d, p, q bowls share curves; the joins to stems thin.
- [ ] "noononno" even.

**Complex lowercase (a, g, s, f, t, k)**
- [ ] a bowl not too big; aperture open; right side = n spacing.
- [ ] g's three white spaces balanced ([Ohno: G](https://ohnotype.co/blog/ohno-type-school-g)).
- [ ] s spine thickest; s not tipping; terminals match c.
- [ ] f and t crossbars at x-height, thin; f hook not colliding in "ff", "fi", "f)".
- [ ] k arm within x-height ([Ohno: K](https://ohnotype.co/blog/ohno-type-school-k)).

**Diagonals (v, w, x, y, z, A, V, W, X, Y, K, M, N)**
- [ ] Diagonals look as heavy as stems; thinned near crotches.
- [ ] Crotches open at 900 (notch if needed); apexes overshoot or are cut flat.
- [ ] x and X cross slightly above center; A bar position balanced.

**Straight caps (H, I, E, F, L, T)**
- [ ] H bar slightly above center; E arms: middle shortest; bars thinner than stems.
- [ ] E/F/L right sidebearings smaller than H.

**Round caps (O, C, G, Q, D, S)**
- [ ] O squarer than a circle ([Ohno: O](https://ohnotype.co/blog/ohno-type-school-o)); C and G apertures open.
- [ ] G bar thin; spur decision consistent.
- [ ] S bottom larger than top; S upside down looks top-heavy.

**Bowl caps (B, P, R)**
- [ ] B top bowl smaller; P bowl larger than B's top; R leg looks as heavy as a stem.

**Figures**
- [ ] 3, 5, 6, 8, 9 bowls balanced; 2 neck not breaking; 0 vs O distinct (0 narrower).
- [ ] 1 distinct from l and I; open or closed 4, 6, 9 decided.

**Punctuation and symbols**
- [ ] Period, comma, colon dots match i dot size (or slightly bigger in text opsz).
- [ ] Case-sensitive forms (hyphen, parentheses, @) centered on caps for `case`.
- [ ] & and @ not darker than letters; @ centered vertically.
- [ ] ß and ẞ not reading as B or β.

**Spacing and kerning**
- [ ] Test strings in 2.2 even at 14px and 48px.
- [ ] Problem pairs (To, Ta, Ty, AV, LT, P., r., f", "A) kerned, no pair over about 40% of a glyph width ([Glyphs: Kerning](https://glyphsapp.com/learn/kerning)).
- [ ] Kerning exists in all masters.

### 5.2 Books and references

| Reference | What to learn there |
|---|---|
| Gerrit Noordzij, *The Stroke: Theory of Writing* (Hyphen Press, 2005) ([publisher](https://www.hyphenpress.co.uk/products/books/978-0-907259-30-5); [Typemedia page](https://typemedia.org/noordzij/stroke/)) | Contrast models (translation vs expansion) and why the white of a word matters as much as the black. |
| Karen Cheng, *Designing Type* (Yale, 2nd ed. 2020) ([Yale](https://yalebooks.yale.edu/9780300249927/designing-type)) | Letter-by-letter construction, optical compensation and how letters relate; organised by alphabet, so it works as a desk reference. |
| Gerard Unger, *While You're Reading* ([review](https://aworkinglibrary.com/reading/while-youre-reading)) | How reading works and what readers notice; useful for text-size decisions. |
| Gunnlaugur SE Briem, online type design notes (1998-2001), listed on [Luc Devroye's page](https://luc.devroye.org/fonts-91441.html) | Short, practical notes on construction and spacing. I did not read them for this file. |
| Walter Tracy, *Letters of Credit* (1986), summary in [Tracy method notes](https://github.com/n8willis/kernall/blob/master/tracy.md) | The n/o and H/O spacing method and the derived sidebearing table. |
| Fred Smeijers, *Counterpunch* (Hyphen Press, 1996) | Counters and spacing as part of the drawing. Not read for this file. |
| [Google Fonts Knowledge](https://fonts.google.com/knowledge) and its [glossary](https://fonts.google.com/knowledge/glossary) | Plain definitions with pictures; good for checking vocabulary. |
| [Google Fonts guide](https://googlefonts.github.io/gf-guide/), especially [variable fonts](https://googlefonts.github.io/gf-guide/variable.html) | Production rules for axes, default master, STAT, avar and names. |
| [Glyphs tutorials](https://glyphsapp.com/learn): [Spacing](https://glyphsapp.com/learn/spacing), [Kerning](https://glyphsapp.com/learn/kerning), [Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths), [Multiple masters 1](https://glyphsapp.com/learn/multiple-masters-part-1-setting-up-masters) and [3](https://glyphsapp.com/learn/multiple-masters-part-3-setting-up-instances), [Creating a variable font](https://glyphsapp.com/learn/creating-a-variable-font), [Vertical metrics](https://glyphsapp.com/learn/vertical-metrics) | Practical, tool-level how-tos; the ideas apply outside Glyphs too. |
| [Ohno Type School](https://ohnotype.co/blog/ohno-type-school-a) (one post per letter, for example [n](https://ohnotype.co/blog/ohno-type-school-n), [o](https://ohnotype.co/blog/ohno-type-school-o), [s](https://ohnotype.co/blog/ohno-type-school-s), [k](https://ohnotype.co/blog/ohno-type-school-k), [g](https://ohnotype.co/blog/ohno-type-school-g)) | Short, opinionated notes on each letter's white space and common student mistakes. |
| [OpenType spec](https://learn.microsoft.com/en-us/typography/opentype/spec/): [STAT](https://learn.microsoft.com/en-us/typography/opentype/spec/stat), [fvar](https://learn.microsoft.com/en-us/typography/opentype/spec/fvar), [avar](https://learn.microsoft.com/en-us/typography/opentype/spec/avar), [opsz](https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_opsz), [wght](https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_wght), [variations overview](https://learn.microsoft.com/en-us/typography/opentype/spec/otvaroverview) | The ground truth for what the font file must contain. |
| [fontTools docs](https://fonttools.readthedocs.io/en/latest/designspaceLib/index.html) | Designspace format, varLib build, interpolatable checker, STAT builder. |
| [Inter source on GitHub](https://github.com/rsms/inter) and [Inter Tight source](https://github.com/rsms/inter-gf-tight) | A complete, open, professional variable sans to read numbers from. |
| [Typotheque: Sans for small text sizes](https://typotheque.com/articles/sans-for-small-text-sizes) | What changes in a sans for text sizes: x-height, spacing, apertures. |
| [Typographica: Is what I see what I get?](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design) | Optical corrections explained with Helvetica examples. |
| [WWDC 2020: The details of UI typography](https://developer.apple.com/videos/play/wwdc2020/10175/) and the [WWDC 2015 session 804 transcript](https://nonstrict.eu/wwdcindex/wwdc2015/804/) | How Apple splits Text and Display, tracking per size. |

---

## Things I could not verify

- Who drew Sana Sans, its axis ranges, and why sanalabs.com uses opsz 0 and 100.
- The full content of Cheng, Unger, Briem, Smeijers and Kindersley: not read for this file. Their one-line summaries come from publisher pages, reviews or general knowledge.
- The SF 2015 details come from a transcript index summary, not Apple's own text; the WWDC 2015 video page itself did not show a transcript.
- Neue Montreal's product page refused automated requests this time (HTTP 429); its facts are carried over from the sibling research file, which read it earlier.
- Width ratios in 2.4 and most glyph notes in 2.5 are practice, not measured. Measure SK Sans and one reference (Inter) with the same script before treating them as targets.

## Sources

**Specs and tools**
- [OpenType STAT](https://learn.microsoft.com/en-us/typography/opentype/spec/stat) · [fvar](https://learn.microsoft.com/en-us/typography/opentype/spec/fvar) · [avar](https://learn.microsoft.com/en-us/typography/opentype/spec/avar) · [opsz](https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_opsz) · [wght](https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_wght) · [variations overview](https://learn.microsoft.com/en-us/typography/opentype/spec/otvaroverview)
- [fontTools designspaceLib](https://fonttools.readthedocs.io/en/latest/designspaceLib/index.html) · [varLib](https://fonttools.readthedocs.io/en/latest/varLib/index.html) · [interpolatable](https://fonttools.readthedocs.io/en/latest/varLib/interpolatable.html) · [otlLib](https://fonttools.readthedocs.io/en/latest/otlLib/index.html)
- [fonttools](https://github.com/fonttools/fonttools) · [fontmake](https://github.com/googlefonts/fontmake) · [ufo2ft](https://github.com/googlefonts/ufo2ft) · [fontc](https://github.com/googlefonts/fontc) · [skia-pathops](https://github.com/fonttools/skia-pathops) · [gftools](https://github.com/googlefonts/gftools) · [fontbakery](https://github.com/fonttools/fontbakery) · [ttfautohint](https://www.freetype.org/ttfautohint/doc/ttfautohint.html)
- [Google Fonts guide: variable fonts](https://googlefonts.github.io/gf-guide/variable.html)

**Method**
- [Glyphs: Spacing](https://glyphsapp.com/learn/spacing) · [Kerning](https://glyphsapp.com/learn/kerning) · [Drawing good paths](https://glyphsapp.com/learn/drawing-good-paths) · [Multiple masters 1](https://glyphsapp.com/learn/multiple-masters-part-1-setting-up-masters) · [Multiple masters 3](https://glyphsapp.com/learn/multiple-masters-part-3-setting-up-instances) · [Creating a variable font](https://glyphsapp.com/learn/creating-a-variable-font) · [Vertical metrics](https://glyphsapp.com/learn/vertical-metrics)
- [Tracy method notes (Nathan Willis)](https://github.com/n8willis/kernall/blob/master/tracy.md)
- [Ohno Type School: A](https://ohnotype.co/blog/ohno-type-school-a) · [E](https://ohnotype.co/blog/ohno-type-school-e) · [G](https://ohnotype.co/blog/ohno-type-school-g) · [K](https://ohnotype.co/blog/ohno-type-school-k) · [N](https://ohnotype.co/blog/ohno-type-school-n) · [O](https://ohnotype.co/blog/ohno-type-school-o) · [S](https://ohnotype.co/blog/ohno-type-school-s)
- [TypeDrawers: The letter S](https://typedrawers.com/discussion/1085/the-letter-s)
- [Design with FontForge: Creating o and n](https://github.com/fontforge/designwithfontforge.com/blob/gh-pages/en-US/Creating_o_and_n.md)
- [Typotheque: Sans for small text sizes](https://typotheque.com/articles/sans-for-small-text-sizes)
- [Typographica: Is what I see what I get?](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)
- [Wikipedia: Overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography)) · [Wikipedia: Regular and bold diagram](https://en.wikipedia.org/wiki/File:Regular_and_bold.png)
- [Google Fonts glossary](https://fonts.google.com/knowledge/glossary): [Ink trap](https://fonts.google.com/knowledge/glossary/ink_trap) · [Overshoot](https://fonts.google.com/knowledge/glossary/overshoot) · [x-height](https://fonts.google.com/knowledge/glossary/x_height) · [Contrast](https://fonts.google.com/knowledge/glossary/contrast)

**Case studies**
- [Inter README](https://github.com/rsms/inter) · [Inter source](https://github.com/rsms/inter/tree/master/src) · [rsms.me/inter](https://rsms.me/inter/) · [Inter history](https://rsms.me/work/inter/) · [Inter 4.0 release](https://github.com/rsms/inter/releases/tag/v4.0) · [v4.0-beta9h](https://github.com/rsms/inter/releases/tag/v4.0-beta9h)
- [Inter Tight source and README](https://github.com/rsms/inter-gf-tight)
- [Apple Fonts](https://developer.apple.com/fonts/) · [Apple HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography) · [WWDC 2020: The details of UI typography](https://developer.apple.com/videos/play/wwdc2020/10175/) · [WWDC 2015 session 804 transcript index](https://nonstrict.eu/wwdcindex/wwdc2015/804/) · [Jim Nielsen: Design principles applied to the SF fonts](https://blog.jim-nielsen.com/2019/design-principles-applied-to-sf-fonts/)
- [Pangram Pangram: Neue Montreal](https://pangrampangram.com/products/neue-montreal) · [Typewolf: Neue Montreal](https://www.typewolf.com/neue-montreal)
- [Stockholm Design Lab: Sana Labs](https://www.stockholmdesignlab.se/work/sana-labs) · [sanalabs.com](https://sanalabs.com/) (public CSS) · [Latinotype Sana Sans (unrelated)](https://myfonts.com/fonts/latinotype/sana-sans)
- [MDN: font-optical-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing)

**Books**
- [Noordzij, The Stroke (Hyphen Press)](https://www.hyphenpress.co.uk/products/books/978-0-907259-30-5) · [Typemedia: The Stroke](https://typemedia.org/noordzij/stroke/) · [Cheng, Designing Type (Yale)](https://yalebooks.yale.edu/9780300249927/designing-type) · [Unger, While You're Reading (review)](https://aworkinglibrary.com/reading/while-youre-reading) · [Briem notes via Luc Devroye](https://luc.devroye.org/fonts-91441.html)
