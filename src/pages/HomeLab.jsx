import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { HOMES } from '../components/home/hero/lab/homes'
import styles from './HeroLab.module.css'

/**
 * /home-lab — unlinked page: six complete home-page drafts, each grown from a
 * hero Simon picked in /hero-lab (2, 3, 4, 7, 8, 15). `?p=<hero number>`
 * picks one; the bar at the bottom or the arrow keys step through.
 */
function initial() {
  const n = new URLSearchParams(window.location.search).get('p')
  const i = HOMES.findIndex((h) => String(h.n) === n)
  return i >= 0 ? i : 0
}

function HomeLab() {
  const [i, setI] = useState(initial)

  const go = useCallback((n) => {
    const next = (n + HOMES.length) % HOMES.length
    setI(next)
    const url = new URL(window.location.href)
    url.searchParams.set('p', String(HOMES[next].n))
    window.history.replaceState(null, '', url)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [i, go])

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.append(meta)
    return () => meta.remove()
  }, [])

  const h = HOMES[i]
  const Page = h.C
  return (
    <div className={styles.lab}>
      <Page key={i} />
      {createPortal(
        <nav className={`glass ${styles.bar}`} aria-label="Home page drafts">
          <button type="button" className={styles.arrow} onClick={() => go(i - 1)} aria-label="Previous draft">←</button>
          <span className={styles.label}>
            <span className={styles.num}>{typeof h.n === 'number' ? `Hero ${h.n}` : 'Figma'}</span>
            <span className={styles.name}>{h.name}</span>
            <span className={styles.ref}>after {h.ref}</span>
          </span>
          <button type="button" className={styles.arrow} onClick={() => go(i + 1)} aria-label="Next draft">→</button>
        </nav>,
        document.body,
      )}
    </div>
  )
}

export default HomeLab
