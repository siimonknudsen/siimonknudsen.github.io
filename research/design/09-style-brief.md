# My portfolio: the design style I want

A brief in my own words, based on the reference research of 2026-12-01 (files 00-08 in this folder,
plus the 50 hero references in `hero-references.html`). Use it to judge every new design: if a
design doesn't match this, it's wrong for me, however good it looks on its own.

North star: **Sana Labs.** Favourite portfolios: **Volander** and **Chris Fairchild.** Also:
ElevenLabs, Seed, Solvstrom, Søren Schrøder, Rehtrew, Cronicle, Marc Kuiper, plkv.works.

---

## 1. The feeling in one paragraph

Calm, confident and editorial. It should feel like a well-made product site (Sana) that happens to be
about one person, not like a template or a showreel. Black, white and grey; the only colour comes
from my work. Type and space do almost all the work. Images are big, warm and real. Motion is slow
and quiet, so you feel it before you notice it. Nothing on the page should be there just to look
designed: every element has a job, and there are few elements.

Three words: **quiet, precise, human.**

## 2. What I care about, in order

1. **Typography** (with spacing, about 80% of the beauty)
2. **Imagery and how it moves**
3. **Spacing and layout**
4. **Animation and micro-interactions** (the last 20%, supporting only)

When two things compete, the higher one wins. A page with perfect type, space and images and no
motion is already good. The reverse never is.

## 3. Typography

**What I want**
- **One family, one look.** Inter, with Inter Display at large sizes through the optical-size axis,
  the way Sana uses its own font (opsz 14 for small text, 18 for 18px, 32 for display).
- **Few sizes:** 12 (small places only) · 14 · 16 · 18 · 32 · 48, plus one fluid hero size. Hierarchy
  comes from big jumps between sizes and from grey, never from many in-between sizes.
- **Two weights:** 400 for all text, large and small. 500 only for the bold versions of 12-18px.
  No 600 or 700 anywhere. (All my favourites use one or two weights, none use bold headings.)
- **Tight tracking**, tighter as size grows: about -0.3% at 12px up to -4% on the hero. Small text is
  set tight too; I prefer dense over airy.
- **Headlines that are smaller than you'd expect** (32-48px), with one extreme moment per page at most
  (the fading name in the footer is mine).
- **Grey is the ink at lower opacity**, not a separate grey colour: light mode 72 / 56 / 40%, dark mode
  64 / 48 / 32%. Labels and metadata are grey, content is ink.
- **Two-tone sentences:** the important phrase in full ink, the rest in grey (Chris Fairchild,
  Solvstrom, ElevenLabs, Wispr Flow, Linear). Hierarchy inside one sentence, with no extra size or weight.
- **Sentence case**, short lines (headline box about 500-600px, body about 60 characters), leading 1.4
  for text, under 1.0 for display.

**Signature ideas I like**
- Logos sitting inline in a sentence, like a word (plkv.works). A way to say where I've worked inside
  the copy itself.
- Small structural text in the corners of a view: location, local time, "(Scroll)" (Vucko, Solvstrom).
- Lines that step down in opacity (Base).

## 4. Colour and surfaces

- **Monochrome.** Near-black `#0a0a0a` or white ground, ink at full strength, greys by opacity. No
  brand hue. Only status colours (the green availability dot) carry colour.
- **All colour lives in the images.** True for every one of my references.
- **Flat surfaces.** Cards, chips and logo tiles are solid tonal fills, no border, no shadow, no glow.
- **Glass only for floating chrome** (header, dropdowns, tooltips, modals): tint and blur, a small soft
  shadow, no outline.
- **Light, not decoration.** Depth comes from a soft light (the halo, a glow from above), never from
  boxes, borders or gradients painted on the page. Light enters from the top.
- Thin hairlines are allowed only inside lists (experience ledger), very light, never around things.

## 5. Imagery

- **Big:** full content width or two side by side. Images are the breathing room on the page.
- **Work shown in the world:** screens on a desk, a phone in a hand, a billboard on a wall, or graded
  video. Warm, soft, shallow-focus light. Never a flat screenshot on a grey box, never stock photos.
- **One consistent grade** across the site, so the work reads as one body of work.
- **People appear:** a black and white portrait of me (Solvstrom, Chris Fairchild, Danik Bartolini),
  real people from the projects.
- **Radius stays small:** 8px on images and cards, 4px for an image nested inside a card.

**How images move**
- One idea, used everywhere, not five. Candidates: an image preview on hover in a project list
  (Chris Fairchild), a slow zoom (Rehtrew, 0.9s ease-out), a cross-fade between scenes on scroll.
- No parallax tricks, no 3D carousels, no filmstrips.

## 6. Spacing and layout

- **Lots of space,** one clear focal point per view. When unsure, more space.
- **200px between sections** on desktop (80 on phones), owned by the page wrapper. The header floats
  and pages clear it.
- **Left-aligned, editorial** composition. My hero stays a left-aligned block; I don't want broadsheet
  or poster layouts.
- **Ledger layout for lists** (label left, content right): experience, services, clients
  (Volander, Solvstrom, Rehtrew).
- **Case studies = facts + statement + images:** short meta (role, year, client) in grey, one big
  statement, then large images, then outcomes as a few big numbers.
- **Every page ends with a way to reach me.**

**Open decisions** (the research points one way, my current site another; decide on purpose):
- Page gutter: mine is 80px, my references use 10-32px for images. Option: keep 80px for text, let
  images go wider.
- Section gaps: mine are 200px of empty space; my references get the same air from big images with
  less empty space between them.

## 7. Motion and interaction

- **Slow, soft, calm.** One house easing (Sana's `cubic-bezier(0.16, 1, 0.3, 1)` at about 0.4s for
  state changes).
- **Small reveals:** fade plus about 12px rise over 0.6s (Volander). A soft blur-in or word-by-word
  reveal for a headline is fine (Chronicle, my current hero).
- **Hovers change colour only.** No lift, no scale on buttons, no magnetic pull, no glow, no added
  shadow.
- **Page changes:** a quiet neutral-grey wipe only when the page really changes. Links to a section
  on the same page just scroll.
- **Theme switch:** a quick cross-fade, not a show.
- **Reduced motion is respected** everywhere.

## 8. The hero specifically

What I want the front-page opening to do:
- Say what I do in one confident statement, in my real words, set straight on the page (no card).
- Two-tone hierarchy inside the statement.
- A short lead and two quiet buttons (View projects, Contact).
- Soft light behind it that melts into the flat page.
- Proof close by: the companies I've worked for, shown quietly (the logo row, or logos inline in the
  text like plkv.works).
- Optional: my work visible early (Ghost, Mouthwash, Vizcom), or small info in the corners (Vucko).

What the hero is not: a giant name (that's the footer's job), a full-screen poster, a 3D showpiece,
a slider.

## 9. Who it's for and what it must do

- **Reader:** hiring managers, design leads and founders who give a portfolio about a minute.
  Second reader: other designers.
- **What they should leave with:** a product designer who takes work from research to shipped code,
  with five years across health tech, retail and adtech, and who cares about craft.
- **Proof over claims:** real projects, real outcomes, real companies. No made-up numbers, no
  buzzwords. If a fact isn't confirmed, it doesn't go on the page.
- The site itself is proof: I designed and coded it, so the detail has to hold up when someone
  inspects it.

## 10. Voice and copy

- **Plain, short, first person.** Write like I talk to a colleague: "I design...", "I built...".
- **Specific over grand:** "raised monthly store revenue by 6%" beats "drove impact".
- **No filler headings** ("Selected work", "About me", "My process") when the content already says it.
- **Sentence case everywhere.** Capitals only for tiny labels, if at all.
- **No exclamation marks, no emoji, no em-dashes.**
- Microcopy is quiet: "View projects", "Contact", "Next project". No "Let's build something amazing".

## 11. Structure and navigation

- **Few pages:** Home, About, Projects (archive), a page per project, the design system page.
- **Header:** my name left, a few text links, location and availability as small grey text.
  Floating glass bar, text-only links that change colour on hover, no pills or boxes.
- **Home order:** hero → companies → selected projects → testimonials → footer. Each section one
  idea.
- **Every project page ends with the next project**, so people keep reading without going back.
- **Footer:** contact first, then the fading "SIMON KNUDSEN" signature, copyright in tertiary grey.
- Same-page links scroll; only real page changes get the transition.

## 12. Page by page

- **Home:** the statement, the proof, the work. Should feel like a confident front page, not a CV.
- **About:** the person behind the work. A portrait, a short story in two-tone text, experience as a
  calm ledger or accordion, skills as quiet cards, clients as logos, photos of me and my life.
  Possible: company logos inline in the story (plkv.works).
- **Projects archive:** all work in a calm grid, image first, title and one grey line under it.
  Chips for disciplines sit on the image.
- **Project page:** meta (role, year, client, team) → one big statement → problem → large images →
  process → outcomes as a few big numbers → next project. Images do most of the talking.
- **Design system page:** a public showcase of my tokens and components. Always in sync with the code.

## 13. Components

- **Buttons:** small, two kinds (primary ink fill, secondary tonal). Pill or 8px radius, 14px text,
  hover changes the background only.
- **Chips:** 12px text, 24px tall pill, tonal fill. On images: dark see-through fill with a light blur.
- **Cards:** the image is the card. Text sits under it, no panel behind it.
- **Logos:** monochrome, same visual weight, on flat tonal tiles or inline in text.
- **Testimonials:** the quote is the content, a grey quote mark, name and role in grey.
- **Accordions and lists:** whole row is the hit area, smooth height change, very light separators.
- **Tooltips and menus:** the same glass as the header.
- Nested corners are concentric: an inner radius is always smaller than the outer one.

## 14. Icons and illustration

- Icons are rare. When used: thin, single weight, grey, small (arrows, a plus, a quote mark).
- If illustration is ever added: small, thin line drawings in grey, one per idea (ElevenLabs).
  Never colourful mascots or 3D blobs.

## 15. Light and dark mode

- Both are first-class. Dark is the main mood (near-black with soft light), light is clean white.
- Tune each mode by eye: light mode needs about 2-3 times the strength of a dark-mode glow to show.
- Text contrast meets WCAG AA in both.

## 16. Phones and tablets

- Same calm, not a squeezed desktop. Gutters shrink, section gaps drop to 80px, images go full width.
- Type keeps the same roles; only the hero size scales.
- No hover-only information: everything reachable by tap.
- Touch targets at least 44px.

## 17. Accessibility

- Keyboard reaches everything, with a visible focus ring that isn't clipped.
- Reduced motion turns off reveals and moving backgrounds.
- Real text, not text in images. Alt text on every image that carries meaning.
- Charts and data are interactive with keyboard and screen-reader support, not just pictures.

## 18. Performance and craft details

- Fast first view: one self-hosted variable font, preloaded. Images sized right and lazy-loaded
  below the fold.
- Never animate blur on moving or big surfaces; animate transform and opacity only.
- No layout jumps: sizes reserved for images and changing labels.
- Tabular figures for numbers that line up (years, metrics).
- Text wrapping balanced on headlines, "pretty" on paragraphs, so no single word is left alone.
- Built from tokens only: colour, type, space, radius, motion. No one-off values.

## 19. Personality

- A designer who also builds. The site can show that quietly: precise details, a live design system
  page, real code behind it.
- Danish, based in Aarhus. Understated rather than loud.
- Small human touches are welcome (photos from life, availability dot, local time) as long as they
  stay quiet.

## 20. What I don't want (from my rejections)

- Anything that looks **templated or AI-generated:** numbered eyebrows ("01 - Work"), redundant
  labels, stat boxes, "View project" buttons on cards that are already links, logo marquees.
- **Boxes and borders** around content; content inside frosted cards.
- **Gimmicky motion:** magnetic buttons, bouncy springs, cursor glows, big circular wipes, hover lifts.
- **Colour on the page itself:** coloured washes, orange accents, tinted backgrounds.
- **Award-site clichés** that everyone copies (cursor-following previews as a showpiece, scroll-scrubbed
  numbers, ink-fill type). They read as templates to me.
- **Big swings** after a "not quite": refine the thing I picked first instead of inventing new layouts.

## 21. Which reference to look at for what

| For | Look at |
|---|---|
| Overall feel, type scale, optical sizes, restraint | Sana Labs |
| Headline + paragraph side by side, abstract imagery, line drawings | ElevenLabs |
| Warm product photography, glass over photos | Seed |
| Case-study structure, small gutters, one weight, image hover flip-book | Volander |
| Huge vs tiny type, two-tone sentences, B&W portrait, scene cross-fades | Chris Fairchild |
| Portrait-led opening, info in the corners, "Say hello." ending | Solvstrom |
| Very few sizes (14 / 16 / 40), project tiles | Søren Schrøder |
| Statement with small columns, slow image zoom | Rehtrew |
| Fading footer name, calm centred statement | Cronicle |
| Shader light behind big type | Marc Kuiper |
| Company logos inline in a sentence | plkv.works |
| Info in the hero corners | Vucko |
| Lines stepping down in opacity | Base |
| Quiet, list-led personal openings | Emil Kowalski, Jakub Krehel |

---

*Note: DESIGN_KNOWLEDGE §6.7 still mentions "one warm orange accent". That was before the monochrome
decision (2026-09). This brief follows the current monochrome rule.*
