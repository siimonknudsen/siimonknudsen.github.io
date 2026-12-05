import { useEffect, useState } from 'react'
import Button from './buttons/Button'
import { useReducedMotion } from './motion'
import { Link } from 'react-router-dom'
import { getConsent, setConsent, loadClarity, withdrawClarity, CONSENT_OPEN_EVENT } from '../lib/consent'
import { introPlaying } from '../lib/intro'
import styles from './CookieConsent.module.css'

// Slide in once the front page's opening has played (Simon, 2026-12-05:
// photo, words, logos at 1.8s, then the nav bar at 2.0s, about 90% in by
// 2.45s), counted from when the intro loader leaves. 3.1s since 2026-12-06
// (Simon: the opening paused too long; was 3.7s, before that 4.4s and
// 1400ms), so the gap after the nav stays the same.
const APPEAR_MS = 3100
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

  // The Privacy page can open the banner again at any time.
  useEffect(() => {
    const open = () => setPhase('in')
    window.addEventListener(CONSENT_OPEN_EVENT, open)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open)
  }, [])

  const dismiss = (choice) => {
    setConsent(choice)
    if (choice === 'accepted') loadClarity()
    else withdrawClarity()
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
      {/* Pentagram's smoked-glass card (Simon, 2026-12-06), with the site's
          own buttons: Decline (borderless) then Accept, on the right. */}
      <h2 id="cookie-consent-title" className={`type-body-lg-strong ${styles.title}`}>
        We value your privacy
      </h2>
      <p id="cookie-consent-desc" className={`type-body ${styles.body}`}>
        We use cookies to improve this site and analyse our traffic. By
        clicking &ldquo;Accept&rdquo;, you consent to our
        use of cookies.{' '}
        <Link to="/privacy" className={styles.more}>
          Privacy
        </Link>
      </p>
      <div className={styles.actions}>
        <Button variant="ghost" size="md" className={`${styles.btn} ${styles.decline}`} onClick={() => dismiss('declined')}>
          Decline
        </Button>
        <Button variant="primary" size="md" className={styles.btn} onClick={() => dismiss('accepted')}>
          Accept
        </Button>
      </div>
    </section>
  )
}

export default CookieConsent
