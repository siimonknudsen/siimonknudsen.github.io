import Button from '../../buttons/Button'
import WordReveal from '../WordReveal'
import WorkedAt from '../WorkedAt'
import Atmosphere from './Atmosphere'
import LogoTile from '../../LogoTile'
import { LenusMark, BeefitLogo, ZliideLogo } from '../WorkedAtLogos'
import { AVATAR_SRC, onAvatarError } from '../../../lib/avatar'
import { Reveal } from '../../motion'
import styles from './Hero.module.css'

/**
 * Hero — the front page's opening: one centred 56/60 statement headline with
 * inline tiles (Simon's photo + company logos) and the two CTAs, over the halo
 * light-field. The connective phrase drops to the secondary ink so the name
 * and "fast-paced SaaS startups" read first. (The lead paragraph was removed,
 * Simon 2026-11-25.)
 *
 * `backdrop` overrides the light-field — used ONLY by the dev-time
 * HeroExplorer to preview other atmospheres (pass `null` for a flat ground).
 * Production always gets the halo.
 */
function Hero({ backdrop }) {
  return (
    <section className={styles.hero}>
      {backdrop === undefined ? <Atmosphere preset="halo" /> : backdrop}

      <div className={styles.container}>
        <div className={styles.heroInner}>
          {/* Headline — word-by-word reveal: slower per-word rise (durationMs)
              and a wider cadence (stepMs) so each word settles calmly. The
              segments carry the tonal dim while staying one cascade. */}
          <WordReveal
            as="h1"
            segments={[
              { text: 'Simon Knudsen' },
              {
                node: (
                  <LogoTile
                    src={AVATAR_SRC}
                    onError={onAvatarError}
                    className={styles.photoTile}
                  />
                ),
              },
              { text: 'is a product designer with five years at', className: styles.dim },
              { text: 'fast-paced SaaS startups like' },
              { node: <LogoTile Logo={LenusMark} scale={0.5} label="Lenus" className={styles.logoTile} /> },
              { node: <LogoTile Logo={BeefitLogo} scale={1.15} label="Beefit" className={styles.logoTile} /> },
              { node: <LogoTile Logo={ZliideLogo} scale={1.05} label="Zliide" className={styles.logoTile} /> },
            ]}
            delayMs={300}
            stepMs={90}
            durationMs={900}
            className={styles.headline}
          />


          {/* `immediate` plays on MOUNT (a timed entrance) instead of on scroll —
              the CTAs sit below the scroll-observer's trigger line, so a scroll
              trigger would leave them stuck invisible. */}
          <Reveal preset="fade-up" immediate delay={1200} className={styles.ctaRow}>
            <Button variant="primary" size="sm" as="a" href="#projects">
              View projects
            </Button>
            <Button variant="secondary" size="sm" as="a" href="mailto:simonoverlund@hotmail.com">
              Contact
            </Button>
          </Reveal>
        </div>
      </div>

      {/* Worked at — the tail of the hero cascade, and part of the hero
          opening so it sits the same distance from the copy above it as the
          projects sit from it. */}
      <WorkedAt revealDelay={1500} />
    </section>
  )
}

export default Hero
