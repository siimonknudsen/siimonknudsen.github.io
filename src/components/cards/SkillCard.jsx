import { useEffect, useRef } from 'react'
import Reveal from '../motion/Reveal'
import SkillArt from './SkillArt'
import SkillGradient from './SkillGradient'
import styles from './SkillCard.module.css'

// Loop timing for the drawings: hold drawn, rest at the start. Each card
// starts after a random delay up to LOOP_START_MAX, and every rest is up to
// LOOP_JITTER longer or shorter, so which cards are drawn changes at random
// (Simon, 2026-12-03; was a fixed 250ms step from card to card).
const LOOP_HOLD = 5000
const LOOP_REST = 6000
const LOOP_START_MAX = 8000
const LOOP_JITTER = 1500

/**
 * SkillCard — one skill over its own SVG gradient (SkillGradient): the title at the top, a
 * simple line icon in the middle, the description at the bottom (Simon,
 * 2026-12-02). A scrim keeps the on-media type legible whatever the image does
 * behind it.
 */
function SkillCard({ title, description }) {
  // The drawing's motion loops on its own (Simon, 2026-12-02: "have all
  // these animate at all times on repeat"): in, hold, out, rest, again, only
  // while the card is on screen and never under reduced motion. The `hovered`
  // class drives the CSS (name kept from when hover started it). Each step
  // waits for the running transitions to end, so in and out never overlap.
  const slot = useRef(null)
  useEffect(() => {
    const card = slot.current?.closest(`.${styles.card}`)
    const svg = slot.current?.querySelector('svg')
    if (!card || !svg) return
    // Out is in played backwards, so the stagger flips: last in, first out.
    const parts = [...svg.querySelectorAll('[data-part], [data-draw]')]
    const delay = (el) => parseFloat(el.style.getPropertyValue('--d')) || 0
    const last = Math.max(0, ...parts.map(delay))
    parts.forEach((el) => el.style.setProperty('--dr', `${last - delay(el)}ms`))

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    // A random start, so the grid never moves in lockstep.
    const offset = Math.random() * LOOP_START_MAX
    let visible = false
    let looping = false
    let alive = true
    let timer = 0
    // After unmount, resolve at once so no stray timer is left behind.
    const wait = (ms) => new Promise((r) => { if (alive) timer = setTimeout(r, ms); else r() })
    const settle = () =>
      Promise.all(svg.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})))
    const loop = async () => {
      looping = true
      await wait(offset)
      while (alive && visible && !reduce.matches) {
        card.classList.add(styles.hovered)
        await settle()
        // `holding` / `resting` mark the two pauses, so a drawing can run its
        // own pause motion ([data-idle] in SkillArt.jsx); --pause is its length.
        card.style.setProperty('--pause', `${LOOP_HOLD}ms`)
        card.classList.add(styles.holding)
        await wait(LOOP_HOLD)
        card.classList.remove(styles.holding)
        if (!alive) break
        card.classList.remove(styles.hovered)
        await settle()
        // A slightly different rest each time keeps the cards from settling
        // into a fixed pattern.
        const rest = Math.round(LOOP_REST + (Math.random() * 2 - 1) * LOOP_JITTER)
        card.style.setProperty('--pause', `${rest}ms`)
        card.classList.add(styles.resting)
        await wait(rest)
        card.classList.remove(styles.resting)
      }
      looping = false
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !looping) loop()
    })
    io.observe(card)
    return () => {
      alive = false
      clearTimeout(timer)
      io.disconnect()
    }
  }, [])
  return (
    <Reveal className={styles.card}>
      <SkillGradient name={title} className={styles.bg} />
      <span className={styles.scrim} aria-hidden="true" />
      <h3 className={styles.title}>{title}</h3>
      <div ref={slot} className={styles.iconSlot}>
        <SkillArt name={title} className={styles.art} />
      </div>
      {/* The inner span carries the clamp. */}
      <p className={styles.description}>
        <span className={styles.descriptionText}>{description}</span>
      </p>
    </Reveal>
  )
}

export default SkillCard
