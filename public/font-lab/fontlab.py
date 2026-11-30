"""Font Lab engine: tune BDO Grotesk (SIL OFL 1.1) into our own variable font.

Runs in the browser (Pyodide) and from the command line:

    python public/font-lab/fontlab.py --prepare            # once: base/ snapshots
    python public/font-lab/fontlab.py settings.json out.woff2

Every change is applied to the three weight masters of BDO Grotesk
(300 / 400 / 900), and the masters are rebuilt into a new variable font,
so the result interpolates exactly like the original.

Settings (all optional):
    family        new family name (the OFL lets us rename and ship it)
    width         horizontal scale in percent (100 = unchanged)
    tracking      extra space per glyph, font units (1000 per em)
    xheight       lowercase height in percent (100 = unchanged); ascenders
                  and descenders keep their height
    alternates    list of OpenType stylistic features to make default,
                  e.g. ["ss01", "ss04"]
    width_lc      extra horizontal scale for lowercase + accents, percent
    width_uc      extra horizontal scale for everything else (caps, figures,
                  punctuation), percent. Both multiply `width`.
    ascender      lowercase ascender height (b d f h k l), percent of BDO's;
                  the part between the x-height and the ascender is re-mapped
    descender     lowercase descender depth (g j p q y), percent of BDO's
    xheight_masters {"300": pct, "400": pct, "900": pct}: lowercase height per
                  weight master (overrides `xheight` there), so the x-height
                  can stay flat across weights instead of growing with them
    tracking_masters {"300": units, ...}: letter spacing per weight master
                  (overrides `tracking` there); BDO's heavy weights are already
                  tighter, so a flat value over-tightens them
    cap_height    target cap height in font units (BDO's is 729); scales the
                  whole design uniformly, keeping the 1000-unit em
    space         word-space width, percent of BDO's
    width_fig     extra horizontal scale for figures 0-9 (and their
                  variants), percent; multiplies `width`
    <key>_masters  for width_lc, width_uc, width_fig and space too: a
                  {"300": v, "400": v, "900": v} per-weight version
    extra_masters  design weights to add as masters, e.g. [359, 649, 898]
    overshoot_lc / overshoot_uc
                  how far round letters poke past the lines (x-height,
                  cap height, baseline), percent of BDO's
    cap_weight    make capitals (A-Z and accented) heavier than lowercase:
                  their outlines come from BDO this many design-weight units
                  heavier (per weight: cap_weight_masters)
    round_lc / round_uc
                  extra width for round letters (b c d e o p q / C G O Q
                  and their accented forms), percent
    stem_x / stem_y
                  anisotropic weight, in design-weight units: every outline
                  takes its left-right positions from BDO this much heavier
                  (stem_x: vertical stems) and its up-down positions from BDO
                  this much heavier (stem_y: crossbars, tops and bottoms of
                  bowls). Negative = lighter. Per weight: *_masters
    width_n       extra width for the n-shaped letters h m n u (+ accents)
    square_dots   true: dots that are taller than wide (BDO's i and j) become
                  square; the gap to the stem stays
    glyph_edits   {glyph name: [[point index, dx, dy], ...]}: hand edits from
                  the glyph editor, in final font units, added to every
                  weight after all other changes
    round_space_lc / round_space_uc
                  extra side space per side for those round letters, units
    weight_map    [[user, design], ...] for the weight axis, e.g. to move
                  "Regular" (400) to a lighter design weight. Must start at
                  [300, 300]; the 300 master becomes the axis default.
"""

import io
import json
import sys

from fontTools.designspaceLib import AxisDescriptor, DesignSpaceDocument, InstanceDescriptor, SourceDescriptor
from fontTools.otlLib.builder import buildStatTable
from fontTools.ttLib import TTFont
from fontTools.varLib import build as build_vf
from fontTools.varLib.instancer import instantiateVariableFont

MASTERS = [300, 400, 900]
DEFAULT_WEIGHT = 400
# BDO Grotesk's avar curve, written as a user -> design map.
AXIS_MAP = [(300, 300), (400, 400), (500, 480), (600, 600), (700, 700), (800, 800), (900, 900)]
INSTANCES = [(300, "Light"), (400, "Regular"), (500, "Medium"), (600, "DemiBold"),
             (700, "Bold"), (800, "ExtraBold"), (900, "Black")]
CLOSURE_FEATURES = {"ccmp", "locl", "liga", "dlig", "salt", "ss01", "ss02", "ss03",
                    "ss04", "ss05", "ss06", "ss07"}

DEFAULTS = {"family": "SK Sans", "width": 100, "tracking": 0, "xheight": 100, "alternates": [],
            "width_lc": 100, "width_uc": 100, "ascender": 100, "descender": 100, "weight_map": None,
            "xheight_masters": None, "tracking_masters": None,
            "cap_height": None, "space": 100, "width_fig": None, "extra_masters": None,
            "overshoot_lc": 100, "overshoot_uc": 100, "cap_weight": 0, "round_lc": 100, "round_uc": 100,
            "round_space_lc": 0, "round_space_uc": 0, "stem_x": 0, "stem_y": 0, "width_n": 100,
            "glyph_edits": None, "square_dots": False}


# ---------------------------------------------------------------- helpers

def _subtables(lookup):
    for st in lookup.SubTable:
        yield st.ExtSubTable if lookup.LookupType in (7, 9) else st


def _single_subst_maps(font, features):
    """{glyph: replacement} for every single substitution under `features`."""
    gsub = font["GSUB"].table
    lookups = set()
    for fr in gsub.FeatureList.FeatureRecord:
        if fr.FeatureTag in features:
            lookups.update(fr.Feature.LookupListIndex)
    out = {}
    for i in sorted(lookups):
        for st in _subtables(gsub.LookupList.Lookup[i]):
            if hasattr(st, "mapping"):
                out.update(st.mapping)
    return out


def _gsub_outputs(font, features):
    """Every glyph a substitution under `features` can produce, keyed by input."""
    gsub = font["GSUB"].table
    lookups = set()
    for fr in gsub.FeatureList.FeatureRecord:
        if fr.FeatureTag in features:
            lookups.update(fr.Feature.LookupListIndex)
    edges = []
    for i in sorted(lookups):
        for st in _subtables(gsub.LookupList.Lookup[i]):
            if hasattr(st, "mapping"):                       # single
                edges += [((a,), b) for a, b in st.mapping.items()]
            if hasattr(st, "alternates"):                    # alternate
                edges += [((a,), b) for a, bs in st.alternates.items() for b in bs]
            if hasattr(st, "ligatures"):                     # ligature
                for first, ligs in st.ligatures.items():
                    edges += [((first, *l.Component), l.LigGlyph) for l in ligs]
            if hasattr(st, "multiple"):                      # multiple (ccmp i -> idotless dot)
                edges += [((a,), b) for a, bs in st.multiple.items() for b in bs]
    return edges


def lowercase_set(font, extra_subs=None):
    """Glyphs that should follow the lowercase (x-height) transform."""
    cmap = font.getBestCmap()
    lc = {g for cp, g in cmap.items() if chr(cp).islower()}
    edges = _gsub_outputs(font, CLOSURE_FEATURES) + [((a,), b) for a, b in (extra_subs or {}).items()]
    changed = True
    while changed:
        changed = False
        for inputs, out in edges:
            if out not in lc and inputs[0] in lc and all(g in lc for g in inputs):
                lc.add(out)
                changed = True
    # Accents and the dot are drawn separately and positioned on top.
    marks = _mark_glyphs(font)
    return {g for g in lc if g not in marks and g not in ("dotaccent", "dotaccentcomb")}


ROUND_LC, ROUND_UC, N_SHAPES = set("bcdeopq"), set("CGOQ"), set("hmnu")


def _letter_sets(font):
    """Glyph names by base letter (accents stripped), for the round-letter
    and capital groups."""
    import unicodedata
    out = {}
    for cp, g in font.getBestCmap().items():
        ch = unicodedata.normalize("NFD", chr(cp))[0]
        out.setdefault(ch, set()).add(g)
    return out


def uppercase_set(font):
    import unicodedata
    return {g for cp, g in font.getBestCmap().items()
            if unicodedata.normalize("NFD", chr(cp))[0].isupper()}


def _mark_glyphs(font):
    cd = font["GDEF"].table.GlyphClassDef.classDefs
    return {g for g, c in cd.items() if c == 3}


# ---------------------------------------------------------------- transform one static master

def _overshoot(font, s, lc, xtop, band=30):
    """Push the bits of round letters that poke past a line further out (or
    pull them in): points within `band` units outside the baseline, the
    x-height (lowercase) or the cap height (the rest)."""
    klc, kuc = s["overshoot_lc"] / 100.0, s["overshoot_uc"] / 100.0
    if klc == 1 and kuc == 1:
        return
    glyf = font["glyf"]
    cmap = font.getBestCmap()
    # this master's own lines (BDO's x-height varies by weight)
    xtop = max(y for _, y in glyf[cmap[ord("x")]].coordinates)
    cap = max(y for _, y in glyf[cmap[ord("H")]].coordinates)
    for name in font.getGlyphOrder():
        g = glyf[name]
        if g.isComposite() or g.numberOfContours <= 0:
            continue
        is_lc = name in lc
        k, top = (klc, xtop) if is_lc else (kuc, cap)
        if k == 1:
            continue
        c = g.coordinates
        for i, (x, y) in enumerate(c):
            if top < y <= top + band:
                c[i] = (x, round(top + (y - top) * k))
            elif -band <= y < 0:
                c[i] = (x, round(y * k))


def _per_master(s, key, flat, weight):
    """A per-master setting at design `weight`, linear between the 300 / 400 /
    900 masters (how the variable font itself interpolates)."""
    per = s.get(key) or {}
    if not per or weight is None:
        return float(flat)
    pts = sorted((int(k), float(v)) for k, v in per.items())
    if weight <= pts[0][0]:
        return pts[0][1]
    for (w0, v0), (w1, v1) in zip(pts, pts[1:]):
        if weight <= w1:
            return v0 + (v1 - v0) * (weight - w0) / (w1 - w0)
    return pts[-1][1]


def transform_master(font, s, lc, xh, asc, weight=None):
    base = s["width"] / 100.0
    sy = _per_master(s, "xheight_masters", s["xheight"], weight) / 100.0
    t = round(_per_master(s, "tracking_masters", s["tracking"], weight))
    glyf, hmtx = font["glyf"], font["hmtx"]
    marks = _mark_glyphs(font)
    order = font.getGlyphOrder()
    sx_lc = base * _per_master(s, "width_lc_masters", s["width_lc"], weight) / 100.0
    sx_uc = base * _per_master(s, "width_uc_masters", s["width_uc"], weight) / 100.0
    sx = (sx_lc + sx_uc) / 2.0  # kerning: pairs mix cases, use the mean

    figs = {n for n in order if n.split(".")[0] in
            ("zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine")}
    sx_fig = (base * _per_master(s, "width_fig_masters", s["width_fig"], weight) / 100.0
              if s.get("width_fig") else sx_uc)

    k_rlc = _per_master(s, "round_lc_masters", s["round_lc"], weight) / 100.0
    k_ruc = _per_master(s, "round_uc_masters", s["round_uc"], weight) / 100.0

    def gsx(name):  # horizontal scale: lowercase + marks, figures, the rest; rounds extra
        if name in lc or name in marks:
            return sx_lc * (k_rlc if name in r_lc else k_n if name in r_n else 1)
        if name in figs:
            return sx_fig
        return sx_uc * (k_ruc if name in r_uc else 1)

    # Spaces keep their width: tightening letters must not shrink word gaps.
    spaces = {g for cp, g in font.getBestCmap().items() if chr(cp).isspace()}
    letters = _letter_sets(font)
    r_lc = {g for c in ROUND_LC for g in letters.get(c, ())}
    r_uc = {g for c in ROUND_UC for g in letters.get(c, ())}
    r_n = {g for c in N_SHAPES for g in letters.get(c, ())}
    k_n = _per_master(s, "width_n_masters", s["width_n"], weight) / 100.0
    rs_lc = _per_master(s, "round_space_lc_masters", s["round_space_lc"], weight)
    rs_uc = _per_master(s, "round_space_uc_masters", s["round_space_uc"], weight)

    def tg(name):  # total extra advance for a glyph: tracking + round-letter space
        return t + 2 * (rs_lc if name in r_lc else rs_uc if name in r_uc else 0)

    def shift(name):  # how far a glyph's outline moves right for tracking
        return 0 if name in marks or name in spaces or hmtx[name][0] == 0 else tg(name) / 2.0

    asc_new = asc * s["ascender"] / 100.0
    dsc = s["descender"] / 100.0

    def fy(y):  # lowercase vertical map: x-height, ascender and descender zones
        if y < 0:
            return y * dsc
        if y <= xh:
            return y * sy
        if y < asc:
            return xh * sy + (y - xh) * (asc_new - xh * sy) / (asc - xh)
        return y + (asc_new - asc)

    lift = xh * (sy - 1)  # how far marks above a lowercase letter move up

    for name in order:
        g = glyf[name]
        if g.isComposite():
            in_lc = name in lc
            for c in g.components:
                c.x = round(c.x * gsx(name) + shift(name) - shift(c.glyphName))
                if in_lc and c.glyphName not in lc:
                    cg = glyf[c.glyphName]
                    if getattr(cg, "yMin", 0) + c.y > xh * 0.5:
                        c.y = round(c.y + lift)
        elif g.numberOfContours > 0:
            coords = g.coordinates
            dx = shift(name)
            is_lc = name in lc
            k = gsx(name)
            for i, (x, y) in enumerate(coords):
                coords[i] = (round(x * k + dx), round(fy(y)) if is_lc else y)

    _overshoot(font, s, lc, xh * sy)

    for name in order:
        g = glyf[name]
        g.recalcBounds(glyf)
        adv, _ = hmtx[name]
        if adv:
            adv = round(adv * gsx(name)) + (0 if name in marks or name in spaces else round(tg(name)))
            if name in spaces:
                adv = round(adv * _per_master(s, "space_masters", s["space"], weight) / 100.0)
        hmtx[name] = (max(adv, 0), getattr(g, "xMin", 0))

    # GPOS: kerning scales with width; anchors follow their glyph.
    gpos = font["GPOS"].table
    for lookup in gpos.LookupList.Lookup:
        for st in _subtables(lookup):
            kind = type(st).__name__
            if kind == "PairPos":
                for vr in _pair_values(st):
                    for attr in ("XAdvance", "XPlacement"):
                        if hasattr(vr, attr):
                            setattr(vr, attr, round(getattr(vr, attr) * sx))
            elif kind == "MarkBasePos":
                bases = st.BaseCoverage.glyphs
                for gname, rec in zip(bases, st.BaseArray.BaseRecord):
                    for a in rec.BaseAnchor:
                        if a is None:
                            continue
                        a.XCoordinate = round(a.XCoordinate * gsx(gname) + shift(gname))
                        if gname in lc and a.YCoordinate > xh * 0.5:
                            a.YCoordinate = round(a.YCoordinate + lift)
                for gname, rec in zip(st.MarkCoverage.glyphs, st.MarkArray.MarkRecord):
                    rec.MarkAnchor.XCoordinate = round(rec.MarkAnchor.XCoordinate * gsx(gname) + shift(gname))

    os2 = font["OS/2"]
    os2.sxHeight = round(os2.sxHeight * sy)
    widths = [hmtx[n][0] for n in order if hmtx[n][0] > 0]
    os2.xAvgCharWidth = round(sum(widths) / len(widths))

    if s["alternates"]:
        swap = _single_subst_maps(font, set(s["alternates"]))
        for table in font["cmap"].tables:
            for cp, g in list(table.cmap.items()):
                if g in swap:
                    table.cmap[cp] = swap[g]


def _pair_values(st):
    if st.Format == 1:
        for ps in st.PairSet:
            for rec in ps.PairValueRecord:
                for vr in (rec.Value1, rec.Value2):
                    if vr is not None:
                        yield vr
    else:
        for c1 in st.Class1Record:
            for c2 in c1.Class2Record:
                for vr in (c2.Value1, c2.Value2):
                    if vr is not None:
                        yield vr


def _mix(font, names, fx, fy):
    """Anisotropic interpolation: each glyph in `names` takes its x positions
    and advance width from `fx` and its y positions from `fy` (both static
    BDO weights with the same point structure)."""
    import copy
    if fx is None or fy is None:
        return
    gx, gy, out = fx["glyf"], fy["glyf"], font["glyf"]
    for n in names:
        if n not in gx.glyphs:
            continue
        a, b = gx[n], gy[n]
        g = copy.deepcopy(a)
        if g.isComposite():
            for c, cy in zip(g.components, b.components):
                c.y = cy.y
        elif g.numberOfContours > 0:
            ys = b.coordinates
            for i, (x, _) in enumerate(g.coordinates):
                g.coordinates[i] = (x, ys[i][1])
        out[n] = g
        font["hmtx"][n] = fx["hmtx"][n]


def _dot_contours(font):
    """{glyph: {contour index}} for dots that are taller than wide (BDO's
    i and j dots are 102 x 140). Decided once, on the Regular master, so
    every weight changes the same contours. A dot here: a small 4-point
    rectangle, no curves, 5-60% taller than wide."""
    glyf = font["glyf"]
    cap = font["OS/2"].sCapHeight or 700
    out = {}
    # only real dots: i, j and the dot/dieresis accents (quotes and # are also
    # small tall rectangles and must stay as they are)
    is_dot_glyph = lambda n: n.split(".")[0] in ("i", "j", "dieresis", "dotaccent", "dotbelowcomb",
                                                  "dieresiscomb", "dotaccentcomb", "uni0307", "uni0308", "uni0323") \
        or "dieresis" in n or "dotaccent" in n
    for name in font.getGlyphOrder():
        g = glyf[name]
        if not is_dot_glyph(name) or g.isComposite() or g.numberOfContours <= 0:
            continue
        coords, flags, start = g.coordinates, g.flags, 0
        for k, e in enumerate(g.endPtsOfContours):
            c = list(range(start, e + 1)); start = e + 1
            if len(c) != 4 or any(not (flags[i] & 1) for i in c):
                continue
            xs = [coords[i][0] for i in c]; ys = [coords[i][1] for i in c]
            w, h = max(xs) - min(xs), max(ys) - min(ys)
            if 0 < w < cap / 3 and 1.05 < h / w < 1.6:
                out.setdefault(name, set()).add(k)
    return out


def _square_dots(font, dots):
    """Make those dots square: the top comes down to bottom + width, so the
    gap between the dot and the stem stays the same."""
    glyf = font["glyf"]
    for name, which in dots.items():
        g = glyf[name]
        if g.isComposite() or g.numberOfContours <= 0:
            continue
        coords, start = g.coordinates, 0
        for k, e in enumerate(g.endPtsOfContours):
            c = list(range(start, e + 1)); start = e + 1
            if k not in which or len(c) != 4:
                continue
            xs = [coords[i][0] for i in c]; ys = [coords[i][1] for i in c]
            bottom, top, w = min(ys), max(ys), max(xs) - min(xs)
            for i in c:
                if coords[i][1] == top:
                    coords[i] = (coords[i][0], bottom + w)
        g.recalcBounds(glyf)


def _apply_edits(font, edits):
    """Hand edits from the glyph editor, applied in order. Each glyph has a
    list of ops; point indices refer to the outline as it is after the ops
    before it:
        ["m", i, dx, dy]   move point i        (old form [i, dx, dy] too)
        ["sh", dx]         shift the whole outline sideways
        ["adv", d]         change the advance width
        ["del", i]         delete point i
        ["ins", i, t]      add an on-curve point: i = the curve's control
                           point (splits the curve at t) or the start point
                           of a straight line
        ["insc", i, t]     add a curve handle on the straight line from i
    The same ops run on every weight master, so they stay compatible."""
    if not edits:
        return
    from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
    glyf, hmtx = font["glyf"], font["hmtx"]
    lerp = lambda a, b, t: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    for name, ops in edits.items():
        if name not in glyf.glyphs:
            continue
        g = glyf[name]
        adv = hmtx[name][0]
        if g.isComposite() or g.numberOfContours <= 0:
            for op in ops:
                if op and op[0] == "adv":
                    adv += op[1]
            hmtx[name] = (max(0, round(adv)), hmtx[name][1])
            continue
        conts, start = [], 0
        for e in g.endPtsOfContours:
            conts.append([[g.coordinates[i][0], g.coordinates[i][1], g.flags[i] & 1] for i in range(start, e + 1)])
            start = e + 1

        def find(i):  # flat index -> (contour, local index)
            for c in conts:
                if i < len(c):
                    return c, i
                i -= len(c)
            return None, None

        for op in ops:
            if not op:
                continue
            if not isinstance(op[0], str):
                op = ["m"] + list(op)
            k = op[0]
            if k == "m":
                c, j = find(int(op[1]))
                if c is not None:
                    c[j][0] += op[2]; c[j][1] += op[3]
            elif k == "sh":
                for c in conts:
                    for p in c:
                        p[0] += op[1]
            elif k == "adv":
                adv += op[1]
            elif k == "del":
                c, j = find(int(op[1]))
                if c is not None and len(c) > 3:
                    del c[j]
            elif k in ("ins", "insc"):
                c, j = find(int(op[1]))
                if c is None:
                    continue
                t = min(0.95, max(0.05, float(op[2])))
                n = len(c)
                cur, prv, nxt = c[j], c[(j - 1) % n], c[(j + 1) % n]
                if cur[2]:  # straight line cur -> nxt
                    if not nxt[2]:
                        continue
                    c.insert(j + 1, lerp(cur, nxt, t) + [1 if k == "ins" else 0])
                elif k == "ins":  # curve with control point cur
                    p0 = prv if prv[2] else lerp(prv, cur, 0.5)
                    p2 = nxt if nxt[2] else lerp(cur, nxt, 0.5)
                    c1, c2 = lerp(p0, cur, t), lerp(cur, p2, t)
                    new = ([] if prv[2] else [p0[:2] + [1]]) + [c1 + [0], lerp(c1, c2, t) + [1], c2 + [0]] \
                        + ([] if nxt[2] else [p2[:2] + [1]])
                    c[j:j + 1] = new
        conts = [c for c in conts if len(c) >= 2]
        flat = [p for c in conts for p in c]
        g.coordinates = GlyphCoordinates([(round(p[0]), round(p[1])) for p in flat])
        g.flags = bytearray(1 if p[2] else 0 for p in flat)
        ends, n = [], -1
        for c in conts:
            n += len(c); ends.append(n)
        g.endPtsOfContours = ends
        g.numberOfContours = len(ends)
        g.recalcBounds(glyf)
        hmtx[name] = (max(0, round(adv)), getattr(g, "xMin", 0))


def glyph_outline(data, char):
    """Points of one glyph for the editor: name, advance and contours as
    [[x, y, on_curve], ...] (TrueType quadratic outline)."""
    f = TTFont(io.BytesIO(bytes(data)))
    name = f.getBestCmap().get(ord(char))
    if not name:
        return None
    g = f["glyf"][name]
    out = {"name": name, "advance": f["hmtx"][name][0], "composite": g.isComposite(), "contours": []}
    if g.isComposite():
        return out
    if g.numberOfContours > 0:
        coords, ends, flags = g.coordinates, g.endPtsOfContours, g.flags
        start = 0
        for e in ends:
            out["contours"].append([[coords[i][0], coords[i][1], bool(flags[i] & 1), i] for i in range(start, e + 1)])
            start = e + 1
    return out


def _scale_design(font, k):
    """Scale every outline, metric, kern and anchor by k but keep the
    1000-unit em: the letters get smaller inside the same em box."""
    from fontTools.ttLib.scaleUpem import scale_upem
    upem = font["head"].unitsPerEm
    scale_upem(font, round(upem * k))
    font["head"].unitsPerEm = upem


# ---------------------------------------------------------------- names

def rename(font, family):
    ps = "".join(ch for ch in family if ch.isalnum())
    name = font["name"]
    for rec in list(name.names):
        if rec.nameID in (1, 3, 4, 6, 16, 17, 21, 22, 25):
            name.removeNames(nameID=rec.nameID)
    name.setName(family, 1, 3, 1, 0x409)
    name.setName("Regular", 2, 3, 1, 0x409)
    name.setName(f"{family} Regular", 4, 3, 1, 0x409)
    name.setName(f"{ps}-Regular", 6, 3, 1, 0x409)
    name.setName(f"1.000;{ps}", 3, 3, 1, 0x409)
    name.setName(ps, 25, 3, 1, 0x409)
    old = name.getDebugName(0) or ""
    if "Based on BDO Grotesk" not in old:
        name.removeNames(nameID=0)
        name.setName(old + " Based on BDO Grotesk by Lokal Container (SIL OFL 1.1).", 0, 3, 1, 0x409)


# ---------------------------------------------------------------- public API

def _extract_rule(vf):
    """BDO swaps a few glyphs (a, N, a-accents) from weight 600 up. Pull that
    rule out so every master has the same features, and re-add it on build."""
    gsub = vf["GSUB"].table
    fv = getattr(gsub, "FeatureVariations", None)
    rule = None
    if fv:
        rec = fv.FeatureVariationRecord[0]
        cond = rec.ConditionSet.ConditionTable[0]
        subs = {}
        for sr in rec.FeatureTableSubstitution.SubstitutionRecord:
            for i in sr.Feature.LookupListIndex:
                for st in _subtables(gsub.LookupList.Lookup[i]):
                    subs.update(st.mapping)
        # normalized 0.4 on the 400-900 side = weight 600
        rule = {"min": round(DEFAULT_WEIGHT + cond.FilterRangeMinValue * (900 - DEFAULT_WEIGHT)), "subs": subs}
        gsub.FeatureVariations = None
        gsub.Version = 0x00010000
    return rule


PREVIEW_WEIGHTS = [300, 400, 500, 600, 700, 800, 900]
# Extra statics at the design weights the Neue Montreal preset maps the named
# weights to, so its preview is exact instead of the nearest 100-step.
EXTRA_WEIGHTS = [355, 469, 638, 765, 890]


def prepare(vf_path, out_dir):
    """One-time: write a static font per preview weight + the swap rule, so the
    browser tool starts instantly instead of slicing the variable font itself."""
    import os
    os.makedirs(out_dir, exist_ok=True)
    data = open(vf_path, "rb").read()
    rule = None
    for w in PREVIEW_WEIGHTS + EXTRA_WEIGHTS:
        vf = TTFont(io.BytesIO(data))
        rule = _extract_rule(vf)
        static = instantiateVariableFont(vf, {"wght": w}, inplace=False, updateFontNames=False)
        static.save(os.path.join(out_dir, f"wght-{w}.ttf"))
    json.dump(rule, open(os.path.join(out_dir, "rule.json"), "w"))


def load_prepared(out_dir):
    import os
    m = {w: open(os.path.join(out_dir, f"wght-{w}.ttf"), "rb").read()
         for w in PREVIEW_WEIGHTS + EXTRA_WEIGHTS if os.path.exists(os.path.join(out_dir, f"wght-{w}.ttf"))}
    m["rule"] = json.load(open(os.path.join(out_dir, "rule.json")))
    vf = os.path.join(os.path.dirname(out_dir), "BDOGrotesk-VF-balanced.ttf")
    m["vf"] = open(vf, "rb").read() if os.path.exists(vf) else None
    return m


def load_masters(vf_bytes):
    """Split the variable font into its three static weight masters (bytes)
    plus the weight-dependent glyph-swap rule."""
    out = {"rule": None}
    for w in MASTERS:
        vf = TTFont(io.BytesIO(vf_bytes))
        out["rule"] = _extract_rule(vf)
        static = instantiateVariableFont(vf, {"wght": w}, inplace=False, updateFontNames=False)
        buf = io.BytesIO()
        static.save(buf)
        out[w] = buf.getvalue()
    return out


def _ensure_master(masters, d):
    """A static of BDO at design weight d: prepared file, or sliced from the
    variable font (cached in `masters`)."""
    if d not in masters and masters.get("vf"):
        vf = TTFont(io.BytesIO(masters["vf"]))
        _extract_rule(vf)
        st = instantiateVariableFont(vf, {"wght": d}, inplace=False, updateFontNames=False)
        buf = io.BytesIO(); st.save(buf); masters[d] = buf.getvalue()
    return d in masters


def build(masters, settings, static_weight=None):
    """Apply `settings` and return font bytes.

    static_weight=None -> full variable font (300-900).
    static_weight=400  -> just that master as a static font (fast preview).
    """
    s = {**DEFAULTS, **(settings or {})}
    rule = masters.get("rule")
    if static_weight and s["weight_map"]:
        # Preview: the user weight sits at another design weight. Use the
        # nearest prepared static (100-unit steps) as the approximation; the
        # exported variable font is exact.
        d = dict(tuple(p) for p in s["weight_map"]).get(static_weight, static_weight)
        _ensure_master(masters, d)  # exact: slice BDO's variable font there
        static_weight = d if d in masters else min((w for w in masters if isinstance(w, int)), key=lambda w: abs(w - d))
    # Extra masters (e.g. at the design weights matched to Neue Montreal's
    # Regular / Semibold / Extrabold) let per-weight values hit each one
    # exactly instead of interpolating between 300 / 400 / 900.
    master_list = sorted(set(MASTERS) | {int(x) for x in (s.get("extra_masters") or [])})
    for w in master_list:
        _ensure_master(masters, w)
    weights = [static_weight] if static_weight else master_list
    fonts = {w: TTFont(io.BytesIO(masters[w])) for w in set(weights) | {DEFAULT_WEIGHT}}
    ref = fonts[DEFAULT_WEIGHT]
    lc = lowercase_set(ref, rule["subs"] if rule else {})
    xh = ref["OS/2"].sxHeight
    asc = max(getattr(ref["glyf"][g], "yMax", 0) for g in ("b", "d", "h", "k", "l") if g in ref["glyf"])

    caps = uppercase_set(ref) - lowercase_set(ref)
    dots = _dot_contours(ref) if s.get("square_dots") else None
    everything = set(ref.getGlyphOrder())
    parsed = {}

    def src(dw):  # BDO at design weight dw (300-900), parsed once per build
        dw = int(min(900, max(300, round(dw))))
        if dw not in parsed and _ensure_master(masters, dw):
            parsed[dw] = TTFont(io.BytesIO(masters[dw]))
        return parsed.get(dw)

    for w in weights:
        dx = _per_master(s, "stem_x_masters", s["stem_x"], w)
        dy = _per_master(s, "stem_y_masters", s["stem_y"], w)
        cw = _per_master(s, "cap_weight_masters", s["cap_weight"], w)
        if dx or dy:
            _mix(fonts[w], everything - caps, src(w + dx), src(w + dy))
        if cw or dx or dy:
            _mix(fonts[w], caps, src(w + cw + dx), src(w + cw + dy))
        transform_master(fonts[w], s, lc, xh, asc, w)
        if s.get("cap_height"):
            _scale_design(fonts[w], s["cap_height"] / float(fonts[w]["OS/2"].sCapHeight or 729))
        if dots:
            _square_dots(fonts[w], dots)
        _apply_edits(fonts[w], s.get("glyph_edits"))
        rename(fonts[w], s["family"])

    if static_weight:
        if rule and static_weight >= rule["min"]:  # mimic the heavy-weight swap
            for table in fonts[static_weight]["cmap"].tables:
                for cp, g in list(table.cmap.items()):
                    if g in rule["subs"]:
                        table.cmap[cp] = rule["subs"][g]
        buf = io.BytesIO()
        fonts[static_weight].save(buf)
        return buf.getvalue()

    amap = [tuple(p) for p in s["weight_map"]] if s["weight_map"] else AXIS_MAP
    design = dict(amap)
    # The axis default must sit on a master. With BDO's own map that's the 400
    # master; with a custom map (Regular moved off design 400) it's the 300 one.
    default_user = 400 if design.get(400) == 400 else 300
    ds = DesignSpaceDocument()
    ax = AxisDescriptor()
    ax.tag, ax.name, ax.minimum, ax.default, ax.maximum = "wght", "Weight", 300, default_user, 900
    ax.map = amap
    ds.addAxis(ax)
    for w in master_list:
        src = SourceDescriptor()
        src.font = fonts[w]
        src.location = {"Weight": w}  # masters sit at their BDO design weight
        src.name = f"master{w}"
        ds.addSource(src)
    if rule:
        from fontTools.designspaceLib import RuleDescriptor
        r = RuleDescriptor()
        r.name = "heavy-alternates"
        # the swap is a design-space event (BDO's design 600), whatever the map
        r.conditionSets = [[{"name": "Weight", "minimum": dict(AXIS_MAP)[rule["min"]], "maximum": 900}]]
        r.subs = list(rule["subs"].items())
        ds.addRule(r)
    for w, label in INSTANCES:
        inst = InstanceDescriptor()
        inst.familyName, inst.styleName = s["family"], label
        inst.designLocation = {"Weight": design[w]}
        ds.addInstance(inst)
    vf, _, _ = build_vf(ds, optimize=False)
    buildStatTable(vf, [{"tag": "wght", "name": "Weight", "values": [
        {"value": w, "name": label, **({"flags": 0x2} if w == 400 else {})} for w, label in INSTANCES]}])
    buf = io.BytesIO()
    vf.save(buf)
    return buf.getvalue()


if __name__ == "__main__":
    import os
    here = os.path.dirname(os.path.abspath(__file__))
    base_dir = os.path.join(here, "base")
    if len(sys.argv) > 1 and sys.argv[1] == "--prepare":
        prepare(os.path.join(here, "BDOGrotesk-VF-balanced.ttf"), base_dir)
        print("prepared", base_dir)
        sys.exit()
    settings = json.load(open(sys.argv[1])) if len(sys.argv) > 1 else {}
    out = sys.argv[2] if len(sys.argv) > 2 else "tuned.ttf"
    data = build(load_prepared(base_dir), settings)
    if out.endswith(".woff2"):
        f = TTFont(io.BytesIO(data))
        f.flavor = "woff2"
        f.save(out)
    else:
        open(out, "wb").write(data)
    print("wrote", out)


class _FlatPen:
    """Collects a glyph's outline as straight segments (curves flattened)."""
    def __init__(self, gs):
        from fontTools.pens.basePen import BasePen
        segs = self.segs = []

        class P(BasePen):
            def _moveTo(self, p): self.start = self.last = p
            def _lineTo(self, p): segs.append((self.last, p)); self.last = p
            def _curveToOne(self, p1, p2, p3):
                p0 = self.last
                for i in range(1, 17):
                    t = i / 16.0; u = 1 - t
                    q = (u**3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0],
                         u**3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1])
                    segs.append((self.last, q)); self.last = q
            def _closePath(self):
                if self.last != self.start: segs.append((self.last, self.start))
            _endPath = _closePath
        self.pen = P(gs)


def _runs(gs, glyph, axis, at, lo=None, hi=None, step=None):
    """Black runs [(start, end)] where a straight line crosses a glyph: axis
    "x" = horizontal line at height `at`, "y" = vertical line at x = `at`.
    Exact: intersects the outline segments (even-odd pairing)."""
    fp = _FlatPen(gs)
    gs[glyph].draw(fp.pen)
    hits = []
    for (x0, y0), (x1, y1) in fp.segs:
        a0, a1, b0, b1 = (y0, y1, x0, x1) if axis == "x" else (x0, x1, y0, y1)
        if (a0 <= at < a1) or (a1 <= at < a0):
            hits.append(b0 + (at - a0) * (b1 - b0) / (a1 - a0))
    hits.sort()
    return [(hits[i], hits[i + 1]) for i in range(0, len(hits) - 1, 2)]


# How often each letter appears in English text (%): running text is mostly
# e t a o i n s h r, so this predicts line length better than a plain a-z average.
_FREQ = dict(e=12.7, t=9.06, a=8.17, o=7.51, i=6.97, n=6.75, s=6.33, h=6.09, r=5.99, d=4.25, l=4.03, c=2.78, u=2.76,
             m=2.41, w=2.36, f=2.23, g=2.02, y=1.97, p=1.93, b=1.29, v=0.98, k=0.77, j=0.15, x=0.15, q=0.10, z=0.07)


def metrics(data):
    """Exact proportions of any font file, per 1000 units (1 em). Only summary
    measurements: used to compare against a reference, never to copy it."""
    from fontTools.pens.boundsPen import BoundsPen
    f = TTFont(io.BytesIO(bytes(data)))
    k = 1000.0 / f["head"].unitsPerEm
    gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f["hmtx"]

    def g(ch):
        return cmap[ord(ch)]

    def bounds(ch):
        pen = BoundsPen(gs)
        gs[g(ch)].draw(pen)
        return pen.bounds or (0, 0, 0, 0)

    def avg(chars):
        ws = [hmtx[cmap[ord(c)]][0] for c in chars if ord(c) in cmap]
        return sum(ws) / len(ws) * k

    def adv(ch):
        return hmtx[g(ch)][0] * k

    def sides(ch):
        b = bounds(ch)
        return b[0] * k, (hmtx[g(ch)][0] - b[2]) * k

    H, x, n, o, O = bounds("H"), bounds("x"), bounds("n"), bounds("o"), bounds("O")
    xh = x[3]
    r_l = _runs(gs, g("l"), "x", xh / 2, bounds("l")[0] - 2, bounds("l")[2] + 2)
    r_H = _runs(gs, g("H"), "x", H[3] / 4, H[0] - 2, H[2] + 2)
    r_Hy = _runs(gs, g("H"), "y", (H[0] + H[2]) / 2, -2, H[3] + 2)
    r_n = _runs(gs, g("n"), "x", xh * 0.4, n[0] - 2, n[2] + 2)
    r_o = _runs(gs, g("o"), "x", xh / 2, o[0] - 2, o[2] + 2)
    r_ox = _runs(gs, g("o"), "y", (o[0] + o[2]) / 2, o[1] - 2, o[3] + 2)
    w = lambda rr, i: (rr[i][1] - rr[i][0]) * k if len(rr) > i else 0
    gap = lambda rr: (rr[1][0] - rr[0][1]) * k if len(rr) > 1 else 0
    nL, nR = sides("n")
    oL, oR = sides("o")
    HL, HR = sides("H")
    return {
        "Cap height (H)": H[3] * k,
        "Lowercase height (x)": xh * k,
        "Ascender (d)": bounds("d")[3] * k,
        "Descender (p)": -bounds("p")[1] * k,
        "Figure height (0)": bounds("0")[3] * k,
        "Overshoot (o above x)": (o[3] - xh) * k,
        "Overshoot (O above H)": (O[3] - H[3]) * k,
        "Text width (lowercase, by letter frequency)": sum(hmtx[cmap[ord(c)]][0] * f for c, f in _FREQ.items()) / sum(_FREQ.values()) * k,
        "Avg lowercase width": avg("abcdefghijklmnopqrstuvwxyz"),
        "Avg capital width": avg("ABCDEFGHIJKLMNOPQRSTUVWXYZ"),
        "Avg figure width": avg("0123456789"),
        "Word space": avg(" "),
        "Width n": adv("n"),
        "Width o": adv("o"),
        "Width H": adv("H"),
        "Width O": adv("O"),
        "Side space n (left)": nL,
        "Side space n (right)": nR,
        "Side space o": (oL + oR) / 2,
        "Side space H": (HL + HR) / 2,
        "Stem, lowercase (l)": w(r_l, 0),
        "Stem, capital (H)": w(r_H, 0),
        "Crossbar (H)": w(r_Hy, 0),
        "Contrast (crossbar / stem)": (w(r_Hy, 0) / w(r_H, 0) * 100) if w(r_H, 0) else 0,
        "Bowl, side (o)": w(r_o, 0),
        "Bowl, top (o)": w(r_ox, 1) if len(r_ox) > 1 else w(r_ox, 0),
        "Counter n (inside)": gap(r_n),
        "Counter o (inside)": gap(r_o),
    }
