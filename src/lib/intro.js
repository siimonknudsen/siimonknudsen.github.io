/**
 * Whether the first-load intro (IntroLoader) is on screen. Worked out once,
 * when the app loads, so the hero knows before anything renders.
 *
 * The hero's opening animation used to play hidden under the intro: the
 * words finished rising before the intro left. A first visit
 * (every visit on a phone, in practice) never saw it (Simon, 2026-12-03:
 * "make sure the hero animation also happens on mobile"). Now the hero waits:
 * while the intro plays, <html> has the `intro-playing` class (the hero's
 * words pause on it), and `intro-done` fires once the intro has fully left
 * (2026-12-05; it used to fire as the intro started to fade).
 */
export const INTRO_SEEN_KEY = 'intro-seen'

let playing = (() => {
  if (typeof window === 'undefined') return false
  try {
    if (sessionStorage.getItem(INTRO_SEEN_KEY)) return false
  } catch {
    /* sessionStorage unavailable: the intro shows */
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})()

if (playing) document.documentElement.classList.add('intro-playing')

// Whether the app opened on the front page. Decided once, at boot, so the nav
// bar's late entrance (2.0s, after the hero; Header.module.css) never changes
// mid-way when the visitor switches page early: it used to follow whether the
// hero was mounted, so the bar could vanish and glide in again, or pop in.
// A reload in the same tab (intro already seen) keeps the quick 0.2s nav, so
// the bar isn't hidden for 2.0s every time (motion review, 2026-12-05).
if (typeof window !== 'undefined' && playing && window.location.pathname === import.meta.env.BASE_URL && !window.location.hash) {
  document.documentElement.classList.add('opens-home')
}

export const introPlaying = () => playing

export function endIntro() {
  if (!playing) return
  playing = false
  document.documentElement.classList.remove('intro-playing')
  window.dispatchEvent(new Event('intro-done'))
}
