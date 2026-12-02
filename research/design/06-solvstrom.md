# Solvstrom (Morten Solvstrom): design analysis

All pages studied: home, /work (8 projects), /info, /contact (footer), and a case study
(/work/hello-lingo; the other 7 case studies share the template). Built in Framer.
Measured live at 1440×900 on 2026-12-01.

**In one line:** Neue Montreal Regular only, no tracking tricks, very large sizes, a 10px gutter
and huge, beautifully lit images. Swiss and bold, with almost no decoration.

---

## 1. Typography

**One font: PP Neue Montreal, Regular (400).** A Bold cut is loaded but only for the
"SOLVSTROM™" wordmark. **Tracking is 0 on every style.**

| Role | Size | Line height | Colour |
|---|---|---|---|
| Footer "Say hello." | **148px** | 1.10 | ink |
| Case-study title over hero image | 68px | 1.10 | ink |
| Contact email | 58px | 1.20 | ink |
| Intro statements (Info, case study) | **48px** | 1.10 | ink |
| Info process numbers ("P.01") | 38px | 1.20 | ink |
| Capabilities list / process copy | 34px | 1.20 | ink, or **20% grey** for the secondary half |
| Lead paragraphs, contact text | 24px | 1.30 | ink |
| Body, captions, project rows, meta | **20px** | 1.20 | ink, or **30% grey** |
| Nav, header, footer meta | 18px | 1.00-1.20 | ink (active page at 30%) |
| Cursor label "[ See work ]" | 12px | 1.20 | white |

- **Body copy is big: 20px.** No 14px or 16px text anywhere except the cursor label.
- **Greys are pure opacity of black:** 30% for labels and secondary info, 20% for de-emphasised
  sentences. No grey hex values.
- **The active nav item goes grey (30%),** the others stay black. Read: "you are here" by fading out.
- **Two-tone paragraphs again:** the process copy is black for the first sentence, 20% grey for the rest.
- **Square brackets as a motif:** "[ 8 ]" project count, "[ See work ]" cursor label.
- **Arrows as text:** "←" back link top-left, "↓" bottom-right of the case-study hero.

## 2. Visual imagery + motion of imagery

- **Home is a single screen:** a centred image (about 560×670) that **auto-cycles** between a
  black-and-white portrait of Morten and project shots, with "SOLVSTROM™" and "WORK" in white over it.
  The cursor becomes a small circle with a "[ See work ]" label.
- **Work page:** 8 projects, each a **full-width image (1420×788, 10px gutters)**, then one caption row:
  Client · Project · one-liner · (Year), and the discipline ("Website") in 30% grey.
- **Image style:** studio portraits on warm grey backdrops (the Lingo man in a beige polo), laptops on
  dark rock (Virgin Galactic). Moody, high-end, art-directed. "Beautiful visuals" is exactly right.
- **No rounded corners on images (radius 0).**
- **Case study:** a full-screen (1440×900) hero photo with the title bottom-left in 68px; then long
  **full-page website screenshots** (1228px wide, up to 2082px tall) on a light grey stage; then pairs
  of square detail images (705×697); then two tall phone screens (400×815) side by side.
- **Info:** a full-width black-and-white portrait (1420×927).

## 3. Spacing and layout

- **Gutter 10px.** Images run almost edge to edge (same idea as Volander's 16px).
- **Fixed frame:** wordmark + "Independent / Creative Director & Designer" top-left, nav top-right,
  "Brooklyn, New York" bottom-left, "© 2024" bottom-right. The four corners hold the identity; the
  middle holds the work.
- **Case-study text:** a 48px intro paragraph in the right half; meta (client, project, year, role,
  credits) in 20px 30% grey in a column on the left; section labels ("Concept", "A Day in the Life of…")
  in 20% grey above 20px black paragraphs.
- **Info:** 48px intro across the full width → 24px "Hands-on. Thoughtful. Story-led." paragraph in the
  right half → an **experience ledger** with hairlines: `2017 - 2023 | Hello Monday | Creative Director`
  (years left, company middle, role right in grey). Then capabilities in 34px, a numbered process
  (P.01-P.04), awards.
- **Every page ends with the same contact block:** "Say hello." at 148px, a 24px line, the email at
  58px, LinkedIn / Instagram.

## 4. Animations and micro-interactions

- **Text reveals with a blur:** paragraphs come in from blurred to sharp (caught mid-animation in
  screenshots). Soft, not a slide.
- **Home slideshow** cycles images in place.
- **Custom cursor:** a small ring that shows a bracketed label ("[ See work ]", "[ See Case ]") over
  clickable media.
- **Page transitions** fade the page in after a short white pause.

## What makes it feel the way it does (read)

1. One weight, zero tracking, very big sizes → bold Swiss confidence (Neue Montreal does the work).
2. 20px body and greys by opacity → easy to read, simple system.
3. Full-width, art-directed photography with almost no gutter → the "beautiful visuals".
4. Corners as fixed identity, middle as content → a calm, gallery-like frame.
