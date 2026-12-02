import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { REFS_1 } from '../components/home/hero/lab/refs1'
import { REFS_2 } from '../components/home/hero/lab/refs2'
import { REFS_3 } from '../components/home/hero/lab/refs3'
import styles from './HeroLab.module.css'

/**
 * /hero-lab — an unlinked page for comparing front-page hero variants.
 * One variant shows at a time (so only one light-field canvas ever runs);
 * pick with the bar at the bottom, the arrow keys, or `?v=<number>`.
 * Every variant uses only real content from the live site.
 */
// Grouped by where the reference came from (numbering matches
// research/design/hero-references.html for 1-50).
const group = (n) => (n <= 11 ? 'Your favourites' : n <= 46 ? 'Mobbin' : n <= 50 ? 'Designer sites' : n <= 80 ? 'Product designer portfolios' : 'From your Figma')
const VARIANTS = [...REFS_1, ...REFS_2, ...REFS_3].map((v, i) => ({ ...v, dir: group(i + 1) }))

function initial() {
  const n = Number(new URLSearchParams(window.location.search).get('v'))
  return Number.isInteger(n) && n >= 1 && n <= VARIANTS.length ? n - 1 : 0
}

function HeroLab() {
  const [i, setI] = useState(initial)
  const [listOpen, setListOpen] = useState(false)

  const go = useCallback((n) => {
    const next = (n + VARIANTS.length) % VARIANTS.length
    setI(next)
    const url = new URL(window.location.href)
    url.searchParams.set('v', String(next + 1))
    window.history.replaceState(null, '', url)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select')) return
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
      if (e.key === 'Escape') setListOpen(false)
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

  const v = VARIANTS[i]
  const Variant = v.C
  const groups = [...new Set(VARIANTS.map((x) => x.dir))]

  return (
    <div className={styles.lab}>
      {/* keyed so each switch remounts and replays the entrance */}
      <Variant key={i} />

      {/* Portaled to <body>: inside <main> the footer's stacking context paints over it. */}
      {createPortal(
      <>
      <nav className={`glass ${styles.bar}`} aria-label="Hero variants">
        <button type="button" className={styles.arrow} onClick={() => go(i - 1)} aria-label="Previous variant">←</button>
        <button type="button" className={styles.label} onClick={() => setListOpen((o) => !o)} aria-expanded={listOpen}>
          <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
          <span className={styles.name}>{v.name}</span>
          <span className={styles.ref}>after {v.ref}</span>
        </button>
        <button type="button" className={styles.arrow} onClick={() => go(i + 1)} aria-label="Next variant">→</button>
      </nav>

      {listOpen && (
        <div className={`glass-panel ${styles.list}`} role="dialog" aria-label="All variants">
          {groups.map((g) => (
            <div key={g} className={styles.group}>
              <p className={styles.groupName}>{g}</p>
              {VARIANTS.map((x, n) =>
                x.dir === g ? (
                  <button
                    type="button"
                    key={n}
                    className={`${styles.item} ${n === i ? styles.active : ''}`}
                    onClick={() => {
                      go(n)
                      setListOpen(false)
                    }}
                  >
                    <span className={styles.num}>{String(n + 1).padStart(2, '0')}</span> {x.name}
                  </button>
                ) : null,
              )}
            </div>
          ))}
        </div>
      )}
      </>,
      document.body,
      )}
    </div>
  )
}

export default HeroLab
