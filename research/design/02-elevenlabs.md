# ElevenLabs: design analysis

Pages studied: elevenlabs.io (home), /about, /financial-services. Measured live at 1440 wide on 2026-12-01.

**In one line:** a warm off-white, hairline-framed product site that pairs a light-weight display
font with Inter for everything else, and uses soft, blurry, abstract imagery plus thin line icons.

---

## 1. Typography

**Two families, clear split.**
- **Display: *Waldenburg* at weight 300 (Light)** for every h1 and h2. A light grotesk at large sizes
  is what gives the site its calm, "expensive" feel.
- **Everything else: Inter** (variable 100-900). Plus *Geist Mono* for code bits.
- Rendering: `antialiased`.

| Role | Font | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| h1 | Waldenburg | 44px | 300 | 1.09 (48px) | -2% |
| h2 section title | Waldenburg | 32px | 300 | 1.13 (36px) | 0 |
| Article / card title | Inter | 20px | 400 | 1.35 | -1% |
| h3 feature title | Inter | 18px | 400 | 1.44 (26px) | +1% |
| Long-form body (/about) | Inter | 17px | 400 (links 600) | **1.76** | +1% |
| Body / buttons | Inter | 16px | 400 | 1.50 | 0 to +1% |
| Nav, small body | Inter | 15px | 400 | 1.47 | +1% |
| Descriptions, meta | Inter | 14px | 400 | 1.29-1.50 | +1% |

Observations:
- **The headline is small: 44px at 1440.** Hierarchy comes from the font change (light display vs
  regular Inter) and from white space, not from size. Very different from Sana's 83px.
- **Positive tracking on small Inter (+1%)** and negative only on the h1 (-2%). That's the opposite
  of Sana (negative everywhere). Read: Inter at 14-15px reads cleaner with a little air; Sana Sans is
  drawn wider so it can go tight.
- **Weight 400 almost everywhere,** 500-600 only for a few labels and bold links. No bold headings.
- **Long text gets a very open line height (1.76)** and a narrow column (~600px).
- **Warm greys, not neutral:** secondary text `rgb(119,113,105)`, tertiary `rgb(165,159,151)`,
  darker grey `rgb(68,64,59)`. Background is warm off-white `rgb(253,252,252)`.
- A grey word inside a black headline ("…annual plans" in `rgb(165,159,151)`) is used for emphasis
  by *contrast*, not by weight.

## 2. Visual imagery + motion of imagery

- **Abstract, soft, out-of-focus imagery:** big gradient orbs (voice "characters" as glowing spheres
  in a carousel), blurred photos behind news cards, motion-blurred people walking (finance hero).
  Read: imagery suggests *sound and feeling* rather than showing things.
- **Photography is soft-focus and warm-graded,** never sharp product shots on the home page.
- **Product UI is shown in real panels** (light-grey rounded panels, radius 16px) with the actual UI
  inside, not as glossy 3D mock-ups.
- **Thin line illustrations (finance page):** 80×80px SVG drawings in thin grey line, isometric
  cylinders, cubes, orbits, a head with arrows. One per feature, 32px above the title. No fill, no colour.
- **Small square line icons** (about 16px, in a 32px rounded-square outline) for feature cards.
- **Logo walls in a hairline grid** (cells with 1px borders) instead of a floating strip.
- **The hero headline types itself** ("ElevenLabs for …" cycles words) on the finance page.
- The voice-orb carousel moves sideways with arrows; the centre orb is bigger with a play button.

## 3. Spacing and layout

- **A framed page:** the content column (max 1408px, with an inner 896px for text) has **1px vertical
  hairlines on both sides running the full page height,** and **full-width horizontal hairlines
  between sections.** It reads like a printed grid or a blueprint.
- **Section headers split left/right:** title on the left (32px light), a short paragraph on the right.
- **Feature grids in 2-4 columns** with lots of empty space; cells are light-grey rounded panels or
  just text with an icon.
- **Radii:** pills 9999px (130 uses), 4px small things (119), 16px panels (77), 12px, 24px.
- **Buttons:** pill, 32-44px tall, black filled or white with a hairline. 14-16px, weight 400.
- **Generous gap above section titles** (about 120-160px between sections), tight gaps inside.
- **Long-form page (/about):** single centred text column ~600px wide, 17px / 1.76.

## 4. Animations and micro-interactions

Measured transitions (Tailwind defaults):

| Count | Transition |
|---|---|
| 99 | colours / background / border `0.15s cubic-bezier(0.4, 0, 0.2, 1)` |
| 49 | `opacity 0.15s` same curve |
| 36 | colours `0.3s` |
| 33 | `opacity 0.3s` |
| 12 | `transform 0.3s` |

- **Everything is quick (150-300ms) on the standard ease-in-out.** Hovers are colour and opacity
  changes, not movement.
- The movement lives in the *content*: orb carousel, typing headline, audio waveforms, a model timeline
  you scroll sideways.
- Sticky "Voice chat" pill bottom-right with a small animated orb.

## What makes it feel the way it does (read)

1. Light-weight display (300) + regular Inter → quiet authority without shouting.
2. Hairline grid frame → structured, technical, "research lab".
3. Warm greys and off-white → friendlier than pure black and white.
4. Abstract, blurred imagery and thin line drawings → premium and calm, never busy.
