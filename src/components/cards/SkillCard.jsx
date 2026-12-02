import Reveal from '../motion/Reveal'
import SkillIcon from './SkillIcon'
import styles from './SkillCard.module.css'

/**
 * SkillCard — one skill over its background image: the title at the top, a
 * simple line icon in the middle, the description at the bottom (Simon,
 * 2026-12-02). A scrim keeps the on-media type legible whatever the image does
 * behind it.
 */
function SkillCard({ title, description, image }) {
  return (
    <Reveal className={styles.card}>
      {image && (
        <img src={image} alt="" aria-hidden="true" className={styles.bg} loading="lazy" />
      )}
      <span className={styles.scrim} aria-hidden="true" />
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.iconSlot}>
        <SkillIcon name={title} className={styles.icon} />
      </div>
      {/* The inner span carries the clamp. */}
      <p className={styles.description}>
        <span className={styles.descriptionText}>{description}</span>
      </p>
    </Reveal>
  )
}

export default SkillCard
