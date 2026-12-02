import { useEffect, useRef, useState } from 'react'
import styles from './TestimonialSpotlight.module.css'

/**
 * TestimonialSpotlight — one recommendation at a time, a 1:1 copy of
 * savee.com's testimonial card (sizes in the CSS): a big quote, then who said it, then dots to switch.
 * Shows each item's verbatim `highlight` excerpt (falls back to its first
 * paragraph). The active pill fills like a timer over 8s, then the next quote
 * shows. The fill drives the switch (its animationend). Hovering does not
 * pause it (Simon, 2026-12-02); keyboard focus still does, so keyboard and
 * screen-reader users can stop it to read (WCAG 2.2.2). Under reduced motion the fill is off, so
 * it never auto-advances. The avatar is a placeholder until real photos exist.
 */
const INTERVAL = 8000

function TestimonialSpotlight({ items }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [prev, setPrev] = useState(-1) // the slide fading out
  const HIDE = 200 // matches the .is-hiding fade in index.css

  const go = (n) => {
    if (n === i) return
    setPrev(i)
    setI(n)
  }
  const next = () => go((i + 1) % items.length)
  const back = () => go((i - 1 + items.length) % items.length)

  // Side swipe on touch screens (Simon, 2026-12-02): swipe left for the next
  // quote, right for the one before. Only a clearly sideways move of 40px+
  // counts, so scrolling the page up and down never switches the quote.
  const touch = useRef(null)
  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    const start = touch.current
    touch.current = null
    if (!start || items.length < 2) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    if (dx < 0) next()
    else back()
  }

  // Drop .is-hiding once the fade is done, so that slide resets to its
  // lowered, blurred start and can rise again next time.
  useEffect(() => {
    if (prev < 0) return
    const id = setTimeout(() => setPrev(-1), HIDE)
    return () => clearTimeout(id)
  }, [prev])

  return (
    <div
      className={styles.card}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => { touch.current = null }}
    >
      <div className={styles.figure}>
        <div className={styles.stack}>
          {items.map((t, n) => (
            <figure key={t.recommender} className={`${styles.slide} t-stagger ${n === i ? `${styles.on} is-shown` : ''} ${n === prev ? 'is-hiding' : ''}`} aria-hidden={n !== i} style={{ margin: 0 }}>
              <blockquote className={`${styles.quote} t-stagger-line t-stagger-line--1`}>
                <p>
                  <span className={styles.qOpen} aria-hidden="true">“</span>
                  {t.highlight || (Array.isArray(t.text) ? t.text[0] : t.text)}
                  <span className={styles.qClose} aria-hidden="true">”</span>
                </p>
              </blockquote>
              <figcaption className={`${styles.who} t-stagger-line t-stagger-line--2`}>
                {/* Placeholder until real photos of the recommenders exist. */}
                <span className={styles.avatar} aria-hidden="true" />
                <span className={styles.names}>
                  <span className={styles.name}>{t.recommender}</span>
                  <span className={styles.role}>
                    {t.title}
                    {t.title && t.company ? ', ' : ''}
                    {t.company}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={styles.dots} role="tablist" aria-label="Choose a testimonial">
          {items.map((t, n) => (
            <button
              key={t.recommender}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={`Testimonial from ${t.recommender}`}
              className={`${styles.dot} ${n === i ? styles.dotOn : ''}`}
              onClick={() => go(n)}
            >
              <span>
                {n === i && items.length > 1 && (
                  <i
                    key={i}
                    className={styles.fill}
                    style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                    onAnimationEnd={next}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TestimonialSpotlight
