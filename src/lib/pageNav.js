/**
 * pageNav: whether the page now mounting arrived through the curtain wipe
 * (a real route change) or a fresh load. App's AnimatedRoutes sets it while
 * rendering, before the page renders, so entrance animations on the page can
 * wait for the wipe to lift instead of playing under it (Simon, 2026-12-01).
 */
let viaWipe = false

/** App calls this while rendering a route, before the page renders. */
export function markPageNav(v) {
  viaWipe = v
}

/** The page reads it once, at mount. */
export function cameViaWipe() {
  return viaWipe
}

/** The curtain (App.module.css .wipe, 1150ms) is off the screen by now. */
export const WIPE_CLEAR_MS = 900
