# TODO — open items

Living list of known open tasks. Most are **waiting on Simon's input/assets** (rule:
never fabricate his real data). Check this at session start; prune when done.

## Waiting on Simon

- [ ] **Project pages: section label over the text** (2026-12-05). The section-progress
  label (right edge, 1024px+) passes over the line ends of the right-half text for a
  moment; long step names reach ~210px in. Simon chose no margin. Options if it bothers
  him later: wrap long labels to two lines, or fade the label while it sits over text.

- [ ] **Future idea: a funny 3D version of Simon** (2026-12-03). A playful 3D figure of him doing something funny, e.g. on the About page. Reference: astapable.com/about (DESIGN_KNOWLEDGE §6.1). Needs Simon: a 3D scan or model, and what he should be doing.
- [ ] **Skill card pause motions: polish** (2026-12-03). Calm motion in the hold
  (5s) and rest (6s) pauses, via SkillArt `idle()` + SkillCard.module.css. On: AI,
  Frontend, Research. Off (`off: true`, settings kept): UI, Design Systems,
  Prototyping, Data. UX's was removed (Simon didn't like it). Polish card by card.
- [ ] **About "How I work" copy** is a draft written by Claude from his roles and
  skills; Simon said "fine for now" (2026-12-03). Replace with his own words.
- [ ] **CV PDF** — the About "Download CV" button links to `simon-knudsen-cv.pdf`,
  which doesn't exist in `public/` → live 404 for anyone clicking. Either drop the
  real PDF in `public/` (keep that exact filename) or remove the button.
  (`src/pages/About.jsx` ~line 159.)
- [ ] **Social-share image (og:image)** — currently `simon-virtual.png` at 225×226;
  link previews on LinkedIn/iMessage/Slack look low-quality. Needs a proper
  **1200×630** image (e.g. name + title on the site's dark surface, or a hero shot).
  Update the `og:image` / `twitter:image` meta in `index.html`.
- [ ] **Design-system Patterns demo metric** — the on-media chrome card on
  `/design-system` shows a placeholder **"+38% revenue"** chip. Swap for a real,
  approved metric or a neutral label. (`src/pages/StyleGuide.jsx`, Patterns section.)
- [ ] **Aarstiderne campaign imagery** — the archive project has no images
  (`noMedia: true` in `src/components/projects/ProjectGrid.jsx` skips all requests).
  When Simon provides a hero: drop it in
  `public/projects/aarstiderne-campaign/images/`, run
  `node scripts/optimize-images.mjs`, remove the `noMedia` flag.
- [ ] **Case-study outcome metrics** — project pages keep outcomes qualitative on
  purpose; exact numbers still need Simon's real data per project.

## Parked ideas (Simon's call, not scheduled)

- [ ] **Experience as a one-line ledger** — alternative layout for the About page's
  Experience section, saved 2026-09-14 from **ayurchenko.xyz**: mark + company on the
  left, role + bare year range hard right, a hairline under every row, no descriptions.
  The dense counterpart to the guglieri.com block layout that shipped. Captured in
  `DESIGN_KNOWLEDGE §6.1`. Not to be built unless Simon asks.

- [ ] **Experience as guglieri-style role blocks** — built 2026-09-14 and reverted the same
  day (Simon kept the ledger table). Mark + dates chip, hairline dividers, his LinkedIn copy,
  Archive `ProjectCard` previews per company. Lives in commit `5a95f8a` on
  `claude/experience-head-14px` if it's ever wanted. Not to be rebuilt unless Simon asks.

- [ ] **Employer logos** — Lenus, Beefit and Zliide have no marks in the repo, so their
  Experience entries render a monogram tile. Drop white-silhouette PNGs into
  `src/assets/logos/employers/` and import them on the entry in `src/pages/About.jsx`.

## Maintenance habits (no action needed now)

- New project images → run `node scripts/optimize-images.mjs` (WebP + menu thumb),
  reference `.webp` in `content.json`.
- Font metrics ever re-tuned → re-bake the binary AND rename the file
  (see DECISIONS.md 2026-06, "Font vertical metrics baked into the binary").
