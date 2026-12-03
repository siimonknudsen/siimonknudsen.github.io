/**
 * Whether the first-load intro (IntroLoader) is on screen. Worked out once,
 * when the app loads, so the hero knows before anything renders.
 *
 * The hero's opening animation used to play hidden under the intro: the
 * words finished rising at about 1.7s, the intro leaves at 3s. A first visit
 * (every visit on a phone, in practice) never saw it (Simon, 2026-12-03:
 * "make sure the hero animation also happens on mobile"). Now the hero waits:
 * while the intro plays, <html> has the `intro-playing` class (the hero's
 * words pause on it), and `intro-done` fires when the intro starts to fade.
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

export const introPlaying = () => playing

export function endIntro() {
  if (!playing) return
  playing = false
  document.documentElement.classList.remove('intro-playing')
  window.dispatchEvent(new Event('intro-done'))
}
