import styles from './LogoTile.module.css'

/**
 * LogoTile — a company's real logo (or a photo) on a small flat tonal tile.
 * Used by the About Experience accordion and the front-page hero headline.
 *
 * One of:
 *  - Logo:    an inline SVG logo component (currentColor, so theme-aware)
 *  - maskSrc: a single-colour PNG logo, painted in currentColor through a CSS
 *             mask so a white-on-transparent file still shows in light mode
 *  - src:     a photo that fills the tile (cover)
 *  - text:    a letter, for a company with no logo file yet
 *
 * scale   — optical balance per logo (the art differs in proportion).
 * bg      — the company's own brand colour behind the logo (data, like the
 *           logo itself); the logo then draws in white. Omit for the grey tile.
 * label   — when set, the tile is announced as an image with that name (the
 *           hero, where the logo IS the word); otherwise it's decorative.
 * className sets the tile's size — the tile itself has no fixed size.
 */
function LogoTile({ Logo, maskSrc, src, text, onError, scale = 1, bg, label, className = '' }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }

  return (
    <span
      className={`${styles.tile} ${className}`}
      style={bg ? { backgroundColor: bg, color: 'var(--text-on-media)' } : undefined}
      {...a11y}
    >
      {text ? (
        <span className={styles.text}>{text}</span>
      ) : src ? (
        <img src={src} alt="" className={styles.photo} onError={onError} />
      ) : (
        <span className={styles.logo} style={{ '--logo-scale': scale }}>
          {Logo ? (
            <Logo className={styles.svg} />
          ) : (
            <span className={styles.mask} style={{ '--logo-mask': `url(${maskSrc})` }} />
          )}
        </span>
      )}
    </span>
  )
}

export default LogoTile
