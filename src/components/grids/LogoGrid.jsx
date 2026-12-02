import Reveal from '../motion/Reveal'
import LOGO_METRICS from './logoMetrics'
import styles from './LogoGrid.module.css'

/**
 * Reusable LogoGrid component for displaying company logos
 */
function LogoGrid({ logos = [], columns = 6, gap = "1" }) {
  const gridCols = {
    2: styles.cols2,
    3: styles.cols3,
    4: styles.cols4,
    5: styles.cols5,
    6: styles.cols6,
    7: styles.cols7
  }

  const gapClasses = {
    "1": styles.gap1,
    "2": styles.gap2,
    "4": styles.gap4
  }

  return (
    <div className={`${styles.grid} ${gridCols[columns] || gridCols[7]} ${gapClasses[gap]}`}>
      {logos.map((entry, index) => {
        // A logo is a URL, or { url, name } where name is the file name
        // without extension (the built URL carries a hash, so it can't be
        // read from there).
        const logo = typeof entry === 'string' ? entry : entry?.url
        const name = typeof entry === 'string' ? logo?.split('/').pop().replace(/\.\w+$/, '') : entry?.name
        const logoName = name ? name.replace(/-/g, ' ') : ''
        // Even visual weight (2026-12-02): size each mark by the square root
        // of its aspect ratio, so wide and square marks cover a similar area,
        // then ease solid marks down and outline marks up (density vs 0.4).
        const m = name && LOGO_METRICS[name]
        const sizeStyle = m
          ? { '--ar': m[0], '--k': Math.min(1.15, Math.max(0.7, Math.sqrt(0.4 / m[1]))) }
          : undefined
        return (
          // The glass cell IS the reveal so its frost survives the reveal.
          // Per-column delay (resets each row) so a row cascades L→R, not all at once.
          <Reveal key={index} delay={(index % columns) * 80} className={styles.cell}>
            {logo ? (
              <img
                src={logo}
                alt={logoName || `Company logo ${index + 1}`}
                loading="lazy"
                className={`${styles.logo} ${m ? styles.sized : ''}`}
                style={sizeStyle}
              />
            ) : (
              <div className={`bg-surface-color-tertiary ${styles.placeholder}`}></div>
            )}
          </Reveal>
        )
      })}
    </div>
  )
}

export default LogoGrid

