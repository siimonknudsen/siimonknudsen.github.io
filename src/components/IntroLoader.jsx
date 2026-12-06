import { useState, useEffect } from 'react'
import { useReducedMotion } from './motion'
import styles from './IntroLoader.module.css'
import { INTRO_SEEN_KEY as SEEN_KEY, endIntro, introPlaying } from '../lib/intro'

// The intro is its own scene, then the hero (Simon, 2026-12-05: "an appear and
// disappear for the load and then the appearance of the hero after"):
//   0. a blank black screen for BLANK_MS
//   1. the name and its line fade in (IntroLoader.module.css, groupIn)
//   2. the line fills left to right over FILL_MS
//   3. once it is full and the hero photo + fonts are ready, a HOLD_MS beat,
//      then the name and line fade out over OUT_MS
//   4. the overlay (the page's own ground colour) goes, and only then does
//      the hero opening start (endIntro).
// About 500 + 2400 + 200 + 600 ≈ 3.7s before the hero starts.
const BLANK_MS = 500 // keep in sync with the groupIn delay in the CSS
const FILL_MS = 2400
const HOLD_MS = 200
const OUT_MS = 600 // keep in sync with .leave .group in the CSS
// The hero photo the opening starts on. The loader waits for it to decode (and
// for the fonts), at most READY_CAP_MS once the line is full, so the photo
// never pops in during its fade on a slow phone.
const BG_SRC = `${import.meta.env.BASE_URL}hero-inline/bg.jpg`
const READY_CAP_MS = 1500

// Even pace for the fill: no long crawl at the end.
const easeInOut = (t) => 0.5 - Math.cos(Math.PI * t) / 2

/**
 * IntroLoader — first-load intro: "Simon Knudsen" with a thin line under it
 * that fills from left to right (Simon, 2026-12-06: back to the first loader,
 * after nekohealth.com; the 72-tick ring with a percentage, 2026-12-02 to
 * 2026-12-06, is retired). Monochrome, no brand hue.
 *
 * Runs on a fixed clock, not on real loading (plus the capped wait for the
 * hero photo). Shows once per browser session, locks scroll while visible,
 * and is skipped entirely under reduced motion.
 */
function IntroLoader() {
  const reduced = useReducedMotion()
  // 'loading' → 'leaving' (name and line fade out) → 'gone' (unmounted, hero starts)
  // Decided before the first frame (lib/intro.js knows: seen this session,
  // or reduced motion), so a reduced-motion visitor never sees a flash of it.
  const [phase, setPhase] = useState(() => (introPlaying() ? 'loading' : 'gone'))
  const [fill, setFill] = useState(0)

  useEffect(() => {
    if (phase === 'gone') return
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* ignore */
    }

    // Reduced motion: skip the animation, reveal immediately.
    if (reduced) {
      setPhase('gone')
      return
    }

    // Start fetching the hero photo now (front page only), and know when it
    // and the fonts are ready, capped so a slow network never hangs the intro.
    const onHome = window.location.pathname === import.meta.env.BASE_URL
    let pic = null
    if (onHome) {
      pic = new Image()
      pic.src = BG_SRC
    }
    const assetsReady = Promise.all([pic ? pic.decode().catch(() => {}) : null, document.fonts.ready])

    // The loader runs on its own clock: it only advances while frames are
    // drawn, at most 50ms per frame. A tab opened in the background, or one
    // switched away mid-fill, picks up where it left off instead of jumping
    // to a full line.
    let clock = 0
    let last = null
    let raf = 0
    let leaveTimer = 0
    let goneTimer = 0
    let capTimer = 0
    let cancelled = false
    let exitQueued = false

    const tick = (now) => {
      if (cancelled) return
      if (last !== null) clock += Math.min(now - last, 50)
      last = now
      const t = clock - BLANK_MS
      if (t < 0) {
        raf = requestAnimationFrame(tick)
        return
      }
      const value = easeInOut(Math.min(1, t / FILL_MS))
      setFill(value)
      if (value >= 1 && !exitQueued) {
        // The line is full: queue the exit for when the photo and fonts are
        // ready (usually already), waiting at most READY_CAP_MS, counted from
        // here on the loader's own clock.
        exitQueued = true
        Promise.race([
          assetsReady,
          new Promise((r) => { capTimer = setTimeout(r, READY_CAP_MS) }),
        ]).then(() => {
          if (cancelled) return
          leaveTimer = setTimeout(() => setPhase('leaving'), HOLD_MS)
          goneTimer = setTimeout(() => setPhase('gone'), HOLD_MS + OUT_MS)
        })
        // Stop drawing frames once the line is full.
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      clearTimeout(leaveTimer)
      clearTimeout(goneTimer)
      clearTimeout(capTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The hero opening starts only once the loader has fully left.
  useEffect(() => {
    if (phase === 'gone') endIntro()
  }, [phase])

  // While the loader is up: no scrolling, and the page under it can't be
  // reached with the keyboard (inert). Both lift in the same frame the
  // overlay goes, when everything under it is still at opacity 0, so the
  // scrollbar coming back (Windows) never nudges the name sideways.
  // Keyed on phase (the component stays mounted as null).
  useEffect(() => {
    const up = phase !== 'gone'
    const shell = document.getElementById('main-content')?.parentElement
    const skip = document.querySelector('.skip-link')
    document.body.style.overflow = up ? 'hidden' : ''
    shell?.toggleAttribute('inert', up)
    skip?.toggleAttribute('inert', up)
    return () => {
      document.body.style.overflow = ''
      shell?.removeAttribute('inert')
      skip?.removeAttribute('inert')
    }
  }, [phase])

  if (phase === 'gone') return null

  return (
    // Readable by screen readers: the page under it is inert while it is up,
    // so "Loading" is the one thing they find. The name and line are hidden
    // from them.
    <div
      className={`${styles.overlay} ${phase === 'leaving' ? styles.leave : ''}`}
      role="status"
    >
      <span className={styles.srOnly}>Loading</span>
      <div className={styles.group} aria-hidden="true">
        <span className={styles.name}>Simon Knudsen</span>
        <span className={styles.track}>
          <span className={styles.fill} style={{ transform: `scaleX(${fill})` }} />
        </span>
      </div>
    </div>
  )
}

export default IntroLoader
