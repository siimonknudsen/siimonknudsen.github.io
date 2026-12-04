# Font Lab

Our own typeface is **SK Sans** (Simon, 2026-11-25): BDO Grotesk tuned with the
`neue-montreal-match.json` preset below.

Tune **BDO Grotesk** (SIL OFL 1.1) into our own variable font, and compare it
live against BDO and a reference font (e.g. PP Neue Montreal). The reference
is only shown and measured: it is never copied into the output.

## Run it

Live (unlisted, not indexed): https://siimonknudsen.github.io/font-lab/

Locally:

```bash
npm run font-lab
```

Open http://localhost:5180. The first load takes ~5 s (it loads a Python font
engine, Pyodide + fontTools, from the jsDelivr CDN).

## What you can change

| Control | What it does |
|---|---|
| Width | Scales every glyph, its spacing and the kerning horizontally |
| Letter spacing | Adds space to every glyph (font units, 1000 = 1 em) |
| Lowercase height | Taller/shorter lowercase; ascenders, descenders and accents follow |
| Alternate letters | Makes a BDO stylistic set (ss01–ss07) the default shapes |
| Lowercase width / Capital width | Separate horizontal scale for lowercase (+ accents) and for everything else |
| Ascender height / Descender depth | Taller or shorter b d f h k l, deeper or shallower g j p q y |

**Sana Sans match** (button, `sana-sans-match.json`) is the preset the site
ships (2026-11-30). Sana Sans (Sana Labs' typeface, by Letters from Sweden) was
measured on sanalabs.com by drawing it on a canvas at 1000 units per em, at its
body optical size (opsz 14), weights 400 / 450 / 500 / 600 / 700. Only summary
numbers were taken (cap height 710, x-height 517, ascender 710, descender 173,
word space 230, average widths, stems 90 → 138); no font file or outlines. The
solver brought SK Sans within 1% on heights, widths, word space and stems at all
five weights; 450 has its own master. Export: `font-exports/SK-Sans-VF-sana.ttf`.

**Neue Montreal match** (button, `neue-montreal-match.json`) loads a preset tuned
by measuring PP Neue Montreal's *overall* proportions relative to cap height:
lowercase height, ascender = cap height, descender depth, average lowercase and
capital width, stroke thickness per weight and space around letters. It also
sets per-weight values the sliders can't (`xheight_masters`,
`tracking_masters`) and moves each named weight to Neue Montreal's stroke
thickness (`weight_map`, e.g. Regular 400 = BDO design weight 355). The preset also scales the design to Neue Montreal's 715 cap height
(`cap_height`) and sets word space, figure width and lowercase width per
weight (`space`, `width_fig`, `*_masters`). Result: cap, lowercase, ascender
and descender heights identical; widths, figures and word space within 2% at
Regular, Semibold and Extrabold; stems within 2% except Light (+16%: BDO's
thinnest master is heavier than Neue Montreal Light, so it can't go lighter). Only
summary measurements are used: no outlines and no per-letter widths, spacing
or kerning are taken from Neue Montreal; per-letter spacing and kerning stay
BDO's, scaled. Word spaces are not tightened with the letters.

Inter and Inter Tight (both SIL OFL, from Fontsource) live in `fonts/` with their
licences, and are in the glyph-column pickers; Inter Tight is also behind "Also show
Inter Tight" in the comparison.

SF Pro: copy macOS's `/System/Library/Fonts/SFNS.ttf` into `reference/`
(git-ignored, Apple's license allows it only as a local reference). It shows up
as "SF Pro Display" (optical size 28) and "SF Pro Text" (17) in the glyph
columns and behind "Also show SF Pro" in the comparison.

Measurements now include figure height, overshoot, widths of n o H O, side
space, lowercase/capital stems, crossbar, contrast, bowl thickness and counters.
The preset is solved per named weight with extra masters at the matched design
weights (`extra_masters`), so averages, heights, word space and side space are
within one font unit of Neue Montreal at 300/400/600/800. Design controls (2026-11-26): overshoot (lowercase / capitals), capital
weight (capital outlines taken from a heavier BDO weight), round-letter width
(b c d e o p q / C G O Q) and round-letter side space. With those, Regular
matches Neue Montreal on 20 of 27 measurements exactly, including capital
stem, overshoot and the o/n and O/H width ratios. Still different (drawing
level): crossbar +4%, o bowl top +9%, counters +4-6%, n and o about 3% wider.
Drawing controls (2026-11-26, later): vertical and horizontal stroke weight
(anisotropic interpolation: x positions from one BDO weight, y positions from
another, so stems and crossbars/bowl tops change independently), n-shaped
letters width (h m n u), and square dots on i and j (BDO's are 102 x 140).
With these, Regular matches on 24 of 28 rows (crossbar -1%, o bowl top +1%,
counters +2-3%).

Glyph editor (rebuilt 2026-11-26): an outline editor for any glyph.
- Select: click, Shift-click, drag an area, Tab. Move: drag or arrow keys
  (Shift = 10). On-curve points carry their handles; dragging a handle keeps
  the curve smooth (Alt breaks it). Shift = straight, Ctrl = no snapping.
- Snapping to other points, the metric lines and the side lines, with pink
  alignment guides and rings on the points you line up with.
- Double-click the outline to add a point (the curve keeps its shape);
  Alt-double-click a straight edge to make it a curve; Delete removes.
- Drag the left / right side line, or type Left / Right, to change spacing.
- X / Y fields for one point; distance between two selected points.
- Undo / redo, zoom (pinch or Cmd-scroll), pan (Space-drag), full screen (F),
  previous / next glyph ([ ]).
Edits are stored as ordered ops in `glyph_edits` {glyph: [["m", i, dx, dy],
["ins", i, t], ["del", i], ["sh", dx], ["adv", d], ...]} in final font units
and replayed on every weight master, so the weights stay compatible. The
reference is only a faint visual guide and is never snapped to: the shapes you
draw are your own. Hand edits survive the preset and Reset buttons; "Reset
glyph" removes them for one glyph.

Limits: Light strokes stay ~+6 units and Extrabold ~-7 (lowercase) / -16
(capitals): BDO's lightest and heaviest drawings can't go further.

Comparing: the page opens on SK Sans at weight 400 and picks the matching Neue
Montreal file (300 Light, 400 Regular, 600 Semibold, 800 Extrabold; NM has no
500/700/900). "Compare with Neue Montreal" shows a 64px display row and 16/14px
body side by side. "Glyphs" lists every glyph one per row, with two pickable
fonts (ours, BDO, any reference) scaled to the same cap height, plus an
overlay. Measurements compare proportions relative to each font's cap height.

Preview note: `base/` also holds statics at the preset's design weights
(355, 469, 638, 765, 890), so the preset previews exactly; other custom maps
use the nearest ready-made weight. The
downloaded variable font is exact.

Everything is applied to BDO's three weight masters (300 / 400 / 900) and
rebuilt into a new variable font, so all weights stay smooth. An unchanged
rebuild renders pixel-identical to the original.

## Reference fonts

Drop font files on the page: they're kept in that browser only (IndexedDB).
Or put them in `public/font-lab/reference/` with a `manifest.json` listing the
file names. That folder is git-ignored: reference fonts are licensed to you,
not to the repo.

## Export

"Download variable font" gives `<Name>-VF.ttf`, `<Name>-VF.woff2` and the
settings JSON. The same build from the command line:

```bash
python3 public/font-lab/fontlab.py settings.json out.woff2
```

(needs `pip install fonttools brotli`; `--prepare` regenerates `base/`.)

## License

The output is a modified BDO Grotesk, so it stays under the SIL OFL 1.1: free
to use on the site and to rename, not to sell on its own, and the copyright
notice is kept (the engine adds "Based on BDO Grotesk" to it).
