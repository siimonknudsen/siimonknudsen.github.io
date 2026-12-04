import { useEffect, useRef, useState } from 'react'
import styles from './ProcessTimeline.module.css'

/**
 * ProcessTimeline: "How I work" on the About page (Simon, 2026-12-02, after a
 * process-timeline reference). A large thin-line drawing sits left of a thin
 * centre line and the step's text sits right of it (Simon: "larger
 * illustrations on the left like the skills"). As you scroll, the line fills
 * down to the reading line (40% of the screen); every step it has reached turns
 * its drawing and dot from faint to full ink. On phones
 * the line sits on the left and each step stacks drawing, then text.
 *
 * Kept quiet on purpose: no eyebrow pill and no step numbers (the line
 * already gives the order), monochrome, same 1px line style as SkillArt.
 */

const r2 = (n) => Math.round(n * 100) / 100

// Drawn on a 120 grid in currentColor, 1px strokes at any size.
const ART = {
  // Ripples from one point: listening before acting.
  understand: (
    <>
      <circle cx="92" cy="60" r="3" />
      {/* Loop: the ripples light up one after another, outward, like sound
          travelling (Simon, 2026-12-03: constant loops). */}
      {[0, 1, 2, 3, 4].map((i) => {
        const r = 14 + i * 15
        const a = Math.PI * 0.32
        return (
          <path
            key={i}
            className={styles.ripple}
            style={{ '--i': i }}
            d={`M${r2(92 - Math.cos(a) * r)} ${r2(60 - Math.sin(a) * r)} A ${r} ${r} 0 0 0 ${r2(92 - Math.cos(a) * r)} ${r2(60 + Math.sin(a) * r)}`}
          />
        )
      })}
    </>
  ),
  // Many inputs, one clear point: the problem defined.
  define: (
    <>
      {[16, 38, 60, 82, 104].map((y) => (
        <path key={y} d={`M12 ${y} C 50 ${y}, 60 60, 92 60`} />
      ))}
      {/* Loop: a short bright stroke runs along each line into the point,
          one after another. */}
      {[16, 38, 60, 82, 104].map((y, i) => (
        <path
          key={`s${y}`}
          className={styles.signal}
          style={{ '--i': i }}
          pathLength="100"
          d={`M12 ${y} C 50 ${y}, 60 60, 92 60`}
        />
      ))}
      <circle cx="98" cy="60" r="6" className={styles.point} />
    </>
  ),
  // One shape turning through versions until it lands.
  explore: (
    <>
      {/* Loop: the versions slowly turn back and forth together. */}
      <g className={styles.turn}>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x="34"
          y="34"
          width="52"
          height="52"
          transform={`rotate(${i * 11.25} 60 60)`}
          strokeOpacity={i === 4 ? 1 : 0.4}
        />
      ))}
      </g>
    </>
  ),
  // Shapes inside shapes: designed and built as one system.
  build: (
    <>
      <rect x="16" y="16" width="88" height="88" />
      <circle cx="60" cy="60" r="44" />
      {/* Loop: the triangle turns slowly inside the circle. */}
      <path d="M60 22 L93 79 H27 Z" className={styles.spin} />
      <circle cx="60" cy="60" r="3" />
    </>
  ),
  // An endless loop: measure, learn, improve again.
  measure: (
    <>
      <path d="M60 60 C 44 36, 16 36, 16 60 C 16 84, 44 84, 60 60 C 76 36, 104 36, 104 60 C 104 84, 76 84, 60 60 Z" />
      {/* Loop: a dot travels the loop, round and round. */}
      <circle cx="0" cy="0" r="3" className={styles.travel} />
    </>
  ),
}

function ProcessTimeline({ steps }) {
  const listRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let raf = 0
    const update = () => {
      raf = 0
      const nodes = [...list.querySelectorAll('[data-node]')]
      if (!nodes.length) return
      const listTop = list.getBoundingClientRect().top
      const read = window.innerHeight * 0.4
      const first = nodes[0].getBoundingClientRect()
      const last = nodes[nodes.length - 1].getBoundingClientRect()
      const startY = first.top + first.height / 2
      const endY = last.top + last.height / 2
      // Fill the line from the first node down to the reading line.
      const fillTo = Math.min(endY, Math.max(startY, read))
      // Active = the last node the reading line has passed (the first by
      // default). All boxes are read before the writes below, so a scroll
      // frame never forces an extra layout.
      let next = 0
      nodes.forEach((n, i) => {
        const r = n.getBoundingClientRect()
        if (r.top + r.height / 2 <= read + 1) next = i
      })
      list.style.setProperty('--fill-top', `${startY - listTop}px`)
      list.style.setProperty('--fill-height', `${fillTo - startY}px`)
      list.style.setProperty('--track-height', `${endY - startY}px`)
      setActive(next)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    // Re-measure when the list's own height changes (late fonts, reveals),
    // so the line never stays short or off the dots until the next scroll.
    const ro = new ResizeObserver(onScroll)
    ro.observe(list)
    document.fonts?.ready.then(onScroll)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    // The line lives beside the <ol>, not in it: a list may only hold <li>s,
    // so screen readers count exactly the steps.
    <div ref={listRef} className={styles.timeline}>
      <span className={styles.track} aria-hidden="true" />
      <span className={styles.fill} aria-hidden="true" />
      <ol className={styles.list}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-icon={step.icon}
          className={`${styles.step} ${i <= active ? styles.reached : ''}`}
          aria-current={i === active ? 'step' : undefined}
        >
          <div className={styles.artSide}>
            <svg
              className={styles.art}
              viewBox="0 0 120 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ART[step.icon]}
            </svg>
          </div>
          <span className={styles.node} data-node aria-hidden="true" />
          <div className={styles.textSide}>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.description}>{step.description}</p>
          </div>
        </li>
      ))}
      </ol>
    </div>
  )
}

export default ProcessTimeline
