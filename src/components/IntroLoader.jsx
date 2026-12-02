import { useState, useEffect } from 'react'
import { useReducedMotion } from './motion'
import styles from './IntroLoader.module.css'

const SEEN_KEY = 'intro-seen'
const MIN_MS = 1600 // the count never runs faster than this, so it reads
const FADE_MS = 450 // overlay fade-out
const MAX_WAIT_MS = 3000 // never hold visitors longer than this, loaded or not
const TICKS = 72

// Ease-out: quick start, gentle landing (no bounce).
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * IntroLoader — first-load intro (Simon, 2026-12-02, after a tick-ring
 * reference): a ring of 72 short ticks fills clockwise from the top while a
 * percentage counts up in the middle, then the overlay fades to reveal the
 * site. Monochrome: lit ticks are the primary ink, the rest sit faint.
 *
 * The count is tied to real loading: it eases toward 90% over at least
 * MIN_MS, holds there until the page and its fonts are ready (at most
 * MAX_WAIT_MS), then finishes.
 * Shows once per browser session, locks scroll while visible, and is skipped
 * entirely under reduced motion.
 */
function IntroLoader() {
  const reduced = useReducedMotion()
  // 'loading' → 'done' (fade out) → 'gone' (unmounted)
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'gone'
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return 'gone'
    } catch {
      /* sessionStorage unavailable — show the intro */
    }
    return 'loading'
  })
  const [pct, setPct] = useState(0)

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

    let ready = false
    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }))
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()
    Promise.all([pageLoaded, fontsReady]).then(() => {
      ready = true
    })
    // Safety net: on a slow connection the page's load event can take far
    // longer than any intro should, so finish anyway after MAX_WAIT_MS.
    const readyTimer = setTimeout(() => {
      ready = true
    }, MAX_WAIT_MS)

    const start = performance.now()
    let finishFrom = null // time the final 90→100 run started
    let raf = 0
    let fadeTimer = 0
    let goneTimer = 0

    const tick = (now) => {
      const t = Math.min(1, (now - start) / MIN_MS)
      let value = 90 * easeOut(t)
      if (t >= 1 && ready) {
        if (finishFrom === null) finishFrom = now
        value = 90 + 10 * easeOut(Math.min(1, (now - finishFrom) / 300))
      }
      setPct(value)
      if (value >= 100) {
        fadeTimer = setTimeout(() => setPhase('done'), 150)
        goneTimer = setTimeout(() => setPhase('gone'), 150 + FADE_MS)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(readyTimer)
      clearTimeout(fadeTimer)
      clearTimeout(goneTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Lock scroll while the intro is visible; restore once it's done. The
  // component stays mounted (rendering null), so we key the restore on phase
  // rather than the unmount cleanup, which would never run here.
  useEffect(() => {
    document.body.style.overflow = phase === 'gone' ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [phase])

  if (phase === 'gone') return null

  const lit = Math.round((pct / 100) * TICKS)

  return (
    <div
      className={`${styles.overlay} ${phase === 'done' ? styles.fade : ''}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className={styles.ring}>
        <svg className={styles.ticks} viewBox="0 0 320 320">
          {Array.from({ length: TICKS }, (_, i) => (
            <line
              key={i}
              x1="160"
              y1="12"
              x2="160"
              y2="48"
              className={i < lit ? styles.on : styles.off}
              transform={`rotate(${(i * 360) / TICKS} 160 160)`}
            />
          ))}
        </svg>
        <div className={styles.label}>
          <span className={styles.pct}>{Math.round(pct)}%</span>
          <span className={styles.word}>Loading</span>
        </div>
      </div>
    </div>
  )
}

export default IntroLoader
