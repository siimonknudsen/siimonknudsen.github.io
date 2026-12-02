import { useEffect, useState } from 'react'
import styles from './SectionIndex.module.css'

/**
 * SectionIndex: the project page's section map (Simon, 2026-12-02, after a
 * Figma-style scroll index). A column of short lines fixed in the left
 * margin, one per section. The section you're reading has a longer, brighter
 * line; hovering a line shows its name; clicking scrolls there.
 *
 * `sections` is the list of labels in page order. Each section element on
 * the page carries `data-section-index` = its position in that list.
 */
function SectionIndex({ sections }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    // Straight on scroll: a handful of position reads, and React skips the
    // render when the active section hasn't changed.
    const update = () => {
      // The active section is the last one whose top has passed 40% of the
      // viewport, so it switches as a section settles into reading position.
      const line = window.innerHeight * 0.4
      let current = 0
      for (const el of document.querySelectorAll('[data-section-index]')) {
        if (el.getBoundingClientRect().top <= line) current = Number(el.dataset.sectionIndex)
      }
      setActive(current)
    }
    const first = setTimeout(update, 0)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      clearTimeout(first)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections.length])

  const goTo = (i) => {
    const el = document.querySelector(`[data-section-index="${i}"]`)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }

  if (sections.length < 2) return null

  return (
    <nav className={styles.index} aria-label="Sections on this page">
      {sections.map((label, i) => (
        <button
          key={`${label}-${i}`}
          type="button"
          className={`${styles.tick} ${i === active ? styles.on : ''}`}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => goTo(i)}
        >
          <span className={styles.line} aria-hidden="true" />
          <span className={styles.label}>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export default SectionIndex
