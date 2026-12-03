import { useState, useEffect } from 'react'
import { useReducedMotion } from './motion'
import styles from './IntroLoader.module.css'
import { INTRO_SEEN_KEY as SEEN_KEY, endIntro } from '../lib/intro'
// Always exactly 3s on screen before the fade starts (Simon, 2026-12-02; was a
// 1.5s minimum tied to real loading). The count runs 0→100 over COUNT_MS,
// then a HOLD_MS pause at 100%: 2850 + 150 = 3000.
const COUNT_MS = 2850
const HOLD_MS = 150
const FADE_MS = 450 // overlay fade-out
const TICKS = 72
// Tick geometry in the 320 viewBox: every tick starts at the same inner
// radius (y 48) and grows outward from SHORT to LONG as the fill passes it.
const INNER_Y = 48
const SHORT = 14
const LONG = 36
// The grow is spread over this many ticks, so the leading edge is a smooth
// ramp (short → long) rather than one tick switching on.
const RAMP = 5

// Ease-out: quick start, gentle landing (no bounce).
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/**
 * IntroLoader — first-load intro (Simon, 2026-12-02, after a tick-ring
 * reference): a ring of 72 short ticks fills clockwise from the top while a
 * percentage counts up in the middle, then the overlay fades to reveal the
 * site. Loaded ticks are long and full ink; not-yet-loaded ticks are short
 * and faint; each tick grows smoothly from short to long as the fill passes
 * it (Simon, 2026-12-02). Monochrome, no brand hue.
 *
 * The count runs on a fixed clock (always 3s), not on real loading.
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

    const start = performance.now()
    let raf = 0
    let fadeTimer = 0
    let goneTimer = 0

    const tick = (now) => {
      const value = 100 * easeOut(Math.min(1, (now - start) / COUNT_MS))
      setPct(value)
      if (value >= 100) {
        fadeTimer = setTimeout(() => setPhase('done'), HOLD_MS)
        goneTimer = setTimeout(() => setPhase('gone'), HOLD_MS + FADE_MS)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(fadeTimer)
      clearTimeout(goneTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Let the hero start its opening as the intro begins to fade.
  useEffect(() => {
    if (phase !== 'loading') endIntro()
  }, [phase])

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

  // Fill front, in ticks. Runs RAMP past the end so the last ticks finish growing at 100%.
  const front = (pct / 100) * (TICKS + RAMP)

  return (
    <div
      className={`${styles.overlay} ${phase === 'done' ? styles.fade : ''}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className={styles.ring}>
        <svg className={styles.ticks} viewBox="0 0 320 320">
          {Array.from({ length: TICKS }, (_, i) => (
            <TickLine key={i} i={i} grow={easeOut(Math.min(1, Math.max(0, (front - i) / RAMP)))} />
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
