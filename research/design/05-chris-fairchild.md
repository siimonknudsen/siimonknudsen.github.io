# Chris Fairchild: design analysis (favourite portfolio #2)

Pages studied: home, /work, /about, /oura-web (case study). The other case studies (/feeld, /quince,
/eventbrite) use the same template. Built on Cargo. Measured live at 1440×900 on 2026-12-01.

**In one line:** one grotesk at one weight (500), used at extreme size contrast (408px down to 10px),
with full-bleed cinematic project scenes that cross-fade as you scroll.

---

## 1. Typography

**One font, uploaded to Cargo as `custom_145921`, used at weight 500 only** (DESIGN_KNOWLEDGE logs it as
Neue Montreal; the file has no public name, so I can't confirm it from the page). The whole site is one
weight. Hierarchy is *only* size, case, tracking and opacity.

| Role | Size | Line height | Tracking | Case / colour |
|---|---|---|---|---|
| Hero name "Fairchild" | **408px** (fills 1376px edge to edge) | 0.71 | **-4.9%** | ink, each letter its own element |
| Big metric ("+42%") | 84px | 0.95 | -2.5% | ink |
| Home statement | 55px | 0.91 | -1.8% | first phrase ink, rest grey `#989898` |
| Case study statement | 42px | 0.95 | -1.9% | ink, first line indented with spaces |
| Work category words (Product · Web · Brand) | 40px | 0.75 | -4.3% | ink |
| Project name in lists / footer | 26-28px | 0.77-1.07 | -2 to -2.9% | ink |
| Nav, list rows, body | **14px** | 1.21-2.14 | **+1.4%** | ink; body copy at **40% opacity** |
| Labels ("CREATIVE DIRECTION & DESIGN", "( SCROLL )", "01") | **10px** | 1.00 | **+4 to +5%** | UPPERCASE, ink at 100 / 40 / 30% |

Observations:
- **Negative tracking scales with size:** -4.9% at 408px, about -2% at 40-84px, then **positive**
  at small sizes (+1.4% at 14px, +4-5% at 10px caps). A textbook optical tracking curve.
- **Display line heights are well below 1 (0.71-0.95).** Lines nearly touch.
- **Two-tone statements:** "Director and designer *building bespoke digital products and experiences*"
  where the first phrase is black, the rest grey. Same trick as ElevenLabs and Sana's grey emphasis.
- **Body text is small (14px) and greyed (40% opacity).** The site barely has paragraphs; the
  statements *are* the copy.
- **Brackets as decoration:** "( SCROLL )", "( Featured Projects )", "( Oura )". Tiny uppercase labels
  in parentheses are this site's signature detail.
- **Numbers as list index:** 10px "01-12" before each project row and before each service.

## 2. Visual imagery + motion of imagery

- **Home: full-bleed, edge-to-edge project scenes** (1440×900+) that **cross-fade into each other as
  you scroll** (you can see two images double-exposed mid-transition). Over each scene: the project name
  huge in the bottom-left (Oura, Quince), and a two-line description + small uppercase category on the right.
- **Every image is a styled 3D/photographic scene:** a phone resting on an upholstered chair, a laptop
  on a walnut desk, a phone at a tilt on a red surface. Warm, soft studio light, shallow depth of field.
  Work is never shown flat.
- **A small sticky "Select Work" thumbnail** (276×180) top-right of the home hero, cycling project
  images as you scroll, with a counter "1/6".
- **About: large black-and-white portrait photography** (full content width), soft and grainy.
- **Case study (Oura):** big product scenes, then a lifestyle close-up (a woman wearing the ring), then
  real UI in frosted cards over photos, then laptop/phone scenes in an asymmetric grid.
- **Work index: hover a row → the project image appears** (about 270×180) next to the cursor, and
  the row shows its tagline and category. Text list, image on demand.
- **Case-study footer:** "Next" project with its image, so you never hit a dead end.

## 3. Spacing and layout

- **Gutter about 30px** at 1440 (letters, labels and images line up at x=30).
- **Home hero:** the name fills the full width, three tiny labels sit right under it on one baseline
  (left, centre, right: role · city · "( SCROLL )").
- **Lists use thin full-width hairlines** between rows (Work index, About services), 10px index left,
  name at column 2, extra info revealed on hover.
- **About:** 42px statement on the left, a grey 14px paragraph on the right, then a full-width photo,
  then "Services" (5 numbered rows), then "Clients" and "Awards" as two plain 14px columns.
- **Case study header:** "02" index far left, 55px title, then TYPE / INDUSTRY meta in 10px caps, and
  "VIEW SITE" far right, all on one row above a full-width image.
- **Each page ends with a centred one-liner CTA** ("So, what's next?", "Let's break some eggs, together")
  with ABOUT · HELLO links under it, then a footer with Next project · Menu · Contact columns.
- **Lots of empty space above content:** About's statement starts ~100px down; the Work list starts
  ~230px down.

## 4. Animations and micro-interactions

| What | How |
|---|---|
| Page load | a full-screen loader, then content reveals (the page is blank for ~2s) |
| Headlines | **line-by-line mask reveal** (each line slides up from behind a clip) |
| Hero name | split into one element per letter; letters slide away/clip as you scroll |
| Home scenes | full-screen images cross-fade on scroll |
| Scrolling | a custom smooth-scroll container (`content-scroll-wrapper`), not the window |
| Hovers | mostly `opacity 0.2s ease` (91 uses); `transform 0.3s ease` |
| Work list | hover row → image preview + row details |
| Nav labels | page name animates letter by letter in brackets "( W O R K )" |

## What makes it feel the way it does (read)

1. One weight, extreme size range, optical tracking → typographic confidence with no effort showing.
2. Grey second halves of statements → hierarchy inside a single sentence.
3. Cinematic 3D product scenes, edge to edge → every project looks like a campaign.
4. Text lists with images on hover → the index stays clean, the images stay special.
