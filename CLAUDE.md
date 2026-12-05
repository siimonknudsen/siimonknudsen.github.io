# CLAUDE.md — operating guide

Short, high-signal rules for working on this portfolio efficiently and correctly.
**Read this first, every session.** It's deliberately brief to save tokens.

Simon is a **product designer, non-technical re: code/git** — handle all git/terminal,
explain in plain language, never assume he'll edit code.

Stack: React 19 + Vite 7 + React Router 7 · CSS Modules (no Tailwind) · two-tier
design tokens in `src/index.css` · motion = CSS + WAAPI + View Transitions for the base
layer **plus Motion (Framer, the `motion` pkg) for spring/feel** — the library-free line
was crossed consciously for spring physics + AnimatePresence exits (see DESIGN_KNOWLEDGE
§4.11; lazy-loaded via `LazyMotion`) · deploys on push to `main` (GitHub Actions → Pages).

**Shipping:** code changes go on a branch → PR → merge to `main` (which deploys
via GitHub Actions). Never commit straight to `main`.

**Golden rules (the ones I keep relearning — obey first):** ① `pkill -f "vite preview"`
before any restart. ② Verify in-browser (`preview_eval`) before claiming anything works
or is broken — trust his eyes over my assumptions. ③ Do EVERY part of a multi-item
request. ④ Never commit/push unless asked (fresh "push" per batch). ⑤ Never fabricate his
real data — flag placeholders and ask.

**Conventions (don't undo):** **Tight radius** — cards/panels/images/buttons **≤8px** (the `md`–`3xl` tier is 8px in `index.css`; `sm` 4px micro; `pill` for circular: avatars, chips, the nav bar). *(A brief 0px "sharp corners" experiment on 2026-08 was reverted — keep the 8px rounding.)* **Flat B&W direction** (2026-08): backgrounds are neutral (near-black `#0a0a0a` / white). **Monochrome palette (2026-09):** there is no brand hue — `--accent` is the max-contrast ink (white on dark, black on light); only status colours (the green availability dot, feedback roles) carry hue. **Content cards, chips & logo tiles are FLAT SOLID tonal surfaces, NOT glass** — testimonial / skill / project / impact cards + logo tiles use `--surface-color-secondary`; chips (`Badge`) use `--surface-color-tertiary`; all with **no border, no shadow, no hover glow** (the cursor-spotlight `.fx-spotlight` is retired site-wide; the About skill cards' own cursor light was removed too, Simon 2026-12-05). **Glass is reserved for floating chrome only** — the header bar + its dropdowns, tooltips, modals — and there it carries **no outer hairline border and no inset top-edge highlight**, just a **small subtle drop-shadow** (`--glass-shadow-lg` = `0 4px 16px`); **the header bar and its dropdowns have no shadow and no `--glass-sheen`** (only Apple's tint, 2026-12-01). **Exception: the header bar has a 1px gradient glass rim** (brightest at the top, 2026-12-02, Simon's ask). The **header bar and its dropdowns share the exact same glass** (`--glass-bg` tint + 20px blur): dark = `rgba(22,22,23,.2)`, light = `rgba(245,245,247,.2)` (**Apple's globalnav colours at 20%**, 2026-12-01; bar + dropdowns blur 20px with **no saturation boost**). Keep glass on the `glass`/`glass-panel` classes (semantic tokens, never hardcoded). Nav triggers are **text-only** (colour shift, no pill). **Nested radii are concentric** (inner < outer — e.g. a project-card image is `sm`/4px inside the card's `xl`/8px). The testimonial quote glyph is **greyscale** (`--text-color-tertiary`), not accent. Page-transition wipe = neutral grey `--neutral-500`, portaled to `<body>`. **Same-page anchors never page-switch:** an anchor/hash link to a section on the *current* page must just **smooth-scroll** (via `ScrollToTop`) — it must **not** trigger the curtain wipe / `page-enter-nav`. The wipe plays **only on a real `pathname` change** (`App.jsx` `AnimatedRoutes` compares `location.pathname` to the previous one; hash-only navs are ignored).

**Vertical rhythm (2026-09):** the routed page wrapper (`App.jsx` → `.pageShell`) owns it — **200px between every section** (80 on phones) and 200px before the footer. Pages set only their horizontal gutters and internal spacing, never section-to-section gaps. The **header is fixed/floating**, so pages clear it via `--header-clearance` (bar bottom + 200) on the shell — never a per-page top padding. The front-page hero is **content-sized** (no fixed height), so its air above/below matches that 200.

**Repo map:** pages → `src/pages/` · components → `src/components/` (`home/`, `projects/`,
`buttons/`, `cards/`, `grids/`, `motion/`) · project list → `src/data/projects.js` · per-project
content → `public/projects/<id>/content.json` · tokens + globals → `src/index.css` · shell +
routes → `src/App.jsx` · analytics/consent → `src/lib/consent.js` (+ `/privacy` page, `src/pages/Privacy.jsx`; all off via `ANALYTICS_ENABLED`, parked 2026-12-06) · own-font tuner → `public/font-lab/` (live at `/font-lab/`, local: `npm run font-lab`).

---

## 1. Which doc to read (don't re-derive, don't duplicate)
- **VISION.md** — the why / north star.
- **DESIGN_KNOWLEDGE.md** — the expert brain. §1–5 universal principles · **§6.7 Simon's
  north-star paragraph** · **§6.8 anti-pattern log (what he rejected)** · **§6.9 priority
  hierarchy** · **§7 craft layer** (typography/spacing/layout/motion/UI polish) · §4.11
  motion build-vs-buy.
- **DESIGN_SYSTEM.md** — tokens, type roles, components, motion presets.
- **GLASS_DESIGN_SYSTEM.md** — the frosted-glass subsystem: glass tokens +
  `.glass`/`.glass-panel`/`.glass-item` classes + legibility/perf/a11y rules.
  Read before any glass/transparent-surface work. (Linked from DESIGN_SYSTEM.md.)
- **DESIGN_LOG.md** — every design decision by page→section→component. **Check it before
  changing an existing thing** (it says why it's that way) and **update it after** design changes.
- **DECISIONS.md** — architecture decisions.
- **TODO.md** — open items (mostly waiting on Simon's input/assets). Check at session
  start; prune when done.

**Before any visual/motion change:** skim §6.7 (vision), §6.8 (anti-patterns), §6.9
(priorities), and the relevant §7 craft section. If an idea violates the §6 DNA, it's
probably wrong.

## 2. The design filter (Simon's vision)
Confident, minimal, **editorial** — atmospheric, not decorative. Big statement type is the
hero; one clear focal point; lots of negative space. **Depth from light** (shaders, glass,
glow, soft tinted shadows) — **never hard borders/boxes** (he actively dislikes them). Restrained
black / white / grey — no brand hue. **Type follows the Sana Labs model (2026-11-30)** in **Inter** (trial 2026-12-01; one variable file, optical size set per token: 14 for 12-16px, 18 for 18px, 32 = Inter Display for 32px+; SK Sans parked in public/fonts): sizes **12 · 14 · 16 · 18 · 32 · 48 + fluid hero** (12 for small places only), weights **400 for all text, large and small; 500 only for the `-strong` bold versions of 12-18px** (2026-12-01, with Inter), tracking per token (−0.3% at 12 to −4% on the hero), 1.4 text leading, greys = ink at lower opacity (light 72/56/40%, dark 64/48/32%), 48px section titles (see DESIGN_SYSTEM §3). **Motion is calm, slow, relaxing** — never
bouncy/attention-grabbing. Must never read **templated / AI-generated** (no numbered eyebrows,
no redundant labels, no clutter). **Priority of effort: typography + spacing ≈ 80% → imagery →
motion (last 20%).** He consistently wants **more breathing room** — when unsure, give whitespace
the benefit of the doubt.

## 3. Working rules (learned the hard way)
1. **Preview hygiene (important):** always `pkill -f "vite preview"` before restarting, or a
   stale server keeps serving an old build on :4173 — the cause of most "it's not updating"
   confusion this project. `npm run build` overwrites `dist/`; the running preview serves it.
   When something looks stale, hard-refresh / clean-restart first.
   - **Browser cache:** after a rebuild the tab may keep the *old* CSS/JS — if `preview_eval`
     shows a computed value that contradicts the source you just built, hard-reload
     (`location.reload(true)`) before debugging deeper. (Chased a "stale" quote-glyph that was
     really just cached CSS.)
   - **MCP preview loses its serverId on in-app navigation/SPA reload** — `preview_list` goes empty
     and evals error "Server not found" even though the server is *still up* (`curl :4173` → 200).
     Just call `preview_start` again to re-register (it reuses the live server). Also `vite preview`
     procs **stack up** (saw 3 at once) → `pkill -f "vite preview"` kills all, then start one.
   - **Scroll for screenshots:** the page sets `scroll-behavior: smooth`, which makes programmatic
     `window.scrollTo` silently no-op (scrollY stays put). Set
     `document.documentElement.style.scrollBehavior='auto'` first, then `scrollTo({behavior:'instant'})`.
     And the home project cards are **sticky/stacking**, so `scrollIntoView` lands at the section top
     (shows the hero) — compute an explicit `offsetTop + N` offset to land on a pinned card.
2. **Verify in-browser, never assume.** When the user says something's broken, inspect it
   (`preview_eval` — DOM, computed styles, `elementFromPoint`) before responding. Trust his eyes
   over my assumptions. Don't claim "it's fine" without checking.
3. **Measuring layout:** `await document.fonts.ready` first; use `offsetTop` (layout, transform-
   independent) not `getBoundingClientRect` (shifts during reveal animations).
3b. **Preview can't *show* scroll-reveals or below-fold content.** The `preview_eval` realm reports
    `innerHeight: 0`, so IntersectionObserver never fires — anything gated by `useReveal` /
    `.fx-reveal` / `ScrollAnimation` stays at `opacity:0`, and `preview_screenshot` captures
    top-of-document (blank for below-fold). Count-ups, chart draw-ins and fade-up reveals therefore
    can't be *seen* in-preview. Verify structurally instead: DOM + `getComputedStyle`
    (`preview_inspect`), and simulate interaction with a FULL pointer sequence (`pointerenter` →
    `pointermove`, `composed:true`) to reach React's delegated handlers (a lone `pointermove` won't
    register). Force-reveal via DOM (`classList.add('is-visible')`) shows layout only, not
    React-state animation — so **have Simon eyeball the actual motion in his real browser.**
4. **Do EVERY part of a request.** Parse multi-item / screenshot messages into a checklist and
   address each. With a screenshot, identify the *exact* element before editing (e.g. the chevron
   belonged on dropdown rows, not project cards).
5. **Token economy:** don't re-read files already in context · batch edits then build once ·
   prefer `grep` over full reads · prefer `preview_eval` measurements over screenshots (the
   screenshots here render tiny/low-res). Keep CLAUDE.md and edits terse.
6. **Layout determinism:** prefer padding-driven, fixed layouts over `vh`/`min-height`/centered
   heroes — the latter drift with viewport + font height and break gap balance. (The Worked-at
   gap saga; the hero is now padding-driven.)
7. **Glass/motion perf:** never animate `backdrop-filter` or put it on scroll-moving/scaling or
   large surfaces (jank). For frost over a fixed image, blur a *static image copy*. Reserve
   `backdrop-filter` for small, static glass (nav, tooltips, footer). Animate transform/opacity only.
   **Backdrop-filter traps (full mental model in GLASS_DESIGN_SYSTEM.md §8):** any *ancestor* with a
   non-`none` `transform`/`filter`/`will-change`/`contain`/`opacity<1` (even `translateY(0)` /
   `fill-mode: forwards` leftovers) is a "backdrop-root" → kills descendant `backdrop-filter` (frost
   renders nothing). An element's *own* transform is fine — so **animate the glass element itself,
   never a wrapper**, OR decouple the reveal (quick tween on transform, slow on opacity — see
   `REVEAL_SHIFT`). And: **blur is invisible over a smooth backdrop** — "glassy" comes from
   translucency+tint+noise, so **panel opacity is the lever**, not more blur. **On-media chrome**
   (text/pills over project photos) uses the
   `--transparent-light-*` + `--text-on-media`/`--accent-on-media` tokens, NOT glass (it lives on
   transform-scaling cards) and NOT hardcoded rgba.
7b. **CSS source-order trap:** two single-class rules with equal specificity → the *later* one
    wins. A `.hidden { display:none }` defined before `.chip { display:inline-flex }` never hides
    anything. Use a compound selector (`.chip.hidden`) to win regardless of order. (The phantom
    "+1" archive-tag bug.) Same trap with media queries: a base `.x { display:flex }` placed
    *after* `@media (...) { .x { display:grid } }` wins at every width (project text grid, 2026-12-05).
    Put the media rule after the base rule.
7c. **CSS override traps (2026-12-02, cost real round trips):** (a) colour utilities like
    `text-color-primary` are `!important` *inside a cascade layer*, which beats any plain
    `!important` you write → override the **token variable** on the element instead
    (`--text-color-primary: …`). (b) An element running a `fill-mode: both` animation on
    `transform` ignores hover/JS transforms → move the hover onto a child/wrapper, or use the
    separate `translate`/`scale` properties. (c) Pseudo-elements don't inherit the bar's
    `corner-shape` → `corner-shape: inherit` on rims so they follow the parent's curve.
    (d) A text-roll window exactly one line tall lets descenders peek back in → pad each copy.
    (e) Blend modes inside a `backdrop-filter` element only blend with the glass, not the page.
    (f) When scripting edits by string index, check the match is unique: `.fadeColor {` matched a
    combined `.fadeBlur,\n.fadeColor {` selector and zeroed the hero fade.
    (g) Concentric corners need the same `corner-shape` too: a squircle inside a
    `round` parent never looks concentric. Since 2026-12-02 the whole site is plain round
    (no `corner-shape` at all): don't reintroduce squircles.
8. **Accuracy / no fabrication:** never invent Simon's real data (employment dates, metrics,
   company facts). Use clearly-flagged placeholders and ask. Over-claiming kills a portfolio.
9. **Git:** never commit/push unless he asks; each batch needs a *fresh* "push" (the auto-mode
   classifier enforces this). End commits with the Co-Authored-By trailer.
   **Before EVERY push — sync-check first (multiple sessions write to `main`):** `git fetch`,
   then if behind upstream, *stop* — run `git log HEAD..@{u} --oneline` to see what the other
   session/push did, integrate (`git pull --rebase origin main`), rebuild & re-verify in the
   browser, *then* push. A committed PreToolUse hook (`.claude/settings.json`) auto-blocks any
   `git push` while behind, but do this review consciously, don't just rely on the block.
   **Sessions share ONE checkout (no worktree isolation), so Simon's rule is: work ONE session
   at a time on this repo** — finish/close one before starting the next. That avoids collisions
   entirely. *Fallback for when sessions DO overlap* (you'll see other sessions' uncommitted edits
   + untracked files in the tree): when committing, **stage only the files YOU changed this
   session, by explicit path — never `git add -A`/`git add .`.** `git diff <file>` each first to
   confirm it's only your change (CSS/JSX get co-edited); **skip any file entangled with another
   session's work or that imports an untracked file** (committing it alone breaks the build — e.g.
   a page importing a not-yet-committed component). Hold those for a coordinated push and say so.
10. **Learn continuously, proactively (don't wait to be told).** Treat every message as a
    learning signal. When Simon states a preference, corrects me, rejects something, reveals a
    fact about himself, or sets a working style, **persist it immediately** to the right place:
    persona/process facts → project memory; taste/refs → `DESIGN_KNOWLEDGE §6` (rejections →
    §6.8); design decisions → `DESIGN_LOG`; working rules → here in `CLAUDE.md`. Keep it terse.
    Goal: never re-learn the same lesson or make him repeat himself.
11. **Fan out to agents/swarms proactively — but only for the right shape of work.** Don't wait to
    be asked. **Auto-fan-out** when work is *independent + parallel*: multi-topic research, broad
    audits (one agent per page/file), exploring several design directions to compare, or large
    repo-wide sweeps/migrations. For a big/expensive swarm, state the rough scope first. **Stay
    solo** (no agents) for the common case here: small sequential design tweaks, anything needing
    live in-browser verification (agents can't see the preview), or tightly-coupled back-and-forth
    — a swarm there is slower and burns far more tokens. Default = solo; reach for a swarm when the
    task genuinely splits into parallel chunks.
12. **Variant explorations: ONE round, then converge (the experience-section saga, 2026-09-05).**
    Three rounds × 5 variants were all deleted; what shipped was the original table + micro-craft.
    After the first round Simon had already picked the quietest option — converge on his first
    signal instead of generating new species. "Boring"/"be explorative" does NOT mean go bigger:
    display-type showpieces and borrowed award-site patterns (Snellenberg/Cuberto) read as
    *templated* to him. On a rejection with unclear direction, **ask for ONE reference he loves
    before building more** (§6.8 has the full post-mortem). Trust DESIGN_KNOWLEDGE §6.7/6.8 over
    a single frustrated message.
13. **Keep the Design System page + docs in sync with EVERY change (Simon's standing request).**
    Whenever you change a token, component, material, or visual treatment, in the SAME batch
    update **(a)** the live Design System page (`StyleGuide.jsx` → `/design-system`) so it *shows*
    the new look/values, and **(b)** the owning doc (`DESIGN_SYSTEM.md` / `GLASS_DESIGN_SYSTEM.md`,
    + `DESIGN_LOG.md` for the decision). The DS page is the public showcase — a stale page reads as
    broken. Don't wait to be asked; treat "done" as including the page + docs. (E.g. the spacing
    scale page was missing `164` for a whole session because this wasn't done.)

14. **Dark only for visitors, but always check light (Simon, 2026-12-05).** The light/dark switch is
    hidden (`SHOW_THEME_SWITCH` in `Header.jsx`) and everyone gets dark. Light mode still exists:
    open any page with `?theme=light` and check every change there too, until he is happy with it.

## 4. Build · verify · deploy
- `npm run build` → (`pkill -f "vite preview"`) → `npm run preview -- --port 4173`.
- Lint: `npm run lint` (ESLint). Every PR to `main` runs lint + build in GitHub Actions (`pr-checks.yml`, 2026-12-03). No test suite — verify visually in-browser (above).
- Verify with the Claude_Preview MCP: resize desktop (1440×900), `await document.fonts.ready`,
  inspect computed styles. Re-check responsive at mobile when layout-relevant.
- Deploy = push a branch → PR → merge to `main`; confirm with `gh run watch <id> --exit-status`.
  `main` is protected by a GitHub ruleset ("Protect main", 2026-09-27): direct pushes, force-pushes
  and deletion are rejected; a PR is required (0 approvals — Simon is solo, can't self-approve).
  Run the merge and `gh run watch` in the background: a deploy outlasts the 2-minute command limit.

## 5. Growing the vision / design system (Simon's self-learning taste model)
- New design reference from Simon (URL / "add this to design inspi") → **quick capture only** (his
  explicit 2026-09 rule): one bullet in **DESIGN_KNOWLEDGE §6.1** with **link + one-line description +
  category** (plus what he liked, if he said). **Nothing more — no dossier, no fingerprint re-derive, no
  deep site analysis** unless he explicitly asks for a deep study. **Learn
  the *way* a design works, not its colors.** Log any rejection as an anti-pattern in §6.8. §6 is Simon's
  **portable taste model** — keep it self-contained so it can seed *future* projects, not just this one.
- Design-system work → extend tokens/components in **DESIGN_SYSTEM.md** + the style guide page,
  keeping the two-tier (primitive → semantic) token model.
