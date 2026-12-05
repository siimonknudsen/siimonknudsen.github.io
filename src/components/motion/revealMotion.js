// ── Reveal motion config — the SINGLE source of truth for scroll-reveal feel ──
// Motion (Framer) tweens. Change it here and every <Reveal>/<Stagger> across
// the site updates. See DESIGN_KNOWLEDGE §4 for
// the appearance-motion best practices this encodes.

// Apple's reveal (Simon, 2026-12-06, from the apple.com/dk/iphone-duo
// analysis: "one shared scroll reveal ... using Apple's numbers"). Every
// <Reveal>/<Stagger> on the site uses it, so the site reads as one system:
//   - rise 30px over 0.7s, fade in over 0.9s, both on easeInOutQuad
//     (cubic-bezier(0.455, 0.03, 0.515, 0.955), the standard fit of the
//     math curve Apple's engine uses)
//   - the fade outlasts the move, so the text has settled before it is solid
//   - 0.15s between staggered items; plays once, never on scroll back
// Before: a calm opacity spring (stiffness 55, damping 18), a 0.5s glide and
// 28px of travel, 90ms apart.
export const REVEAL_EASE = [0.455, 0.03, 0.515, 0.955]

// Opacity: the slower, perceived length of the reveal.
export const REVEAL_FADE = { type: 'tween', duration: 0.9, ease: REVEAL_EASE }

// The move (y / scale) lands sooner than the fade. A transform that is still
// running also switches off backdrop-filter on that element (it becomes its
// own backdrop root), so ending the move first keeps any glass frosted for
// the visible part of the reveal.
export const REVEAL_SHIFT = { type: 'tween', duration: 0.7, ease: REVEAL_EASE }

// How far a fade-up element rises while fading in (px).
export const REVEAL_TRAVEL = 30

// Gap between staggered siblings (ms).
export const REVEAL_STAGGER_MS = 150

// Variant sets per preset. `hidden` → `shown`, driven by the IntersectionObserver
// (useReveal). Only transform + opacity animate (GPU-cheap, 60fps).
export const REVEAL_VARIANTS = {
  'fade-up': { hidden: { opacity: 0, y: REVEAL_TRAVEL }, shown: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } },
  'scale-in': { hidden: { opacity: 0, scale: 0.96 }, shown: { opacity: 1, scale: 1 } },
}
