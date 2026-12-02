/**
 * SkillGradient: the skill card background (Simon, 2026-12-02). Every skill
 * has its own exact background image in src/assets/skills/bg, made at build
 * time by scripts/skill-backgrounds/render.mjs from a 16x16 colour grid
 * copied from the original skill-1 / skill-3 photos. To tune one card, edit
 * its grid in scripts/skill-backgrounds/grids.js and run the script.
 */
const IMAGES = import.meta.glob('../../assets/skills/bg/*.webp', { eager: true, import: 'default' })

const slug = (name) => name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function SkillGradient({ name, className }) {
  const src = IMAGES[`../../assets/skills/bg/${slug(name)}.webp`]
  if (!src) return null
  return <img src={src} alt="" aria-hidden="true" className={className} loading="lazy" decoding="async" />
}

export default SkillGradient
