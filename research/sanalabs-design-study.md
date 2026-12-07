# Sana Labs (sanalabs.com): design study

Date of study: 2026-11-30. Viewport for measurements: 1440 x 900 (desktop).
Sana is now part of Workday. The site says this in a small pill on most pages.

## How this was checked

- I downloaded the HTML of 27 pages and the three main CSS files (`base.css`, `web2.css`, `accordion.css`).
- I rendered 16 pages in a real browser (Chromium) and read the computed styles: font size, line height, letter spacing, font axes, section padding, radius, shadows, colours.
- I took full-page screenshots of 11 pages and opened one navigation menu.
- I opened the font files and read their name tables (designer, licence, axes).
- Values from CSS or from the browser are marked **(CSS)** or **(measured)**. Things I judged from screenshots are marked **(observed)**. Guesses are marked **(estimate)**.
- Sana's CSS sets `html { font-size: 10px }`, so `1rem = 10px`. All px values below use that.

What I could **not** check: real scroll motion and timing in a live browser session (I only read the code and saw static screenshots), the page transitions between pages, video content, and mobile layouts beyond what the CSS says.

---

## 1. Site map: URLs studied

Rendered in a browser with screenshots:

- https://sanalabs.com/ (home)
- https://sanalabs.com/about
- https://sanalabs.com/careers
- https://sanalabs.com/products/sana/ (product: Sana, "AI agents")
- https://sanalabs.com/products/sana/ai-agents (dark product page)
- https://sanalabs.com/products/sana/pricing
- https://sanalabs.com/products/sana-learn/ (product: Sana Learn)
- https://sanalabs.com/products/sana-learn/customer-stories
- https://sanalabs.com/customers/learning/spotify (one case study)
- https://sanalabs.com/products/sana-learn/resources (blog index)
- https://sanalabs.com/learn-blog/ai-for-learning-and-development (one article)

Rendered and measured, no screenshot reviewed:

- https://sanalabs.com/press
- https://sanalabs.com/workday
- https://sanalabs.com/products/sana-learn/solutions/employee-onboarding
- https://sanalabs.com/strange-loop/ (podcast)

HTML downloaded only (status 200, structure read from the code):

- /legal, /products/sana/enterprise-search, /products/sana/security, /products/sana/integrations, /products/sana/resources, /products/sana/solutions/teams/marketing, /products/sana-learn/content-creation, /products/sana-learn/learning-management, /events/sana-ai-summit-2026, /sana-learn-changelog, /products/sana/book-intro, /learn-blog (index), /agents-blog/enterprise-ai-agents-workday-sana-guide-2026 (article)

Notes:

- `/products/sana-learn/pricing` returned HTML, but the page rendered empty in my headless browser. I could not study it.
- `/agents-blog` (index) returns 404. The blog indexes live under each product's "Resources" page.

Top-level structure from the header menu:

- **Sana Learn**: Overview, Learning management, Content creation, Integrations / Solutions (5 pages) / Customer stories, Pricing, Events, Book an intro / one "Featured" image card.
- **Sana from Workday**: Overview, AI agents, Enterprise search, Integrations, Security, Pricing, Events, Resources, team solution pages.
- **Mission**: Our story (/about), Careers, Sana a Workday company (/workday), Strange Loop (podcast), Press, Legal, Cookie settings.

---

## 2. Page types

### 2.1 Shared frame (all pages)

**Grid (CSS).** One 12-column grid class (`.columns`):

- Max content width 1432px. Side margin 32px on desktop, 24px on phones (under 950px). Gutter 20px. Row gap 24px.
- At 1440px wide this means the content almost fills the screen: margins are only 32px. Sana is a "wide" site. It does not use a narrow centred column for most sections.
- Long text (articles, case-study body) is narrowed by spanning fewer columns, around 6 of 12 (observed).

**Section rhythm (measured).** Most sections have 40px top and 40px bottom padding. So the gap between two sections is about **80px**. The first section has 100px top padding (header is 56px). Some sections use 64px or 140px padding. The AI agents page uses 90px per side (180px between sections). Big image blocks often sit right after a heading, with no extra air.

Plain words: Sana is fairly tight between sections. The air comes from big images and centred short text, not from huge gaps.

**Header (CSS + measured).**

- Fixed bar, 56px tall. Background is solid white (or solid black on dark pages). No blur, no glass, no shadow.
- Three-column grid: logo (left) / menu (centre) / one pill button "Book an intro" (right).
- Menu triggers are text only, 14px, weight 450, with a small chevron. When you hover one trigger, the others fade to 40% opacity (CSS: `.nav-list:has(.nav-item:hover) .nav-item:not(:hover){opacity:.4}`).
- Some pages start with a transparent header over a hero, then turn solid on hover or scroll.

**Mega menu (observed + CSS).** A full-width white panel drops under the header, about 430px tall. It has a small two-line title (grey product name, black tagline), then 3 link columns with grey 14px group labels ("Product", "Solutions", "Resources"), and one wide image card on the right ("Featured"). The page behind gets a 10% black scrim. The panel opens with a clip-path wipe, 0.4s.

**Footer (observed).**

- Thin grey line on top (1px `#d9d9d9`), then: logo mark on the left; three link columns on the right (Sana Learn / Sana from Workday / Mission).
- Column titles 14px black, links 14px grey. Lots of empty space on the left half.
- Bottom row: "A Workday company", copyright, social links as plain text.
- No big wordmark, no newsletter form (only a text link "Subscribe to our newsletter").

### 2.2 Home

- **Hero (observed):** centred, one-line headline "Superintelligence for work" at 83px (measured), one short grey line under it, then a logo row. No image in the hero itself. Text-first.
- **Then:** big product "chapters". Each chapter is a large rounded block: a centred product name (48px), one line of text, one coloured "Explore" pill, a row of 4 small icon + label features, then a huge photo or product shot that fills the block.
- **Photo style:** studio photos on a light grey seamless background (a woman with a tablet, a stack of books with a laptop on top). Calm, Apple-like product photography, real objects, natural colour.
- A full-width video testimonial card (dark warm photo, centred quote, "Watch video" pill).
- An event card with scattered small photos and one neon green square (collage feel).
- Footer.

### 2.3 Product pages (Sana, Sana Learn, AI agents)

- **Hero:** small product name above (14px), a 2-line centred headline (67px), a short grey paragraph, one black pill CTA, then one big rounded image (radius 24px) that spans the full grid.
- **Two-tone headlines:** the second half of a headline is grey. Examples: "AI agents in minutes **not months**" (grey part), "Pricing / **Sana**" (grey second line), "Stockholm / **London / New York**".
- **Feature tabs:** a pill tab bar ("Automate / Create / Analyze / Act / Find") over a big landscape photo, with a large UI screenshot on top. Tabs auto-play with a pause button.
- **Stats row:** 6 numbers in a row (48px), each with a tiny label above and a short line below. Thin vertical dividers between them.
- **Card carousels:** quote cards (tall, 4:5, radius 24px, image background, quote at top, role at bottom). Carousel controls are a pill with progress dots plus a round pause button.
- **List cards:** soft grey tiles (`rgba(10,10,10,.05)`, radius 24px) with a small icon and one line. Used for "services" and "integrations".
- **Dark variant (AI agents page):** pure black page, white type, dark grey cards (`#111`), green status dots.

### 2.4 Customer stories (index)

- Centred hero with a breadcrumb made of two pills ("Sana Learn" grey, "Customer stories" in a light grey pill).
- A logo row, then three filter dropdowns.
- A grid of image cards: first rows are 2 across, then 4 across. Each card is a full-bleed photo (radius 20px) with the client logo in white on top, and a one-line title in 14px under the image. No card background, no border.

### 2.5 Case study (Spotify)

- Pill breadcrumb, one-line centred title (48px), name + role line in small grey.
- One big rounded video poster (16:9 feel) with "Sana & Spotify" in large white type.
- A small facts row ("Company size 8,000 / Industry Technology") with a thin line under it.
- Topic chips (small grey pills).
- Body text in a narrow centred column (about 6 of 12 columns): a bold lead line, then a timestamped transcript.
- "Explore more successful stories" with 4 image cards.

### 2.6 Blog index (Resources)

- Small label + big title ("Resources"), one large rounded image.
- "Latest" list: each row has the date on the left (small grey) and the title (32px) + one-line summary + "Read more" link on the right. Rows are split by thin hairlines. A classic editorial index.

### 2.7 Article

- Two columns: a sticky grey "In this article" table of contents on the left (radius about 16px, grey fill) and the article on the right.
- Title 67px, left aligned. Author in grey. H2s at 48px with tight leading. Body 16px.
- A small product visual and a CTA pill under the table of contents.

### 2.8 About and Careers

- **About:** centred title, one big rounded photo, a two-column text block (empty left, text right), hand-drawn line mascots (simple black outline characters), an address table (city label in grey left, address right), a photo carousel, then podcast cards (4 across, image then name then role).
- **Careers:** centred title, a scattered collage of tilted team photos, one big centred sentence, a narrow text block, a full-width film poster, a full-bleed photo with a quote overlaid on the left, a **neon yellow-green** "Principles" block in two columns with thin dividers, an offices image with a two-tone city list, "People we hire" (title left, text right), and a logo wall of where people came from.

### 2.9 Pricing

- Left-aligned two-line title (black + grey).
- Left: one photo (person silhouette on white). Right: plan name, "Custom pricing", a check list, CTA.
- Compliance badges, then an FAQ accordion: question rows with thin dividers and a round black plus icon on the right.

---

## 3. Typography in depth

### 3.1 The fonts (from the font files)

**Sana Sans** (the main face). Proprietary, made for Sana.

- File: `SanaSans-Variable.woff2`. Name table: "Copyright 2021 by **Letters from Sweden, Stockholm Design Lab**. All rights reserved. Licensed exclusively to Sana."
- So it was made by the type foundry Letters from Sweden together with the brand agency Stockholm Design Lab. It is not for sale and we may not use it.
- It is a **variable font** with three axes:
  - `wght` (weight) 400 to 700. Named stops: Regular 400, Book 450, Medium 500, SemiBold 600, Bold 700.
  - `opsz` (optical size) 14 to 24. Three named cuts: **Product** (14, for small UI text), **text** (18), **Display** (24, for big headlines). Optical size means the letter shapes change with size: small sizes get looser spacing and sturdier shapes, big sizes get finer details and tighter fit.
  - `ital` 0 to 1 (upright to italic, in the same file).
- x-height 517 / cap height 710 (on a 1000 grid). That is a fairly large x-height, which helps small text.
- OpenType features include `ss01`, `tnum` (tabular numbers), `case`, `frac`, `zero`.
- Style: a neo-grotesque sans. In plain words, close to Helvetica / Neue Haas in feel, with slightly squarer curves (observed).

**Sana Serif.** File name "Sana Serif Testligatur". Name table: "Custom version of **Tid** licensed exclusively to Sana Labs AB", by Letters from Sweden (designers Göran Söderström and Stefania Malmsten). It is defined in the CSS for an older `h4` and `.serif` class, but I found it on only one live page (enterprise search). It is not part of today's main look.

**JetBrains Mono.** An open-source monospace font, defined for a `.type-mono` class. Rarely used.

### 3.2 Type scale (desktop, 1440px)

All Sana Sans. "wght" and "opsz" are the variable axes. Letter spacing is in em (`-0.01em` = -1%).

| Role | Size | Line height | Letter spacing | wght / opsz | Source |
|---|---|---|---|---|---|
| Home hero | clamp 44 to 88px (83px at 1440) | 95% | -1% | 500 / 24 | CSS + measured |
| Display H1 (most pages) | clamp 44 to 72px (67px at 1440) | 95% | -1% | 500 / 24 | CSS + measured |
| H1 plain | 72px | 100% | -1% | 500 / 24 | CSS |
| H2 | 48px | 100% | -2% | 500 / 18 | CSS + measured |
| H3 / big statement | 32px | 110% | -1% | 500 / 18 | CSS + measured |
| H2 alt (card title) | 28px | 34px | -1% | 500 / 14 | CSS |
| H4 | 22px | 120% | -1% | 500 / 18 | CSS |
| Lead / sub-title | 18px | 140% | -1% | 450 / 18 | measured |
| Body | 16px | 140% | -1% | 400 / 14 | CSS + measured |
| Small / nav / buttons / footer | 14px | 140% | -1% | 450 / 14 | CSS + measured |
| Micro | 12px | 150% | 0 | 500 / 14 | CSS |
| Uppercase detail | 13px | 16px | +2% | 450 / 14 | CSS |
| Uppercase small detail | 11px | 100% | +4% | 450 / 14 | CSS |
| Big stat number | 100px to 112px | 100% | -2% to -3% | 400 to 500, tabular numbers | CSS + measured |

Phone sizes (under 950px, CSS): H1 42px, H2 32px, H3 28px, H4 18px, body 16px.

### 3.3 How the type does hierarchy

- **Few weights.** Headlines are all Medium 500. Text is 400 to 450. Bold is almost never used. Hierarchy comes from **size and grey**, not weight.
- **Grey as a second voice.** Secondary text is the same size but grey (opacity 0.6 or `#808080`). Two-tone headlines (black then grey) are a signature move.
- **Tight leading on big type.** 95% to 100% line height on display and H2. 140% on body.
- **Small negative tracking everywhere.** -1% on almost every role, -2% on H2 and big numbers. Only uppercase labels go positive.
- **Optical sizes do quiet work.** The same family looks crisper at 72px (Display cut) and sturdier at 14px (Product cut).
- **Sentence case** for everything. Uppercase only for rare tiny labels.
- **Centred hero, left-aligned body.** Heroes and section intros are centred. Lists, articles, pricing and tables are left aligned.
- Headline wrapping uses `text-wrap: balance` (CSS).

---

## 4. Design system summary (tokens)

### Colour

| Token (Sana name) | Hex | Use |
|---|---|---|
| black | `#000000` | Text, pill buttons, dark pages |
| blackish / off-black | `#0a0a0a` | Text base for tints, dark surfaces |
| text on home | `#090909` | Body text (measured) |
| white | `#ffffff` | Main background |
| sand | `#f6f5f4` | Warm light section background |
| lightgrey | `#f9f9fb` | Light surface |
| darkgrey | `#a2a2a2` | Muted text |
| darkergrey | `#666666` | Muted text |
| tint 3% / 5% / 10% | `rgba(10,10,10,.03 / .05 / .1)` | Soft tiles, pill backgrounds, hairlines |
| footer line | `#d9d9d9` | Footer top border |
| dark card | `#111111` | Cards on black pages |
| blue | `#0055ff` | Sana Learn accent (Explore button) |
| orange | `#ff6400` | Sana accent (Explore button) |
| neon | `#cdfe00` | Careers principles block, event art |
| green | `#00dd00` | Status dots |
| red | `#fa0019` | Small labels |

Plain words: the UI is black, white and soft grey. Colour appears only as one small accent per product (blue or orange), and in photos.

### Spacing (CSS, most used)

8 · 12 · 16 · 20 (gutter) · 24 · 32 (page margin) · 40 (section padding) · 48 · 64 · 80 · 100 (first section top) · 120 · 140.
No strict 4/8 system: there are odd values too (34, 38, 59, 78).

### Radius (measured)

- 32px (and `2em`): pill buttons, tab bars, carousel controls.
- 24px: big images, image cards, quote cards, soft tiles.
- 20px: customer story images.
- 16px: inner boxes, table of contents.
- 12px: mega-menu link hover areas.
- 8px: small avatars, profile images.
- 100%: avatars, round icon buttons.

### Shadows (measured)

- Most surfaces: **none**.
- Quote / white card: `0 0 0 1px rgba(10,10,10,.05), 0 2px 4px rgba(10,10,10,.08)` (a hairline ring plus a tiny shadow).
- Product UI screenshots: `drop-shadow(0 9px 28px rgba(10,10,10,.35))`.

### Buttons

- One shape: **pill**. Black fill + white text (or white on dark). 14 to 16px, weight 450, height about 38px, padding about 10px 16px.
- Secondary: outline pill (1px ring).
- Hover: opacity 0.6 (CSS). No movement.

### Breakpoints (CSS)

- 950px: main switch to phone layout (12 columns become 1).
- 650px: small phone tweaks.
- 1400px / 1460px: carousel and stat widths.

### Motion (from code; not all seen live)

- Libraries loaded: GSAP + ScrollTrigger + ScrollToPlugin, Flickity (carousels), CountUp (number count-up), Lottie (small animations), Mux player (video).
- Easing tokens: `--easeOut: cubic-bezier(0.16, 1, 0.3, 1)` and `--easeInOut: cubic-bezier(0.83, 0, 0.17, 1)`.
- Typical durations: 0.2s (buttons), 0.4s (header, menu, cards), 0.6s (image hover, mobile menu), 0.8s to 2s (reveals).
- Page load: body fades in, a cover fades out in 300ms.
- Image hover: media scales to 1.02 over 0.6s.
- Word-by-word text reveal: each word starts at 10% opacity and fades to full over 2s, 0.12s stagger per word (`.type-on .word`).
- Carousels auto-play with a progress bar inside the dots pill, plus a pause button.
- Count-up numbers on stats.
- One View Transition rule exists (800ms) for a specific "book" element. I could not confirm page-to-page transitions.

---

## 5. How to apply it to Simon's portfolio

Rules from this repo that win over Sana: monochrome (no brand hue), Medium 500 minimum weight, 7-size type scale (12 to 32), radius 8px max for cards and images, no hard borders, flat tonal cards, glass only on floating chrome, calm motion, 200px between sections.

### 5.1 The most transferable patterns

1. **Fewer weights, more grey (all pages).** Sana builds hierarchy with size and grey, not bold. This fits Simon's 500 minimum well: keep everything at 500, and use `--text-color-secondary` / tertiary for the second voice. No 600/700 needed.

2. **Two-tone statement (front page hero, case-study titles).** Black first phrase, grey second phrase in the same line. Example: "Product designer **who ships production code**". It adds hierarchy without a second element or an eyebrow. Fits "big statement type is the hero".

3. **Tight leading on big type (hero, section titles).** Sana uses 95% to 100% line height on 48 to 88px. Simon's largest is 32px (or 56px in the local hero work). Use about 100% to 105% at the top size and 140% for body.

4. **Optical feel without their font (typography).** Sana Sans changes shape with size. Inter has its own `opsz` axis (Inter 4.0, 14 to 32). If the Inter switch lands, set `font-optical-sizing: auto` so big type gets the display cut for free. Hypothesis: this is the closest legal way to get Sana's crisp large type. Check it in the browser.

5. **Wide grid, narrow text (project list, case-study page).** Images span the full grid; text blocks span about half (6 of 12). Simon already uses big image-led project cards; for case-study body text, keep a narrow column (about 600 to 680px) under full-width images.

6. **Big rounded image right after the hero text (case-study page).** Title, one-line summary, then one large image that fills the grid. This is Sana's most repeated page opening. Use 8px radius, not 24px.

7. **Facts row (case-study page).** A quiet row of label + value pairs ("Role / Team / Year / Platform") under the hero image. Small grey label at 12 to 14px, value at 14 to 16px. Use space, not the thin line Sana puts under it.

8. **Pill chips for topics (case-study page, project list).** Small grey pills for tags. Simon's `Badge` chips already do this with `--surface-color-tertiary`. Sana confirms the pattern; no change needed beyond checking size (12 to 14px).

9. **Editorial index list (project archive or writing list).** Date or year on the left in small grey, title on the right at 24 to 32px, one-line summary. Sana splits rows with hairlines; Simon should split with spacing instead (32 to 48px between rows).

10. **Left label, right content (About, Experience accordion).** Sana's address table and "People we hire" use a grey label column on the left and content on the right. For the Experience accordion: company + years as a grey left column, role and details on the right, open/close icon far right. Sana's FAQ uses a round plus icon on the far right; a simple chevron or plus at 16px fits better with Simon's calm style.

11. **Text-only nav that dims siblings (nav).** On hover, the other nav items fade to 40%. Simon's nav is already text only with a colour shift. Dimming the siblings is a small, calm extra. Use 0.3 to 0.4s and his easing.

12. **Mega menu layout (nav dropdowns).** Grey group labels over plain link lists, plus one image card. If Simon's dropdowns grow (Work / About / Writing), this grouping is clean. Keep his glass panel, not Sana's solid white sheet.

13. **Calm footer structure (footer).** Logo or wordmark left, a few link columns right, a bottom row of plain-text social links and copyright. Very close to what Simon has. Do not copy the 1px top border.

14. **One pill CTA style (buttons).** Sana uses one shape everywhere, and hover is only opacity. Simon's rule is "hover = background colour change only". Keep that; just make sure all CTAs share one shape and size.

15. **Easing curve (motion).** `cubic-bezier(0.16, 1, 0.3, 1)` is a soft, long ease-out (often called "expo out"). It fits "calm, slow". Compare it with Simon's current curve before switching. The 1.02 image zoom on hover over 0.6s matches his existing quiet project-card zoom.

### 5.2 Where Sana conflicts with Simon's rules

| Sana does | Simon's rule | What to do |
|---|---|---|
| Display type 44 to 88px | Type scale caps at 32px; a big display hero was rejected once (§6.8). Local work tries 56px | Take the tight leading and tracking, not the size. Simon decides the cap |
| Body and text at weight 400 to 450 | Medium 500 minimum | Keep 500. Use grey for hierarchy instead of lighter weight |
| Radius 24px on images and cards, 32px pills | 8px max for cards and images; pill only for chips, avatars, nav bar | Keep 8px. Do not copy the soft rounded look |
| Hairline dividers (lists, FAQ, footer, stats, facts row) | No hard borders or dividers | Use spacing or tonal blocks instead |
| Brand accents (blue, orange, neon green block) | Monochrome, no brand hue | Skip. Use only grey tones |
| Logo walls on most pages | Logo marquee was removed (§6.8) | Skip |
| Auto-playing carousels with progress dots | Calm, non-attention-grabbing motion | Skip. Show items in a static grid |
| Word-by-word text reveal, count-up stats | Calm motion; filler stat boxes were removed | Skip, or use a very soft single fade at most |
| About 80px between sections | 200px between sections (80 on phones) | Keep 200. Simon wants more air than Sana |
| Solid white header bar | Glass header bar with small shadow | Keep the glass |
| Shadow ring on quote cards | Flat cards, no shadow | Keep flat |
| Tracking about -1% | Simon set tighter tracking on purpose (display -5%, body -3%) | Keep Simon's. Sana is looser than his current setting |

### 5.3 What NOT to copy

- **Their font files.** Sana Sans and Sana Serif are licensed only to Sana. Do not download, host or use them. For a similar feel, use a licensed neo-grotesque (Inter, or a paid face like Neue Haas Unica or Söhne), or Simon's own font tool.
- **Brand assets:** the four-dot logo mark, the mascot drawings, product screenshots, photos and videos, customer logos.
- **Copy:** headlines and taglines ("Superintelligence for work", "Do your life's work", etc.).
- **Their exact layout as a whole.** Take the patterns above, not a page-by-page clone.
