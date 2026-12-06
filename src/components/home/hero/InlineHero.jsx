import { useEffect, useLayoutEffect, useRef } from 'react'
import { WIPE_CLEAR_MS } from '../../../lib/pageNav'
import styles from './InlineHero.module.css'

/**
 * InlineHero — the front-page hero since 2026-12-01. Built from Figma "Simon test¨" node 140:5298 ("Desktop - 2").
 * A full-bleed blurred photo (1440x821, fading into the page at the bottom) under the floating
 * header, and one centred statement (now 56px in a 920px column) with small photo chips set inside the
 * sentence (the plkv.works "images in text" idea). The global Header is the
 * frame's Navbar, so it isn't rebuilt here.
 *
 * Copy is the frame's own. Images are the frame's exports (public/hero-inline),
 * re-encoded from PNG to JPG for size.
 */
const BASE = import.meta.env.BASE_URL
const img = (n) => `${BASE}hero-inline/${n}.jpg`

/** A 92x61 photo window; `crop` places the larger image box inside it. */
function Chip({ src, crop, tint, i, onEnter, onLeave }) {
  return (
    // Outer span: the opening rise (its animation owns transform). Inner
    // span: the hover enlarge, so the two never fight over transform.
    <span
      className={`${styles.chipWrap} ${styles.w}`}
      style={{ '--i': i }}
      aria-hidden="true"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      <span className={styles.chip}>
        <span className={`${styles.crop} ${crop}`}>
          <img src={src} alt="" className={styles.cropImg} />
          {tint && <span className={`${styles.tint} ${tint}`} />}
        </span>
      </span>
    </span>
  )
}

/**
 * Opening animation: every word and chip rises 0.215em out of a soft blur,
 * line by line (220ms per line, 25ms per word inside a line, 1.1s each;
 * markLines sets --line and --col). `--i` is each piece's place in the
 * sentence, the fallback before the lines are measured. A plain
 * function, not a component, so the numbering runs in source order.
 */
function words(text, seq) {
  const words = text.split(' ')
  return words.map((w, n) => (
    <span key={n}>
      <span className={styles.w} style={{ '--i': seq() }}>{w}</span>
      {n < words.length - 1 ? ' ' : ''}
    </span>
  ))
}

/**
 * Hover push (Simon, 2026-12-02): when a chip grows (CSS, SCALE below), the
 * words on its line slide aside and the lines above and below move apart, so
 * the enlarged photo covers nothing. Uses the `translate` property, which the
 * opening rise (an animation on `transform`) leaves free. Positions come from
 * offsetLeft/Top, so a push still in motion doesn't skew the next one.
 */
const SCALE = 2.4 // keep in sync with .chipWrap:hover .chip in the CSS
const GAP = 10 // px of air between the grown photo and its neighbours

function pushAround(h1, chip) {
  if (!h1) return
  const pieces = [...h1.querySelectorAll(`.${styles.w}`)]
  const cx = chip.offsetLeft + chip.offsetWidth / 2
  const cy = chip.offsetTop + chip.offsetHeight / 2
  const dx = (chip.offsetWidth * (SCALE - 1)) / 2 + GAP
  const dy = (chip.offsetHeight * (SCALE - 1)) / 2
  h1.dataset.pushing = ''
  for (const el of pieces) {
    if (el === chip) continue
    const ex = el.offsetLeft + el.offsetWidth / 2
    const ey = el.offsetTop + el.offsetHeight / 2
    const sameLine = Math.abs(ey - cy) < chip.offsetHeight / 2
    el.style.translate = sameLine ? `${ex < cx ? -dx : dx}px 0` : `0 ${ey < cy ? -dy : dy}px`
  }
}

/**
 * Line-by-line opening (motion review, 2026-12-05): number each piece by the
 * line it actually sits on (--line) and its place in that line (--col), so
 * the CSS can start each line 220ms after the one above. Measured from
 * offsetTop (not moved by the rise animation); re-run on resize, because
 * `text-wrap: balance` changes the breaks.
 */
function markLines(h1) {
  if (!h1) return
  const pieces = [...h1.querySelectorAll(`.${styles.w}`)]
  const half = parseFloat(getComputedStyle(h1).fontSize) * 0.55
  // Read every position first, then write (code review, 2026-12-05): a
  // write between two reads made the browser recalculate styles 24 times.
  const mids = pieces.map((el) => el.offsetTop + el.offsetHeight / 2)
  let line = -1
  let col = 0
  let lineMid = -Infinity
  pieces.forEach((el, n) => {
    if (mids[n] > lineMid + half) {
      line += 1
      col = 0
      lineMid = mids[n]
    }
    el.style.setProperty('--line', line)
    el.style.setProperty('--col', col++)
  })
}

function releaseAll(h1) {
  if (!h1) return
  delete h1.dataset.pushing
  for (const el of h1.querySelectorAll(`.${styles.w}`)) el.style.translate = ''
}

/** `footer` sits at the bottom of the photo (the front page passes the logos).
 *  `afterWipe`: the page came in under the curtain wipe, so the words wait for it. */
function InlineHero({ footer = null, afterWipe = false }) {
  // Tell the header a photo is under it (it keeps the light glass there).
  useEffect(() => {
    window.dispatchEvent(new Event('nav-media'))
    return () => window.dispatchEvent(new Event('nav-media'))
  }, [])

  let count = 0
  const seq = () => count++
  const h1Ref = useRef(null)
  // Mouse/trackpad only: touch has no hover, and a tap shouldn't shove text.
  const onEnter = (e) => e.pointerType === 'mouse' && pushAround(h1Ref.current, e.currentTarget)
  const onLeave = () => releaseAll(h1Ref.current)
  const hover = { onEnter, onLeave }

  // Before the first paint, so the opening never starts on the fallback order.
  useLayoutEffect(() => {
    const h1 = h1Ref.current
    if (!h1) return
    markLines(h1)
    // Only needed until the opening has played (code review, 2026-12-05):
    // afterwards the line numbers change nothing, and iOS Safari fires
    // resize every time its toolbar shows or hides while scrolling.
    let done = false
    const onResize = () => { if (!done) markLines(h1) }
    const stop = () => {
      done = true
      window.removeEventListener('resize', onResize)
      h1.removeEventListener('animationend', onEnd)
    }
    const onEnd = () => {
      const rising = h1.getAnimations({ subtree: true }).filter((a) => a.animationName)
      if (rising.every((a) => a.playState === 'finished')) {
        // Drop the finished animations (CSS [data-settled]): iOS Safari kept
        // some words as the blurred bitmap from the focus animation even
        // though it ends on `filter: none` (Simon, 2026-12-06).
        h1.dataset.settled = ''
        stop()
      }
    }
    window.addEventListener('resize', onResize)
    h1.addEventListener('animationend', onEnd)
    document.fonts?.ready.then(onResize)
    return stop
  }, [])

  return (
    <section
      data-nav-media
      className={styles.hero}
      style={{ '--wipe-clear': `${afterWipe ? WIPE_CLEAR_MS : 0}ms` }}
    >
      <div className={styles.bg} aria-hidden="true">
        <img src={img('bg')} alt="" fetchPriority="high" />
      </div>
      {/* Bottom fade into the page (InlineHero.module.css). */}
      <span className={styles.fadeColor} aria-hidden="true" />

      {/* One flowing sentence, 56px in a 920px column (Simon, 2026-12-01).
          The browser balances the lines; each chip is glued to its word so a
          photo never ends a line alone. */}
      <h1 ref={h1Ref} className={styles.statement}>
        <span className={styles.keep}>
          <span className={styles.on}>{words('Simon', seq)}</span>{' '}
          {/* Simon's own photo, cropped by him to the chip's shape (2026-12-01). */}
          <Chip {...hover} i={seq()} src={img('simon')} crop={styles.cropFill} />{' '}
          <span className={styles.on}>{words('Knudsen', seq)}</span>
        </span>{' '}
        <span className={styles.off}>{words('is a product designer with 5 years experience across', seq)}</span>{' '}
        {/* Simon's pick: health option 3 (Unsplash, runner crossing a street). */}
        <span className={styles.keep}>
          <Chip {...hover} i={seq()} src={img('health-run')} crop={styles.cropFill} /> <span className={styles.on}>{words('health,', seq)}</span>
        </span>{' '}
        {/* Simon's pick: retail option 20 (Unsplash, clothing store interior). */}
        <span className={styles.keep}>
          <Chip {...hover} i={seq()} src={img('retail-store')} crop={styles.cropFill} /> <span className={styles.on}>{words('retail', seq)}</span>
        </span>{' '}
        <span className={styles.off}>{words('and', seq)}</span>{' '}
        <span className={styles.keep}>
          {/* Simon's pick: adtech option 26 (Unsplash, shop app with a red sale banner). */}
          <Chip {...hover} i={seq()} src={img('adtech-shop')} crop={styles.cropFill} /> <span className={styles.on}>{words('adtech,', seq)}</span>
        </span>{' '}
        <span className={styles.off}>{words('based in', seq)}</span>{' '}
        <span className={styles.keep}>
          {/* Simon's pick: Aarhus option 4 (Unsplash, the city by the water from above). */}
          <Chip {...hover} i={seq()} src={img('aarhus')} crop={styles.cropFill} /> <span className={styles.on}>{words('Aarhus, Denmark', seq)}</span>
        </span>
      </h1>

      {footer && <div className={styles.footer}>{footer}</div>}
    </section>
  )
}

export default InlineHero
