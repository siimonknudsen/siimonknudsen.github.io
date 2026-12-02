# Rehtrew (Christian Werther): design analysis

All pages studied: home, /work, /about, /contact (footer) and the case study you logged
(/work/alliance-for-biosolutions; the other 5 case studies share the template).
Measured live at 1440×900 on 2026-12-01.

**In one line:** General Sans Medium at modest sizes, a frosted white header, and big cinematic
video tiles with soft 10px corners. The most "Sana-like" of the portfolios.

---

## 1. Typography

**One family: General Sans (Indian Type Foundry, free), weights 400 and 500.** Almost everything is
**500 (Medium)**; 400 only for 10px footer lines.

| Role | Size | Line height | Tracking | Colour |
|---|---|---|---|---|
| Home hero / case-study title | **44px** | 1.21 | 0 | ink (white over video) |
| About statement | 40px | 1.21 | 0 | ink |
| Testimonial quote | 24-28px | 1.09-1.30 | -1% | ink |
| Services list, CTA heading, "More projects" | 24px | 1.00-1.21 | 0 | ink |
| Wordmark "Rehtrew™" | 25px | 1.00 | 0 | ink |
| Client names / project list (About) | 20px | 1.00 | 0 | ink, or **35% grey** |
| Body, meta, labels | **14px** | 1.40 | **-1%** | ink, or **50% grey** |
| Nav, buttons, tags | 13px | 1.00 | 0 | ink / white |
| Footer small print | 10px | 1.00 | 0 | 40% white |

- **The headline is only 44px**, same as ElevenLabs. Confidence through restraint.
- **Body is 14px with -1% tracking,** exactly the Sana Labs body setting.
- **Labels are 50% grey** ("What I do", "Availability", "Client", "Category", "Year"), content in ink.
- **"™" and "®" set small (9-11px)** next to the wordmark: a small typographic signature.
- **Section labels sit in a narrow left column** ("Introduction", "What I do"), content to the right.

## 2. Visual imagery + motion of imagery

- **Video everywhere.** The home grid is 6 autoplaying videos (698×712 pairs and 1410×793 full-width
  tiles); the case-study hero is a full-screen video (1440×900) with the title centred low.
- **Image style: cinematic, shallow depth of field, moody light**: a face lit by a screen, a test tube
  with seedlings and a rainbow light leak, a lab scene. Exactly what "great visuals" means here:
  real footage, graded like film.
- **Case study = 24 media blocks** in a rhythm: full width (1410×927) → pair (698×929 + 698×929) →
  full width… Brand work shown as **logo animations on solid colour fields** (dark green vs lime),
  **construction grids drawn over macro photos**, posters, totes.
- **Rounded corners 10px** on every media tile, with 15px gutters and about 15px between tiles.
- **Project tiles carry their label inside, centred at the bottom:** small 50% "Brand identity"
  over a 24px white project name.
- **A logo strip** of clients (CODAN, Danske Bank, Georg Jensen…) in grey, single row.
- **Testimonial** sits next to a product photo (a tote bag on a grey backdrop) with a small dot pager.

## 3. Spacing and layout

- **Gutter 15px** for media; text content starts at about 45px.
- **Header: fixed, 59px tall, frosted** (`backdrop-filter: blur(12px)`, white at 80%). Work / About
  left, "Rehtrew™" centred, a black pill "Contact" right. Active nav item underlined.
- **Home:** 44px two-line statement ("Design engineering / for brands that have to work") at ~150px
  from the top, two small 14px columns under it ("What I do", "Availability"), then the video grid.
- **About:** a black full-screen hero with the name; then the 40px statement; then a **label-left,
  content-right ledger** (Introduction, What I do, Selected clients, Press, Availability) with hairlines;
  services as 24px names with a 14px grey description on the right.
- **Case study meta:** "About" paragraph left (14px), Client / Category / Year stacked on the right
  with 50% labels.
- **Footer is black:** "Let's start a conversation" (24px) + a yellow pill button (the only colour in the
  UI), then Sitemap / Follow columns, "Back to top".

## 4. Animations and micro-interactions

| Count | Transition |
|---|---|
| 36 | `opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)` |
| 6 | `transform 0.9s cubic-bezier(0, 0, 0.2, 1)` (slow ease-out: tile/image zoom) |
| 6 | `transform 0.5s cubic-bezier(0, 0, 0.2, 1)` |
| 4 | colours `0.3s` standard |

- **Text fades up on load** (the Work page headline was caught mid-fade).
- **Slow 0.9s ease-out on transforms** for media hovers: a gentle zoom, not a pop.
- Motion mostly comes from the autoplaying videos.

## What makes it feel the way it does (read)

1. Medium weight at modest sizes, -1% tracking on small text → modern, product-grade, Sana-like.
2. Film-graded video tiles with soft 10px corners → premium and alive without UI tricks.
3. Frosted fixed header over the media → the "glass" moment, used once.
4. Label-left / content-right ledgers → editorial structure that's easy to scan.
