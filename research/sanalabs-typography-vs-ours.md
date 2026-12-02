# Sana Labs typography vs ours

Measured 2026-11-30 at 1440px wide, from computed styles on sanalabs.com (home, /about, /products/sana).
"Ours" is the current local branch `experience-accordion` (Inter), from `src/index.css`.
The full Sana design study (layout, colour, motion) is in a separate cloud session: `research/sanalabs-design-study.md` on its own branch.

## TL;DR

- **Same family of taste**: one neutral grotesk, black on white, medium weights, no bold, no all-caps, no colour.
- **Their scale has fewer, bigger jumps**: 14 · 16 · 18 · 32 · 48 · fluid hero. Ours is 12 · 14 · 16 · 18 · 20 · 24 · 32 · 56, with small steps.
- **They track much looser**: about -1% almost everywhere. We use -2.5% to -4%, so 2-4x tighter.
- **Their headlines are tighter in line height**: 0.95-1.0 at large sizes. Ours is 1.07-1.13.
- **Section titles are the biggest difference**: Sana opens each section with a 48px statement. We open with a quiet 16px label.
- **Grey levels come from opacity** on black (1 / 0.8 / 0.6 / 0.4). We use solid grey tokens, which do the same job.

## The font

| | Sana | Ours |
|---|---|---|
| Family | **Sana Sans**, their own variable font (weight 400-700 plus an optical-size axis, "opsz"). Also loads SanaSerif (regular and italic) and JetBrains Mono, neither seen in use on the measured pages. | **Inter Variable**, with its optical-size axis loaded |
| Optical size | Set by hand per role: opsz 14 for body, 18 for 18-48px, 24 for the hero | Automatic (browser picks opsz from the font size) |
| Smoothing | antialiased | antialiased |

Sana Sans is their custom font and not for sale, so we can't use it. Inter is the closest free match in feel. "Optical size" means the font redraws itself slightly for small or large text: more open and spaced when small, tighter and finer when large.

## Type scale, role by role

| Role | Sana (size / line height / tracking / weight) | Ours |
|---|---|---|
| Hero headline | **fluid**, 67-83px at 1440 (sized to fill the full content width) / 0.95 / -1% / 500 | 56 / 60 (1.07) / -4% / 500, centred, max 19em |
| Section title | **48 / 48** (1.0) / -2% / 500 | 16 / 24 label (quiet) |
| Sub-heading, quote, card title | 32 / 35.2 (1.1) / -1% / 500 | 32 / 36 (1.13) / -4% / 500 (e.g. experience company names) |
| Large UI (menu items) | 18 / 25.2 (1.4) / -1% / 450 | 18 or 20 / 28 / -3% / 500 |
| Body | 16 / 22.4 (1.4) / -1% / 400 | 16 / 24 (1.5) / -3% / 500 |
| Small UI, nav, footer | 14 / 19.6 (1.4) / -1% / 450 | 14 / 20 (1.43) / -2.5% / 500 |
| Smallest | 14 is the floor | 12 |

## Hierarchy

| | Sana | Ours |
|---|---|---|
| Weights used | 400 body, 450 UI and links, 500 all headings. Never above 500. | 500 everywhere (our rule: 500 is the minimum) |
| Grey levels | Black text at opacity 1 / 0.8 (lead text) / 0.6 (meta, job titles) / 0.4 (eyebrows, dates) / 0.3 (inactive tabs) | Solid tokens: primary / secondary / tertiary |
| Emphasis tool | Size jump plus opacity. Weight barely moves. | Colour first, then size (same idea) |
| Body measure | 16px paragraphs in 440-560px columns (about 60-70 characters) | Similar on About (bio in 4 of 10 columns) |

## What this means for us (suggestions only, nothing changed)

1. **Loosen display tracking.** Try -2% at 32/56 instead of -4%. Inter's large optical size is already tighter, so our -4% stacks on top of it. *Hypothesis: check by eye side by side.*
2. **Tighter headline line height.** Try 56/56 and 32/34 (1.0-1.06) to get Sana's dense, blocky headlines.
3. **Bigger section titles.** The strongest Sana move. A 32px (or a new 48px) statement per section, instead of the 16px label, would need a decision: it goes against the "quiet label" rule and the seven-sizes rule in DESIGN_SYSTEM.md.
4. **Fluid hero.** Sana scales the hero headline with screen width. We use a fixed 56. Optional.
5. **Body line height 1.4 vs our 1.5.** Small difference, and ours reads airier, which fits your "more breathing room" taste. Keep ours.
6. **Weight.** Sana's 400/450 body reads lighter than our 500. Our 500 minimum is your rule, so it stays unless you want to test it.
