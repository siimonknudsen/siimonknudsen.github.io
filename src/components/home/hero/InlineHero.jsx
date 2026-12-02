import { useEffect, useRef } from 'react'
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
 * Opening animation: every word and chip rises 12px out of a soft blur, one
 * after another in reading order (35ms apart, 700ms each, the transitions.dev
 * Texts-reveal feel). `--i` is each piece's place in the sentence. A plain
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
  return (
    <section data-nav-media className={`${styles.hero} ${afterWipe ? styles.afterWipe : ''}`}>
      <div className={styles.bg} aria-hidden="true">
        <img src={img('bg')} alt="" />
      </div>
      {/* Bottom fade into the page: blur then colour (InlineHero.module.css). */}
      <span className={styles.fadeBlur} aria-hidden="true" />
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
