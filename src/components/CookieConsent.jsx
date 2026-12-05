import { useEffect, useState } from 'react'
import Button from './buttons/Button'
import { useReducedMotion } from './motion'
import { getConsent, setConsent, loadClarity } from '../lib/consent'
import { introPlaying } from '../lib/intro'
import styles from './CookieConsent.module.css'

// Slide in once the front page's opening has played (Simon, 2026-12-05:
// photo, words, logos at 2.3s, then the nav bar at 2.6s, about 90% in by
// 3.05s), counted from when the intro loader leaves. 3.7s since the motion
// review (2026-12-05; was 4.4s, which left a loose 1s gap after the nav;
// before that 1400ms, in the middle of the opening).
const APPEAR_MS = 3700
const EXIT_MS = 150 // keep in sync with .exit transition (--dur-fast; was 320, so the card sat invisible for 170ms)

/**
 * CookieConsent — a calm, on-brand consent card (bottom-left). Nothing is
 * tracked until the visitor taps Accept; Decline loads nothing. The choice is
 * remembered (localStorage), so the banner only ever shows to undecided
 * visitors. Honest, gated, reduced-motion safe.
 */
function CookieConsent() {
  const reduced = useReducedMotion()
  // 'hidden' → 'in' (visible) → 'out' (animating away) → unmounted
  const [phase, setPhase] = useState('hidden')

  // Only surface the banner to visitors who haven't decided yet.
  useEffect(() => {
    if (getConsent()) return // already accepted or declined — stay silent
    let t
    const start = () => {
      t = setTimeout(() => setPhase('in'), reduced ? 0 : APPEAR_MS)
    }
    if (introPlaying()) window.addEventListener('intro-done', start, { once: true })
    else start()
    return () => {
      window.removeEventListener('intro-done', start)
      clearTimeout(t)
    }
  }, [reduced])

  const dismiss = (choice) => {
    setConsent(choice)
    if (choice === 'accepted') loadClarity()
    if (reduced) {
      setPhase('done')
      return
    }
    setPhase('out')
    setTimeout(() => setPhase('done'), EXIT_MS)
  }

  if (phase === 'hidden' || phase === 'done') return null

  return (
    <section
      className={`glass-panel ${styles.card} ${phase === 'in' ? styles.in : ''} ${
        phase === 'out' ? styles.exit : ''
      }`}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <h2 id="cookie-consent-title" className={`type-body-xl ${styles.title}`}>
        I use <span aria-hidden="true">🍪</span> cookies
      </h2>
      <p id="cookie-consent-desc" className={`type-body-sm ${styles.body}`}>
        I use cookies to understand how you navigate this site and what topics
        interest you most. No ads, no data sold — ever.
      </p>
      <div className={styles.actions}>
        <Button
          variant="primary"
          className={styles.pill}
          onClick={() => dismiss('accepted')}
        >
          Accept
        </Button>
        <Button
          variant="ghost"
          className={`${styles.pill} ${styles.decline}`}
          onClick={() => dismiss('declined')}
        >
          Decline
        </Button>
      </div>
    </section>
  )
}

export default CookieConsent
