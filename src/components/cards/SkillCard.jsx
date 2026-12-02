import Reveal from '../motion/Reveal'
import SkillArt from './SkillArt'
import SkillGradient from './SkillGradient'
import styles from './SkillCard.module.css'

/**
 * SkillCard — one skill over its own SVG gradient (SkillGradient): the title at the top, a
 * simple line icon in the middle, the description at the bottom (Simon,
 * 2026-12-02). A scrim keeps the on-media type legible whatever the image does
 * behind it.
 */
function SkillCard({ title, description }) {
  return (
    <Reveal className={styles.card}>
      <SkillGradient name={title} className={styles.bg} />
      <span className={styles.scrim} aria-hidden="true" />
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.iconSlot}>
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
