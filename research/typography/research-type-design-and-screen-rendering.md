# Typography research for SK Sans

Research notes for building SK Sans (a neo-grotesk, a plain "Helvetica-family" style sans, based on BDO Grotesk) and using it on the portfolio. Date: 2026-11-30.

How to read this: every claim has a link. Numbers I measured myself from public files are marked "measured". Things I could not confirm are marked "unverified". "UPM" means units per em: the size of the drawing grid of one letter box (for example 1000 or 2048 units).

---

## TL;DR

- **Inter looks sharp mostly because of its drawing, not because of a trick.** It has a tall x-height (lowercase height 75% of the capital height), open shapes, generous spacing, horizontal strokes about 14% thinner than vertical ones, and small details (ink traps) made for small sizes. On a Mac, no font gets help from hinting (small programs that snap letters to pixels), because macOS ignores hinting. So the outline itself has to do all the work.
- **Inter changes its spacing with size.** Rasmus Andersson published a formula: looser at 10-12px, tighter from 14px up, and about -2.2% of the font size at large sizes. Apple publishes the same idea for SF Pro as a table. You can copy both directly into CSS.
- **Inter and SF both have two designs in one: "text" for small sizes and "display" for big sizes.** Inter's text design has a taller x-height (1118 vs 1056 units) and its own details. SF Text and SF Display differ in spacing and vertical proportions. A variable "opsz" axis (optical size: the letter design changes with the text size) blends between them.
- **Proportions to aim for in a screen sans (measured):** Inter has x-height 0.546 em and cap height 0.728 em; Apple's system font 0.508 and 0.705; Helvetica 0.523 and 0.717. Inter is the tallest of these. That is a big part of why it reads well at 13-16px.
- **On 1x (non-Retina) screens, what makes text look "smudged" is stems that are about 1-1.5 pixels wide landing between pixels, plus thin strokes, tight spacing and low x-height.** Since macOS 10.14 Mojave, Macs only use grey smoothing, no colour subpixel smoothing. So letters with clean vertical stems, even stroke weight and room between letters survive best.
- **`-webkit-font-smoothing: antialiased` makes text lighter on macOS.** Your site sets it globally (`src/index.css` line 548). That may be part of why weight 400 looked too thin and you moved body text to 450. Worth testing both ways on a 1x screen.
- **For the font file:** set `USE_TYPO_METRICS`, make hhea = typo values with line gap 0, put x-height and cap height in alignment zones, keep overshoot small (Inter uses 16-32 units of 2048), add tabular figures (`tnum`), and ship a hinted static TTF if Windows users matter.
- **Sana Sans** (Sana Labs' own font) is a variable font with an optical size axis. Sana's public CSS pins opsz values per text size (16px → opsz 16.2, 34px → opsz 26) and uses a "book" weight of 450. Who drew it is not publicly confirmed. Note: a different, retail "Sana Sans" exists from Latinotype. It is not the same font.

---

## Part A: Textbook type design for a screen sans

### A1. Proportions: x-height, cap height, ascenders, descenders

**What the books teach.** The x-height (height of lowercase x) is the single biggest factor in how big a font looks at a given size. A taller x-height makes small text easier to read, but if it gets too close to the cap height, words lose their shape (ascenders like h, d, k become short, and letters look more alike). Peter Biľak (Typotheque) explains how text versions of a sans get a slightly higher x-height than display versions, and also *longer* ascenders and descenders so f and g can be fully formed ([Biľak, "Sans for small text sizes"](https://typotheque.com/articles/sans-for-small-text-sizes)).

**Real numbers (measured from the Capsize metrics library and Inter's source files):**

| Font | x-height / em | cap height / em | x-height / cap height | x-height at 16px |
|---|---|---|---|---|
| Inter (text, opsz 14) | 0.546 | 0.728 | **0.750** | 8.73 px |
| Inter Display (opsz 32) | 0.516 | 0.728 | 0.709 | 8.25 px |
| Apple system font (SF) | 0.508 | 0.705 | 0.721 | 8.12 px |
| Roboto | 0.528 | 0.711 | 0.743 | 8.45 px |
| Helvetica | 0.523 | 0.717 | 0.729 | 8.37 px |

Sources: [Inter website technical details](https://rsms.me/inter/) (UPM 2048, x-height 1118 at opsz 14, 1056 at opsz 32, cap height 1490, ascender 1984, descender -494), and the [@capsizecss/metrics package](https://github.com/seek-oss/capsize) for SF, Roboto and Helvetica (I read the package files on unpkg). The SF numbers are for the macOS system font file `.SFNS-Regular`; which optical size they reflect is unverified.

**What this means for SK Sans:** an x-height around 0.72-0.75 of the cap height is the "UI sans" zone. Inter sits at the top (0.75). SF is a bit lower (0.72) and makes up for it with spacing and tracking. If SK Sans aims at Sana Sans / Neue Montreal / SF, roughly 0.72-0.74 is a safe target for the text design, a bit lower for display.

**Ascender and descender.** Inter's ascender (1984) is well above its cap height (1490), and the descender is -494. The sum (2478 units) is 121% of the UPM. That is also the default line height Inter gives you with line gap 0 (see A7).

### A2. Spacing: Tracy's method

Spacing means the empty space on the left and right of each letter (the "sidebearings"). Walter Tracy's *Letters of Credit* (1986) gives the classic method. A clear summary is in Nathan Willis's notes on [the Walter Tracy method](https://github.com/n8willis/kernall/blob/master/tracy.md):

1. **Lowercase: start with n.** Begin with half the space between the two stems of the n as the sidebearing. Then adjust by eye while looking at "nnnnnn" until the row looks even.
2. **Then the o.** Put o inside a row of n's (for example "nnonnoonn") and adjust until it looks equally balanced. Round letters get less space than straight letters, because round sides already have extra white next to them.
3. **Derive the rest from six values:** n left, n right, "slightly more than n left", a minimum value (for v, w, x, y), "same as o", "slightly less than o". For example: b = n-left / o; d = o / n-left; e = o / slightly-less-than-o; v = minimum / minimum.
4. **Space a, f, g, s, t, z by eye.** Tracy does not give them a formula.
5. **Uppercase: same idea with H and O.** H is the straight standard, O is the round standard. Derived values include "about half of H" (for example the right side of B, E, F) and a minimum for A, V, W, X, Y.
6. **Tracy's rule:** the sidebearings of n (and H) should be the *largest* in their case.

The Glyphs app tutorial gives practical starting numbers: o sidebearing about one third of its inner counter width, n about 1.5 times the o's sidebearing, test with "noononno", and *"loose spacing is easier than tight spacing"* ([Glyphs: Spacing](https://glyphsapp.com/learn/spacing)). Fontsmith's Fernando Mello gives the same control strings "HHHOOHHH / OOOHHOOO" and "nnnoonnn / ooonnooo" ([MyFonts: How to space a typeface](https://www.myfonts.com/a/font/content/how-to-space-a-typeface)).

**For screens: space looser than for print.** Biľak calls loose spacing *"probably the most important attribute of a text typeface"* ([Typotheque](https://typotheque.com/articles/sans-for-small-text-sizes)). Pangram Pangram did the same for Neue Montreal Text: "a more generous spacing adjustment" for text blocks ([Neue Montreal product page](https://pangrampangram.com/products/neue-montreal)). Fred Smeijers' *Counterpunch* (Hyphen Press, 1996) is the classic book on the idea that the white space inside and between letters is designed together with the black. I did not re-read it for this report.

### A3. Optical corrections

The eye does not see shapes the way a ruler measures them. Type designers fix this on purpose. Anton Studer calls making "the measured truth a visual one" the core of the job ([Typographica: Is what I see what I get?](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)).

**Overshoot.** Round and pointed letters (o, O, A, V) must go a little above the x-height or cap height and a little below the baseline, or they look too small. Common values are about 1-3% of the cap or x-height. Peter Karow suggested 3% for O and 5% for pointed A ([Wikipedia: Overshoot](https://en.wikipedia.org/wiki/Overshoot_(typography))). **Inter's overshoot is small (measured from its source file):** the alignment zones are 16 units in Thin, 24 in Regular, and up to 32 in Black, out of 2048 ([Inter source, fontinfo.plist](https://github.com/rsms/inter/tree/master/src)). 24 units is about 1.6% of Inter's cap height. At 16px that is only about 0.2 of a pixel. A small overshoot keeps round letters from looking blurry or taller than flat ones at small sizes.

**Horizontals thinner than verticals.** A horizontal stroke looks heavier than a vertical one of the same width, so horizontals are drawn thinner. Jost Hochuli, quoted by Studer: *"the horizontal must be somewhat narrower"* ([Typographica](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)). **Inter's own stem values (measured from source):**

| Inter master | horizontal stem (cap) | vertical stem (cap) | ratio |
|---|---|---|---|
| Thin (text) | 46 | 46 | 100% |
| Regular (text) | 160 | 185 | **86%** |
| Regular (display) | 160 | 180 | 89% |
| Black (text) | 326 | 404 | 81% |

So the bolder the weight, the bigger the difference. Biľak's Zed Display uses horizontals at 90% of the vertical ([Typotheque](https://typotheque.com/articles/sans-for-small-text-sizes)). Other classic corrections: the bar of H sits a bit above the middle, and the bottom bowl of S is a bit bigger than the top (both from Studer's article on Helvetica).

**Junctions and ink traps.** Where two strokes meet (n shoulder, inside of v, w, k, crotch of M), the black piles up and looks like a dark spot. Designers thin the strokes near the joint, and at small sizes may cut a notch into the corner: an "ink trap". On screens, ink traps keep the joint from turning into a grey blob. Inter's website says its text designs have *"contrast-enhancing details like ink traps and bridges"*, while the display designs use *"clean lines, smooth curves"* ([rsms.me/inter](https://rsms.me/inter/)). The Inter README warns these "pits and traps" look odd when used big, which is why Inter Display exists ([Inter README](https://github.com/rsms/inter)).

**Apertures.** The aperture is the opening of a letter like c, e, s, a, C, G, S. Open apertures are the most-cited reason one sans reads better than another at small sizes. Biľak quotes Miles Tinker (1964): *"the greater the enclosed white space of a letter, the greater the legibility"* ([Typotheque](https://typotheque.com/articles/sans-for-small-text-sizes)). Neue Montreal Text has "larger apertures on characters like C, G, S, c, s, and a" than the main family ([Pangram](https://pangrampangram.com/products/neue-montreal)).

**Terminal cuts: horizontal vs angled.** A terminal is the end of a stroke (the ends of c, e, s, a). In Helvetica, every stroke ends on a perfect horizontal or vertical cut. To end horizontally, the stroke has to curl further around, which *closes* the aperture. Many sources tie Helvetica's tight apertures to weaker small-size legibility ([search summary incl. TypeDrawers thread](https://typedrawers.com/discussion/comment/14971)). Angled cuts (or cuts perpendicular to the stroke) let the stroke stop earlier, so the aperture stays open. Monotype's Helvetica Now Micro size goes further with simplified, exaggerated forms and a hooked l for small use ([Monotype: Helvetica Now](https://www.monotype.com/resources/font-stories/neue-now)). I found no controlled study that tests terminal angle alone. The evidence points to *aperture size* as what matters; terminal angle is the tool that controls it. One possible plus of horizontal cuts on hinted Windows text: a flat end can snap cleanly to a pixel row (hypothesis, not verified).

**For SK Sans:** BDO Grotesk is a grotesk with mostly flat cuts. If you want Inter/SF-like clarity at 14-16px, the cheapest big win is to open c, e, s, a, C, G, S a little in the text design.

### A4. The weight axis

How should stem thickness grow from Light to Black? Three approaches ([Glyphs: Multiple masters part 3](https://glyphsapp.com/learn/multiple-masters-part-3-setting-up-instances)):

- **Equal steps (linear):** same added thickness each step. The middle weights look too similar.
- **Luc(as) de Groot:** same *percentage* growth each step. Small steps at the light end, big steps at the bold end.
- **Pablo Impallari:** a blend. De Groot-like at the light end, linear at the heavy end. Good for very wide ranges (Thin to Black).

The article ends with: treat any formula as a starting point and let your eye decide.

**What Inter does (measured from its source):** three masters per optical size: Thin (stem 46), Regular (185 vertical), Black (404 vertical). Then an axis mapping ("avar", a table that bends the weight axis) pulls the middle weights lighter: CSS weight 500 → internal 490, 600 → 580, 700 → 670, 800 → 780. So Inter's Medium, SemiBold and Bold are lighter than a straight line between Regular and Black would give. In Glyphs, weight axis outside values should match the CSS 100-900 scale ([Glyphs: Creating a variable font](https://glyphsapp.com/learn/creating-a-variable-font)).

For SK Sans with a 300-900 range: check that 450 (your body weight) and 500 look like a real step, and that 600/700 don't jump.

### A5. Figures (numbers)

Two kinds:
- **Proportional figures:** each digit has its own width (a 1 is narrow). Looks best in running text.
- **Tabular figures:** every digit has the same width, so columns of numbers line up and numbers do not "jump" when they change (timers, prices, tables). Turned on with the OpenType feature `tnum` (in CSS: `font-variant-numeric: tabular-nums`).

Inter includes `tnum`, slashed zero (`zero`) and a simplified tabular one (`cv15`) ([rsms.me/inter](https://rsms.me/inter/); [Inter source](https://github.com/rsms/inter/tree/master/src)). For a UI font, ship both and make sure tabular digits are the same width in every weight.

### A6. Kerning basics

Kerning is a small correction for specific letter pairs (like "VA", "To", "r."), added *after* spacing is done. Glyphs' advice: *"Kerning is usually something you do very late in the fontmaking process"*; use kerning groups (so all a-like letters share values); fix the real problem pairs (capital pairs, capital + punctuation, diacritics); avoid overkerning, and never kern more than about 40% of a glyph's width ([Glyphs: Kerning](https://glyphsapp.com/learn/kerning)). Apple makes the same split: *"Kerning is a micro-correction of spacing that is only applied between certain pairs"*, while tracking changes all spacing ([WWDC 2020: The details of UI typography](https://developer.apple.com/videos/play/wwdc2020/10175/)).

### A7. Vertical metrics (line height inside the font file)

A font file stores three sets of "top and bottom" values. Different systems read different ones ([Glyphs: Vertical metrics](https://glyphsapp.com/learn/vertical-metrics); [OpenType OS/2 spec](https://learn.microsoft.com/en-us/typography/opentype/spec/os2)):

- **hhea ascender / descender / lineGap:** used by Mac and iOS, and by Safari and Chrome on Mac.
- **OS/2 typo ascender / descender / lineGap:** used by Windows browsers and Office *when* the `USE_TYPO_METRICS` flag (fsSelection bit 7) is on.
- **OS/2 winAscent / winDescent:** the clipping box on Windows. Anything outside it can be cut off.

The Microsoft spec says, for variable fonts: line metrics *"should always be set using the sTypoAscender, sTypoDescender and sTypoLineGap values, and the USE_TYPO_METRICS flag ... should be set"*, and the hhea values should match the typo values ([OS/2 spec](https://learn.microsoft.com/en-us/typography/opentype/spec/os2)).

The **Google strategy** (from the Glyphs tutorial):
- hhea lineGap = typo lineGap = 0.
- Ascender = top of the tallest accented capital; descender = bottom of the deepest letter.
- Ascender + |descender| at least 120% of the UPM.
- winAscent / winDescent = the real highest and lowest points.
- Use Typo Metrics = on.

**Inter does exactly this (measured from source):** "Use Typo Metrics" = 1, typo and hhea line gap = 0, ascender 1984, descender -494 (121% of UPM).

Why it matters for a website: browsers centre the text inside the line box using these values. If they are unbalanced, text sits too high or too low in buttons and pills. A neat extra trick from Glyphs: make `typoAscender - capHeight = -typoDescender` so all-caps labels sit centred.

### A8. Optical sizes: text vs display

Small text and big text need different designs. At small sizes: taller x-height, looser spacing, more open apertures, sturdier thin parts, ink traps. At big sizes: tighter spacing, more delicate details, smoother joints ([MDN: font-optical-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing); [Typotheque](https://typotheque.com/articles/sans-for-small-text-sizes)).

- Apple: *"We designed SF Text for small sizes below 20 points and SF Display for 20 points and above."* Spacing and vertical proportions differ, *"so that SF Text can appear a little bit bigger at the same point size"*. Since SF became variable, *"the design now transitions from Text to Display between 17 and 28 points"* ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- Inter 4: `opsz` axis from 14 to 32. x-height drops from 1118 to 1056 between them ([rsms.me/inter](https://rsms.me/inter/)).
- Helvetica Now: Micro, Text, Display ([Monotype](https://www.monotype.com/resources/font-stories/neue-now)).
- In Glyphs, opsz values are point sizes; the value can never be 0 or below. Glyphs notes a Safari bug where the origin master renders as the max opsz ([Glyphs: Creating a variable font](https://glyphsapp.com/learn/creating-a-variable-font)). Unverified whether this is still open.

---

## Part B: Screen rendering, and why Inter looks so sharp

### B1. How a screen draws a letter (plain version)

A letter is an outline. The screen is a grid of square pixels. The computer works out how much of each pixel the outline covers and paints that pixel a matching grey. This is **anti-aliasing** (soft edges). If a 1.4px-wide stem sits exactly on pixels, you get one black pixel plus one light grey. If it sits half-way, you get two medium greys: the stem looks soft and "smudged".

Extra detail:
- **Subpixel anti-aliasing:** uses the red, green and blue strips inside each pixel to get 3x sharper edges sideways. It breaks with transparency, animation and transforms ([Aria Beingessner, "Text rendering hates you"](https://faultlore.com/blah/text-hates-you/)).
- **Subpixel positioning:** letters are placed at fractional positions, so the same letter can render a bit differently each time it appears (same source).

### B2. Hinting

Hinting is a set of small programs inside a TrueType font that *distort the outline* so stems and heights snap to whole pixels. The Glyphs tutorial: *"hinting is a technology that distorts your outlines so they better fit on the pixel grid"*, and *"On Apple devices, TT hinting is not used at all"* ([Glyphs: Manual TrueType hinting](https://glyphsapp.com/learn/hinting-manual-truetype-hinting)). Windows (ClearType / DirectWrite) does use hints. Alignment zones make all letters with tops in the same zone (x-height, cap height, baseline) round to the same pixel edge.

ttfautohint is the free tool that adds hints automatically. It is meant to bring good rendering to Windows ([ttfautohint docs](https://www.freetype.org/ttfautohint/doc/ttfautohint.html)).

**What Inter ships (read from its repo, [Makefile](https://github.com/rsms/inter/blob/master/Makefile) and [dist help.txt](https://github.com/rsms/inter/blob/master/misc/dist/help.txt)):**
- Static TrueType fonts are hinted with ttfautohint, using `--stem-width-mode=qqq` (I read this as "snap stem widths to whole pixels in all three Windows rendering modes"; my reading of the flag is unverified).
- The variable font is *not* hinted: *"The variable font is currently not available with TrueType hints"*.
- Web fonts are *not* hinted by default *"to minimize file size"*; hinted web fonts are in `extras/woff-hinted`.

**So on a Mac, Inter's sharpness comes 100% from its outlines.** On Windows, the hinted static files help too.

### B3. Pixel-grid history: Inter started as a pixel-fitted font

Inter (first called "Interface") began in late 2016 as an experiment to fit pixels exactly at **11px** ([rsms.me/work/inter](https://rsms.me/work/inter/)). Version 3 used a UPM of **2816**, picked so that *"exactly 256 units per pixel when rasterized for size 11pt at 1x scale"*. Cap height was 2048 (= 8 px at 11px) and x-height 1536 (= 6 px at 11px), whole multiples of 256 ([Inter 3 README, CTAN mirror](https://matojo.unizar.es/ctan/fonts/inter/doc/README.md)). At 22px one pixel was 128 units, at 44px 64 units.

The strict pixel fit made text feel *almost monospaced* and tiring to read in long passages. So Rasmus kept the grid but redrew glyphs and kerning for *"more variation in the rhythm and smoother vertical and horizontal stems"* ([rsms.me/work/inter](https://rsms.me/work/inter/)). Inter 4 then moved to UPM 2048 ([Inter 4.0 release](https://github.com/rsms/inter/releases/tag/v4.0)).

He also accepted a trade-off: below 12px, some middle stems (the middle bar of E and F, the middle stem of m) fall across two half-grey pixels instead of one solid one, because Inter *"prioritize[s]"* higher-density screens ([Inter README](https://github.com/rsms/inter)).

**Lesson:** pixel-fitting at one size helps, but rhythm and readable word shapes matter more. Today Inter 4's key heights at 16px are 8.73px (x) and 11.64px (cap), so they do *not* land on whole pixels. The sharpness comes from the other factors below.

### B4. macOS rendering: Mojave and font smoothing

- macOS 10.14 Mojave (2018) turned off subpixel (colour) anti-aliasing. WebKit's commit says: *"macOS Mojave disabled text subpixel antialiasing by default"* ([WebKit r239306](https://trac.webkit.org/r239306)). An Apple engineer (Peter Ammon, quoted by Michael Tsai) explained it needs pixel layout info passed through many graphics layers and clashes with GPU compositing. Tsai called it a fair trade *"since the future is Retina"* ([mjtsai.com](https://mjtsai.com/blog/2018/07/13/macos-10-14-mojave-removes-subpixel-anti-aliasing/)).
- Result: on a 1x screen, Mac text is grey anti-aliased only, and thin or soft fonts look blurrier than before. Hinting cannot help, because it is ignored.
- macOS still applies a slight thickening ("font smoothing") by default. **`-webkit-font-smoothing: antialiased` turns that off, so text looks lighter.** Mozilla's Jonathan Kew confirmed that removing `antialiased` from a site *"makes the text look significantly heavier"*. Firefox 128 now maps it to `-moz-osx-font-smoothing: grayscale` ([Mozilla bug 1802795](https://bugzilla.mozilla.org/show_bug.cgi?id=1802795)). It only works on macOS and is non-standard ([MDN: font-smooth](https://developer.mozilla.org/en-US/docs/Web/CSS/font-smooth)).

**Observation about your site:** `src/index.css` sets `-webkit-font-smoothing: antialiased` and `text-rendering: optimizeLegibility` globally (lines 548-549). That makes all text a bit lighter on Mac. **Hypothesis:** this is part of why 400 read too thin in SK Sans. Test: view the same page with and without it on a 1x screen.

### B5. Other CSS that affects rendering

- **`text-rendering: optimizeLegibility`** turns on kerning and optional ligatures. MDN says it is *"not recommended for typical articles due to potential performance impacts"* and is best for short, large text ([MDN: text-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/text-rendering)). Modern browsers already kern by default, so for body text it adds little (my reading; unverified per browser).
- **`font-optical-sizing: auto`** (default) lets the browser set the opsz axis from the font size ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing)). Per the CSS spec the value is tied to the CSS px size (I could not load the spec section to quote it; unverified).
- **Manual opsz:** `font-variation-settings: "opsz" 16` overrides auto. Sana does this per text size (see C3).
- **Tracking:** `letter-spacing` per size (see B7).

### B6. Why some fonts look "smudged" or "squeezed" on a 1x screen

Putting the sources together, these are the usual causes. Each point is my synthesis of the sources above.

1. **Stems of 1-1.5 px landing between pixels.** Inter Regular vertical stems at 16px are 185/2048 × 16 = **1.45px**, horizontals **1.25px** (measured). Every stem is partly grey. A font with stems that are too thin (under about 1.2px at body size) turns into grey haze.
2. **Thin parts too thin.** Hairlines, thin joins and very thin weights fall below one pixel and fade. Apple's HIG: *"avoid light font weights"* for UI text ([Apple HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
3. **Tight spacing.** Grey edges of neighbouring letters touch and fill the gap. Display fonts with tight spacing (like Neue Montreal's main cut, or Inter Tight) look "squeezed" at 14px.
4. **Low x-height.** Fewer pixels for lowercase, so details merge. At 14px, Inter's x-height is 7.64px vs 7.11px for SF and 7.32px for Helvetica (measured).
5. **Closed apertures.** c, e, s, a fill in and look alike.
6. **Joints without thinning or ink traps.** Joints become dark blobs.
7. **Big overshoot.** Round letters get an extra half-grey row and look blurry at top and bottom.
8. **On Mac: `antialiased` + light weight** stacks two lightening effects.

### B7. Inter's dynamic metrics (tracking by size)

Rasmus published a formula for letter-spacing ([Inter dynamic metrics, v3 site](https://d.rsms.me/inter-website/v3/dynmetrics/)):

> tracking = a + b × e^(c × z)
> a = -0.0223, b = 0.185, c = -0.1745, z = font size (px)

Tracking is in em (1 em = the font size). Values computed by me from the formula:

| size | 10 | 12 | 14 | 16 | 18 | 20 | 24 | 32 | 56 |
|---|---|---|---|---|---|---|---|---|---|
| tracking (em) | +0.010 | +0.0005 | -0.006 | -0.011 | -0.014 | -0.017 | -0.020 | -0.022 | -0.022 |
| in px | +0.10 | +0.01 | -0.09 | -0.18 | -0.26 | -0.33 | -0.47 | -0.69 | -1.25 |

The page was written for Inter 3 and the new Inter site no longer shows it. Whether Inter 4 (which has Display built in) still needs it is unverified. It is still a good model.

Apple's tracking table for SF Pro, in 1/1000 em, from the [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/typography) (same table for iOS and macOS):

| size (pt) | 6 | 10 | 12 | 14 | 16 | 17 | 20 | 22 | 24 | 28 | 32 | 48 | 80+ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tracking | +41 | +12 | 0 | -11 | -20 | -26 | -23 | -12 | +3 | +14 | +13 | +8 | 0 |

The jump to positive values from 24pt is because SF switches to its Display design there, which is already drawn tighter. So the table corrects each design. Both Inter and SF follow the same idea: **looser below 12, tighter at 14-20.**

### B8. Inter Display and Inter Tight

- **Inter Display** = the opsz 32 end of Inter 4: lower x-height (1056), redrawn details (no ink traps), *"clean lines, smooth curves and delicate details"* ([rsms.me/inter](https://rsms.me/inter/)). Available as the `opsz` axis in the variable font and as a separate static family ([Inter 4.0 release](https://github.com/rsms/inter/releases/tag/v4.0)).
- **Inter Tight** = same letter shapes as Inter, just tighter spacing, for display use in apps where you cannot set letter-spacing ([Google Fonts: Inter Tight](https://fonts.google.com/specimen/Inter+Tight/about)). Measured: its average character width is 880 units vs 978 for Inter, about 10% narrower overall. Same heights.

### B9. Concrete list: how to get Inter-like clarity

**Things you build into SK Sans (font side):**
1. **x-height near 0.73-0.75 of cap height** in the text design; a bit lower (about 0.71) in a display design.
2. **Open apertures** in c, e, s, a, C, G, S, and in 2, 3, 5, 6, 9. Consider cutting terminals at an angle or less curled than BDO's.
3. **Looser spacing in the text design.** Use Tracy's n/o/H/O method, then test at 13, 14, 16px on a 1x screen.
4. **Sturdy stems:** at your body size and weight, vertical stems should be at least about 1.3-1.5px (Inter: 1.45px at 16px Regular). Thin weights are for display only.
5. **Horizontals about 85-90% of verticals** (Inter Regular 86%); more contrast in bold.
6. **Thin the joints; add small ink traps in the text design only.** Inter's text cut has them; its display cut does not.
7. **Small overshoot:** Inter uses 16-32 units of 2048 (under 2% of cap height).
8. **Clean vertical metrics:** `USE_TYPO_METRICS` on, hhea = typo, line gap 0, total height about 120% of UPM, win values cover every glyph.
9. **Alignment zones** at baseline, x-height and cap height, so a hinting tool can snap them.
10. **Optional: hinted static TTF/woff2 for Windows** via ttfautohint (as Inter does). Mac ignores it, so this only helps Windows users.
11. **An opsz axis** (like Inter 14-32, or SF Text→Display between 17-28pt), or at least two cuts: Text and Display.
12. **Tabular figures (`tnum`)** with equal widths in all weights.
13. **A weight axis mapping (avar)** so 450, 500, 600 look like even steps.

**Things the website does in CSS:**
1. **Letter-spacing by size**, using Inter's formula or Apple's table as tokens (for example 14px → -0.006em, 16px → -0.011em, 24px → -0.020em, 32px+ → -0.022em). Positive tracking for 12px and below, and for small all-caps labels.
2. **`font-optical-sizing: auto`** once the font has opsz, or pin values per size like Sana.
3. **Test `-webkit-font-smoothing: auto` vs `antialiased`.** `antialiased` makes Mac text lighter. Many sites use it only for light text on dark backgrounds.
4. **Keep body text at Regular or heavier**; no Light for body.
5. **Avoid fractional font sizes and transforms on body text** (scale animations force grey rendering and blurry text; source: [Text rendering hates you](https://faultlore.com/blah/text-hates-you/)).
6. **`font-variant-numeric: tabular-nums`** for numbers in tables, dates, counters.
7. Use `text-rendering: optimizeLegibility` only on headings, not everything (MDN).

---

## Part C: Reference fonts

### C1. PP Neue Montreal (Pangram Pangram)

- **Who:** Mat (Mathieu) Desjardins, with Francesca Bolognini in version 3; Demande Spéciale credited as collaborator. Pangram Pangram, Montreal. First released 2018 ([Typewolf](https://www.typewolf.com/neue-montreal); [Pangram product page](https://pangrampangram.com/products/neue-montreal)).
- **Intent:** a grotesk that *"could be used in many if not all graphic design situations"*, with the quality of Helvetica or Akzidenz plus small refinements ([Pangram journal](https://pangrampangram.com/blogs/journal2/free-font-pairing-guide-vol-2-neue-montreal-the-grotesk-workhorse)).
- **Known for:** tight spacing that suits display use ([Typewolf](https://www.typewolf.com/neue-montreal)); widely used on design and agency sites (my observation).
- **Version 3.00:** full weight range Hairline to Black, variable weight axis, 36 styles, about 1,350 glyphs. A separate **Text** version for long reading and small sizes (Light to Bold), with *larger apertures* on C, G, S, c, s, a, weight corrections for small sizes, and more generous spacing ([Pangram](https://pangrampangram.com/products/neue-montreal)).
- **Published metrics:** none found. No opsz axis mentioned.
- **Lesson for SK Sans:** even a display-first grotesk needed a Text cut with opened apertures and looser spacing to work small.

### C2. SF Pro (Apple)

- **Who:** Apple's in-house type team. System font on iOS, iPadOS, macOS, tvOS, visionOS ([Apple HIG](https://developer.apple.com/design/human-interface-guidelines/typography)).
- **Text vs Display:** SF Text for sizes under 20pt, SF Display for 20pt and up. They differ in spacing and vertical proportions; Text looks a bit bigger at the same size. As a variable font, SF Pro now blends from Text to Display between 17 and 28pt ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)). The HIG calls this "dynamic optical sizes".
- **Tracking tables:** published in the HIG for SF Pro, SF Pro Rounded, New York, SF Compact (see B7 for SF Pro). The system applies them automatically; in mockups you add them by hand. Apple says tracking tables are also honoured for third-party fonts that include a STAT table ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- **Rules:** default text size 17pt on iOS and 13pt on macOS; minimum 11pt (iOS) and 10pt (macOS); prefer Regular, Medium, Semibold, Bold; avoid Ultralight, Thin and Light ([Apple HIG](https://developer.apple.com/design/human-interface-guidelines/typography)). Tight and loose leading change line height by 2pt on iOS and macOS ([WWDC 2020](https://developer.apple.com/videos/play/wwdc2020/10175/)).
- **Metrics (system font file, measured via Capsize):** UPM 2048, cap height 1443, x-height 1040, ascent 1980, descent -432, line gap 0.

### C3. Sana Sans (Sana Labs)

- **Who:** Sana Labs' brand identity was made by Stockholm Design Lab, with *"Typography in collaboration with Letters from Sweden"* ([Stockholm Design Lab: Sana Labs](https://stockholmdesignlab.se/work/sana-labs); [Typeroom, April 2022](https://www.typeroom.eu/stockholm-design-lab-x-sana-labs-a-clean-and-fresh-brand-identity-for-a-massive-change)). Neither page names the typeface. **That Letters from Sweden drew the current "Sana Sans" is likely but unverified.** I found no page for it on Letters from Sweden's site.
- **Name clash:** Latinotype sells an unrelated retail "Sana Sans" by Felipe Sanzana ([MyFonts](https://myfonts.com/fonts/latinotype/sana-sans)). Do not mix them up.
- **What is public (read from sana.ai's own CSS, Nov 2026):**
  - One variable file, `SanaSans-Variable-251029.woff2`, with an italic (`ital`) axis and an optical size (`opsz`) axis. Weight range not checked (I did not download the font file).
  - A companion **Sana Serif** (Regular and Italic).
  - Weight tokens: light 300, normal 400, **book 450**, medium 500, semibold 600, bold 500 (sic).
  - **Opsz pinned per text size:** 12px → 14, 14px → 15.1, 16px → 16.2, 18px → 17.3, 20px → 18.4, 24px → 20.5, 34px → 26. So opsz grows slower than the font size: big text gets only a partly "display" design.
  - Line heights: 12px 1.3, 14px 1.4, 16px 1.5, 18-20px 1.6, 24px 1.4, 34px 1.15.
  - Global CSS: `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`, `font-synthesis: none`.
  - Font stack falls back to `-apple-system`, so SF is the intended look-alike.
- **Lesson for SK Sans:** Sana uses opsz as a design tool, not just `auto`. The compressed mapping (opsz ≈ 14 + 0.55 × (size − 12)) is easy to copy as CSS tokens.

### C4. Inter and Inter Tight (Rasmus Andersson)

- **Who:** Rasmus Andersson, started November 2016, tested in an internal version of Figma, public August 2017 as "Interface" ([rsms.me/inter FAQ](https://rsms.me/inter/); [rsms.me/work/inter](https://rsms.me/work/inter/)). SIL Open Font License.
- **Intent:** *"carefully crafted & designed for computer screens"*, with *"a tall x-height to aid in readability of mixed-case and lower-case text"* ([Inter README](https://github.com/rsms/inter)).
- **Known for:** being the default UI font of the 2020s; open and free; large feature set (`tnum`, `zero`, `cv` alternates, `ss` sets, `calt` contextual punctuation).
- **Published metrics (Inter 4):** UPM 2048; opsz 14-32; wght 100-900; ital 0 / 9.4°; x-height 1118 (opsz 14) and 1056 (opsz 32); cap height 1490; ascender 1984; descender -494 ([rsms.me/inter](https://rsms.me/inter/)). Use Typo Metrics on, line gaps 0 (source file).
- **Rules:** dynamic metrics formula (B7). Official CSS turns on `font-optical-sizing: auto` for the variable font ([inter.css in repo](https://github.com/rsms/inter/blob/master/misc/dist/inter.css)).
- **Inter Tight:** same shapes, tighter spacing, for display use where tracking can't be set ([Google Fonts](https://fonts.google.com/specimen/Inter+Tight/about)).

### Side-by-side

| | Inter | SF Pro | Neue Montreal | Sana Sans |
|---|---|---|---|---|
| Optical sizes | opsz 14-32 (Text/Display) | Text/Display, blends 17-28pt | Separate "Text" family | opsz axis, pinned per size |
| x-height / cap | 0.75 (text) | 0.72 (system file) | not published | not published |
| Tracking rule | formula, published | table, published | none found | per-site tokens |
| Hinting | static TTF hinted, VF and web not | Apple only (no TT hints used on Mac) | unverified | unverified |
| Licence | open (OFL) | Apple platforms only | commercial | private/custom |

---

## Things I could not verify

- The exact meaning of Inter's ttfautohint flag `--stem-width-mode=qqq`.
- Whether Inter 4 still needs the dynamic-metrics formula now that Display is built in.
- The exact CSS spec wording for how `font-optical-sizing: auto` maps px to opsz.
- Which optical size the SF system-font metrics from Capsize represent.
- Who drew Sana Sans, its weight range, and its published metrics.
- Neue Montreal's metrics and hinting.
- Whether horizontal terminals help pixel snapping on hinted Windows text.
- The content of Cheng's *Designing Type*, Unger's *While You're Reading* and Smeijers' *Counterpunch*: I did not read these books for this report. They are the standard references ([Cheng, Yale UP](https://yalebooks.yale.edu/9780300249927/designing-type); [Unger, review](https://aworkinglibrary.com/reading/while-youre-reading)). Google Fonts Knowledge pages would not load (they need JavaScript), so they are not cited.

---

## Sources

**Inter**
- [rsms.me/inter (Inter website, FAQ and technical details)](https://rsms.me/inter/)
- [Inter on GitHub (README)](https://github.com/rsms/inter)
- [Inter 4.0 release notes](https://github.com/rsms/inter/releases/tag/v4.0)
- [Inter source files (fontinfo.plist)](https://github.com/rsms/inter/tree/master/src)
- [Inter Makefile (ttfautohint settings)](https://github.com/rsms/inter/blob/master/Makefile)
- [Inter distribution help.txt (hinting notes)](https://github.com/rsms/inter/blob/master/misc/dist/help.txt)
- [Inter distribution inter.css](https://github.com/rsms/inter/blob/master/misc/dist/inter.css)
- [Inter dynamic metrics (v3 website archive)](https://d.rsms.me/inter-website/v3/dynmetrics/)
- [Inter 3 README with UPM 2816 notes (CTAN mirror)](https://matojo.unizar.es/ctan/fonts/inter/doc/README.md)
- [Rasmus Andersson: Inter project history](https://rsms.me/work/inter/)
- [Google Fonts: Inter Tight](https://fonts.google.com/specimen/Inter+Tight/about)

**Apple**
- [Apple Human Interface Guidelines: Typography (tracking tables, sizes)](https://developer.apple.com/design/human-interface-guidelines/typography)
- [WWDC 2020: The details of UI typography](https://developer.apple.com/videos/play/wwdc2020/10175/)
- [WebKit commit r239306 (Mojave subpixel AA)](https://trac.webkit.org/r239306)
- [Michael Tsai: Mojave removes subpixel anti-aliasing](https://mjtsai.com/blog/2018/07/13/macos-10-14-mojave-removes-subpixel-anti-aliasing/)

**Type design method**
- [Walter Tracy spacing method notes (Nathan Willis)](https://github.com/n8willis/kernall/blob/master/tracy.md)
- [Glyphs: Spacing](https://glyphsapp.com/learn/spacing)
- [Glyphs: Kerning](https://glyphsapp.com/learn/kerning)
- [Glyphs: Vertical metrics](https://glyphsapp.com/learn/vertical-metrics)
- [Glyphs: Manual TrueType hinting](https://glyphsapp.com/learn/hinting-manual-truetype-hinting)
- [Glyphs: Multiple masters part 3 (weight distribution)](https://glyphsapp.com/learn/multiple-masters-part-3-setting-up-instances)
- [Glyphs: Creating a variable font](https://glyphsapp.com/learn/creating-a-variable-font)
- [MyFonts / Fontsmith: How to space a typeface](https://www.myfonts.com/a/font/content/how-to-space-a-typeface)
- [Typotheque, Peter Biľak: Sans for small text sizes](https://typotheque.com/articles/sans-for-small-text-sizes)
- [Typographica, Anton Studer: Is what I see what I get?](https://typographica.org/on-typography/is-what-i-see-what-i-get-math-and-optics-in-type-design)
- [Wikipedia: Overshoot (typography)](https://en.wikipedia.org/wiki/Overshoot_(typography))
- [TypeDrawers thread on humanist vs grotesk legibility](https://typedrawers.com/discussion/comment/14971)
- [Monotype: Helvetica Now](https://www.monotype.com/resources/font-stories/neue-now)
- [Microsoft OpenType spec: OS/2 table](https://learn.microsoft.com/en-us/typography/opentype/spec/os2)
- [ttfautohint documentation](https://www.freetype.org/ttfautohint/doc/ttfautohint.html)
- [Karen Cheng, Designing Type (Yale University Press)](https://yalebooks.yale.edu/9780300249927/designing-type)
- [Gerard Unger, While You're Reading (review)](https://aworkinglibrary.com/reading/while-youre-reading)

**Rendering and CSS**
- [MDN: font-smooth / -webkit-font-smoothing](https://developer.mozilla.org/en-US/docs/Web/CSS/font-smooth)
- [MDN: font-optical-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing)
- [MDN: text-rendering](https://developer.mozilla.org/en-US/docs/Web/CSS/text-rendering)
- [Mozilla bug 1802795 (font smoothing differences on macOS)](https://bugzilla.mozilla.org/show_bug.cgi?id=1802795)
- [Aria Beingessner: Text rendering hates you](https://faultlore.com/blah/text-hates-you/)
- [Capsize font metrics (seek-oss/capsize)](https://github.com/seek-oss/capsize)

**Reference fonts**
- [Pangram Pangram: Neue Montreal](https://pangrampangram.com/products/neue-montreal)
- [Pangram Pangram journal: Neue Montreal, the grotesk workhorse](https://pangrampangram.com/blogs/journal2/free-font-pairing-guide-vol-2-neue-montreal-the-grotesk-workhorse)
- [Typewolf: Neue Montreal](https://www.typewolf.com/neue-montreal)
- [Stockholm Design Lab: Sana Labs](https://stockholmdesignlab.se/work/sana-labs)
- [Typeroom: Stockholm Design Lab x Sana Labs](https://www.typeroom.eu/stockholm-design-lab-x-sana-labs-a-clean-and-fresh-brand-identity-for-a-massive-change)
- [sana.ai (public CSS, read Nov 2026)](https://sana.ai/)
- [Latinotype Sana Sans (unrelated retail font, MyFonts)](https://myfonts.com/fonts/latinotype/sana-sans)
