import { reopenConsent } from '../lib/consent'
import usePageTitle from '../hooks/usePageTitle'
import Button from '../components/buttons/Button'
import styles from './Privacy.module.css'

/**
 * Privacy — what the cookie banner's choice means, and a way to change it
 * (Simon, 2026-12-06, from the cookie banner review: taking consent back must
 * be as easy as giving it). Only facts about what this site actually loads.
 */
function Privacy() {
  usePageTitle('Privacy')
  return (
    <section className={styles.page}>
      <h1 className={`type-heading text-color-primary ${styles.title}`}>Privacy</h1>

      <div className={styles.block}>
        <h2 className={`type-body-lg-strong text-color-primary ${styles.label}`}>Cookies</h2>
        <p className="type-body-lg text-color-secondary">
          Only if you click Accept, this site loads Microsoft Clarity. It shows how pages are used: the
          pages you visit, clicks, scrolling and mouse movement, and your browser and device type. Clarity
          sets its own cookies to recognise a returning visitor. If you decline, Clarity is not loaded and
          no cookies are set.
        </p>
        <p className="type-body-lg text-color-secondary">
          There is no advertising, and we don&apos;t sell your data. Microsoft handles Clarity data under
          its own{' '}
          <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className={styles.link}>
            privacy statement
          </a>
          .
        </p>
      </div>

      <div className={styles.block}>
        <h2 className={`type-body-lg-strong text-color-primary ${styles.label}`}>Your choice</h2>
        <p className="type-body-lg text-color-secondary">
          Your choice is saved in your browser, not in a cookie. You can change it at any time.
        </p>
        <div>
          <Button variant="primary" onClick={reopenConsent}>
            Change cookie choice
          </Button>
        </div>
      </div>

      <div className={styles.block}>
        <h2 className={`type-body-lg-strong text-color-primary ${styles.label}`}>Hosting</h2>
        <p className="type-body-lg text-color-secondary">
          The site is hosted on GitHub Pages, which, like any web host, receives your IP address when you
          load a page.
        </p>
      </div>

      <div className={styles.block}>
        <h2 className={`type-body-lg-strong text-color-primary ${styles.label}`}>Questions</h2>
        <p className="type-body-lg text-color-secondary">
          Email{' '}
          <a href="mailto:simonoverlund@hotmail.com" className={styles.link}>
            simonoverlund@hotmail.com
          </a>
          .
        </p>
      </div>
    </section>
  )
}

export default Privacy
