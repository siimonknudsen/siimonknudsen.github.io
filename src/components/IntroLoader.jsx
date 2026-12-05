import { useState, useEffect } from 'react'
import { useReducedMotion } from './motion'
import styles from './IntroLoader.module.css'
import { INTRO_SEEN_KEY as SEEN_KEY, endIntro, introPlaying } from '../lib/intro'

// The intro is its own scene, then the hero (Simon, 2026-12-05: "an appear and
// disappear for the load and then the appearance of the hero after"):
//   0. a blank black screen for BLANK_MS (Simon, 2026-12-05: "start with a
//      blank black screen, and then have the loading appear and start")
//   1. the ring fades in (IntroLoader.module.css, ringIn, delayed the same)
//   2. the count runs 0→100 over COUNT_MS; each tick takes GROW_MS to grow
//      from short to long once the count passes it, so at 100% the last ticks
//      are still growing ("the last line is still animating to full")
//   3. once the last tick looks full (97% grown: the last 3% is under a
//      pixel) and the hero photo + fonts are ready, a HOLD_MS beat, then the
//      ring fades out over RING_OUT_MS (motion review, 2026-12-05: waiting
//      for exactly 100% left the ring frozen for about 0.5s)
//   4. the overlay (the page's own ground colour) goes, and only then does
//      the hero opening start (endIntro).
// About 500 + 2220 + 620 + 200 + 600 ≈ 4.1s before the hero starts (was 3s,
// with the hero starting under the fading loader).
const BLANK_MS = 500 // keep in sync with the ringIn delay in the CSS
const COUNT_MS = 2400
const GROW_MS = 900
const HOLD_MS = 200
const RING_OUT_MS = 600 // keep in sync with .leave .ring in the CSS
// The hero photo the opening starts on. The loader waits for it to decode (and
// for the fonts), at most READY_CAP_MS once the ring looks full, so the photo never pops
// in during its fade on a slow phone.
const BG_SRC = `${import.meta.env.BASE_URL}hero-inline/bg.jpg`
const READY_CAP_MS = 1500
const TICKS = 72
// Tick geometry in the 320 viewBox: every tick starts at the same inner
// radius (y 48) and grows outward from SHORT to LONG.
const INNER_Y = 48
const SHORT = 14
const LONG = 36

// Ease-out: quick start, gentle landing (no bounce). Used for each tick's grow.
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
// Even pace for the count itself: no long crawl near 100.
const easeInOut = (t) => 0.5 - Math.cos(Math.PI * t) / 2

/**
 * IntroLoader — first-load intro (Simon, 2026-12-02, after a tick-ring
 * reference): a ring of 72 short ticks fills clockwise from the top while a
 * percentage counts up in the middle. Loaded ticks are long and full ink;
 * not-yet-loaded ticks are short and faint. Monochrome, no brand hue.
 *
 * Runs on a fixed clock, not on real loading (plus the capped wait for the
 * hero photo). Shows once per browser session, locks scroll while visible,
 * and is skipped entirely under reduced motion.
 */
function IntroLoader() {
  const reduced = useReducedMotion()
  // 'loading' → 'leaving' (ring fades out) → 'gone' (unmounted, hero starts)
  // Decided before the first frame (lib/intro.js knows: seen this session,
  // or reduced motion), so a reduced-motion visitor never sees a flash of it.
  const [phase, setPhase] = useState(() => (introPlaying() ? 'loading' : 'gone'))
  const [pct, setPct] = useState(0)
  const [grows, setGrows] = useState(() => new Array(TICKS).fill(0))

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
    // switched away from mid-count, picks up where it left off instead of
    // jumping to 100% with all the ticks growing at once.
    let clock = 0
    let last = null
    let raf = 0
    let leaveTimer = 0
    let goneTimer = 0
    let capTimer = 0
    let cancelled = false
    let exitQueued = false
    // When the count passed each tick (ms from start), so each grows on its own clock.
    const passed = new Array(TICKS).fill(null)

    const tick = (now) => {
      if (cancelled) return
      if (last !== null) clock += Math.min(now - last, 50)
      last = now
      const t = clock - BLANK_MS
      if (t < 0) {
        raf = requestAnimationFrame(tick)
        return
      }
      const value = 100 * easeInOut(Math.min(1, t / COUNT_MS))
      const front = (value / 100) * TICKS
      const next = passed.map((p, i) => {
        if (p === null && front > i) passed[i] = p = t
        return p === null ? 0 : easeOut(Math.min(1, (t - p) / GROW_MS))
      })
      setPct(value)
      setGrows(next)
      if (next[TICKS - 1] >= 0.97 && !exitQueued) {
        // The ring looks full: queue the exit for when the photo and fonts
        // are ready (usually already), waiting at most READY_CAP_MS. The cap
        // starts here, on the loader's own clock (code review, 2026-12-05: it
        // used to start at mount on the wall clock, so a tab opened in the
        // background had used it up before the ring had drawn a frame).
        exitQueued = true
        Promise.race([
          assetsReady,
          new Promise((r) => { capTimer = setTimeout(r, READY_CAP_MS) }),
        ]).then(() => {
          if (cancelled) return
          leaveTimer = setTimeout(() => setPhase('leaving'), HOLD_MS)
          goneTimer = setTimeout(() => setPhase('gone'), HOLD_MS + RING_OUT_MS)
        })
      }
      // Stop drawing frames once the last tick is fully grown, instead of
      // re-rendering 72 lines while waiting.
      if (next[TICKS - 1] >= 1) return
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
  // scrollbar coming back (Windows) never nudges the ring sideways.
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
    // Readable by screen readers (code review, 2026-12-05): the page under
    // it is inert while it is up, so "Loading" is the one thing they find,
    // instead of an empty page. The ticks and the number, which changes every
    // frame, stay hidden from them.
    <div
      className={`${styles.overlay} ${phase === 'leaving' ? styles.leave : ''}`}
      role="status"
    >
      <div className={styles.ring}>
        <svg className={styles.ticks} viewBox="0 0 320 320" aria-hidden="true">
          {grows.map((g, i) => (
            <TickLine key={i} i={i} grow={g} />
          ))}
        </svg>
        <div className={styles.label}>
          {/* The number is centred on its own; the % hangs off its right
              edge (CSS .unit), so it doesn't pull the number off centre.
              The number holds
              at 99 until the last tick is 90% grown, so 100% lands as the
              ring completes, one clean beat (motion review, 2026-12-05). */}
          <span className={styles.pct} aria-hidden="true">
            <span className={styles.digits}>
              {Math.min(Math.round(pct), grows[TICKS - 1] >= 0.9 ? 100 : 99)}
              <span className={styles.unit}>%</span>
            </span>
          </span>
          <span className={styles.word}>Loading</span>
        </div>
      </div>
    </div>
  )
}

// One tick: `grow` 0 = short and faint (not loaded), 1 = long and full ink.
function TickLine({ i, grow }) {
  const len = SHORT + (LONG - SHORT) * grow
  return (
    <line
      x1="160"
      y1={INNER_Y - len}
      x2="160"
      y2={INNER_Y}
      strokeOpacity={0.16 + 0.84 * grow}
      transform={`rotate(${(i * 360) / TICKS} 160 160)`}
    />
  )
}

export default IntroLoader
