import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import styles from './SectionProgress.module.css'

/**
 * SectionProgress: the project page's reading progress (Simon, 2026-12-03,
 * after lukebaffait.fr). A thin vertical bar fixed at the right edge, split
 * into one segment per section, each as long as its section is on the page.
 * It fills solid as you read; what is still ahead stays faint (drawn in
 * "difference", so it reads over images and in both themes). The
 * current section's name sits just left of the bar, at the end of the fill,
 * in a glass pill like the project cards' chips (Simon, 2026-12-03).
 * Clicking a segment scrolls to that section.
 *
 * `sections` is the list of labels in page order. Each section element on
 * the page carries `data-section-index` = its position in that list.
 */
function SectionProgress({ sections }) {
  const [active, setActive] = useState(0)
  const [sizes, setSizes] = useState([])
  const bar = useRef(null)
  const fills = useRef([])
  const label = useRef(null)
  const text = useRef(null)

  // When the section changes, the pill's width glides to fit the new name
  // (CSS transition on width) while the name itself swaps in (see CSS).
  useLayoutEffect(() => {
    if (label.current && text.current) {
      label.current.style.width = `${text.current.offsetWidth + 16}px`
    }
  }, [active, sections])

  useEffect(() => {
    let frame = 0
    let spans = []
    // Each section runs from its own top to the next one's top (the last to
    // its own bottom). Measured on load and resize, not on every scroll.
    const measure = () => {
      const els = [...document.querySelectorAll('[data-section-index]')]
        .sort((a, b) => a.dataset.sectionIndex - b.dataset.sectionIndex)
      spans = els.map((el, i) => {
        const top = el.getBoundingClientRect().top + window.scrollY
        const next = els[i + 1]
        const end = next
          ? next.getBoundingClientRect().top + window.scrollY
          : top + el.offsetHeight
        return [top, Math.max(1, end - top)]
      })
      setSizes(spans.map(([, h]) => Math.round(h)))
      // Refit the pill too: below 1024px it is hidden and measures 0.
      if (label.current && text.current) {
        label.current.style.width = `${text.current.offsetWidth + 16}px`
      }
      update()
    }
    // On scroll only transforms are written, straight to the DOM; React
    // renders only when the current section changes.
    const update = () => {
      frame = 0
      if (!spans.length || !bar.current) return
      // Reading line at 40% of the screen; the last section completes when
      // the page reaches its end.
      const line = window.scrollY + window.innerHeight * 0.4
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      let current = 0
      const ps = spans.map(([top, h], i) => {
        if (line >= top) current = i
        return atEnd ? 1 : Math.min(1, Math.max(0, (line - top) / h))
      })
      // Read the boxes first, then write, so a scroll frame never forces an
      // extra layout. Fill transforms don't move the segments.
      const seg = fills.current[current]?.parentElement?.parentElement
      const segBox = seg?.getBoundingClientRect()
      const barTop = bar.current.getBoundingClientRect().top
      ps.forEach((p, i) => {
        const el = fills.current[i]
        if (el) el.style.transform = `scaleY(${p})`
      })
      setActive(current)
      // The name sits exactly on the end of the current segment's fill.
      if (segBox && label.current) {
        const y = segBox.top - barTop + segBox.height * ps[current]
        label.current.style.transform = `translateY(${Math.round(y)}px) translateY(-50%)`
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    const first = setTimeout(measure, 0)
    // Images load late and change the page's height, so re-measure then too.
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(first)
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [sections.length])

  // The bar stands in for the browser's scrollbar here, so that one is
  // hidden on project pages (Simon, 2026-12-03). Scrolling still works.
  useEffect(() => {
    if (sections.length < 2) return
    document.documentElement.classList.add('no-scrollbar')
    return () => document.documentElement.classList.remove('no-scrollbar')
  }, [sections.length])

  const goTo = (i) => {
    const el = document.querySelector(`[data-section-index="${i}"]`)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: Math.max(0, top), behavior: still ? 'auto' : 'smooth' })
  }

  if (sections.length < 2) return null

  // Portaled to <body>: <main> is its own layer (z-index), so inside it the
  // "difference" blend would only see main's see-through layer, not the page
  // colour, and the bar vanished on the light page (Simon, 2026-12-03).
  return createPortal(
    <>
    <nav ref={bar} className={styles.bar} aria-label="Sections on this page">
      {sections.map((name, i) => (
        <button
          key={`${name}-${i}`}
          type="button"
          className={styles.segment}
          style={{ flexGrow: sizes[i] || 1 }}
          aria-label={name}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => goTo(i)}
        >
          <span className={styles.track} aria-hidden="true">
            <span ref={(el) => (fills.current[i] = el)} className={styles.fill} />
          </span>
        </button>
      ))}
    </nav>
    {/* Outside the nav: the bar is drawn in "difference", and glass inside a
        blended element can't see the page behind it. */}
    <span ref={label} className={styles.label} aria-hidden="true">
      {/* Keyed by the name, so each new name mounts and plays the swap-in. */}
      <span key={sections[active]} ref={text} className={styles.labelText}>
        {sections[active]}
      </span>
    </span>
    </>,
    document.body,
  )
}

export default SectionProgress
