import ProjectCard from '../components/projects/ProjectCard'
import TestimonialSpotlight from '../components/home/TestimonialSpotlight'
import { allProjects } from '../data/projects'
import { TESTIMONIALS, HIGHLIGHT_ORDER } from '../data/testimonials'
import InlineHero from '../components/home/hero/InlineHero'
import WorkedAt from '../components/home/WorkedAt'
import styles from './Home.module.css'
import { useState } from 'react'
import { cameViaWipe, WIPE_CLEAR_MS } from '../lib/pageNav'

function Home() {
  // Arrived by a page switch: hold the hero's entrance until the curtain wipe
  // has lifted (Simon, 2026-12-01). Frozen at mount.
  const [afterWipe] = useState(cameViaWipe)
  return (
    <>
      {/* Opening order (Simon, 2026-12-05, "cinematic"): photo 0s, words
          0.6s (line by line), logos 2.3s, nav bar 2.6s (Header.module.css), cookie banner 3.7s
          (CookieConsent.jsx). */}
      {/* The hero from Figma 140:5298: photos inside the statement (2026-12-01).
          The previous halo hero and the hero labs were removed 2026-12-02
          (in git history if ever needed). The "Worked at" logos sit at the bottom of the photo. */}
      <InlineHero afterWipe={afterWipe} footer={<WorkedAt revealDelay={2300 + (afterWipe ? WIPE_CLEAR_MS : 0)} onMedia />} />

      <section id="projects" className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading}>Projects</h2>
          <div className={styles.projects}>
            {allProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                description={project.summary ?? project.description}
                tags={project.tags}
                noMedia={project.noMedia}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.eyebrow}>Testimonials</h2>
          {/* One quote at a time in a large card (after savee.com, 2026-12-01).
              Replaces the 3-up cards and the phone carousel. */}
          <TestimonialSpotlight items={HIGHLIGHT_ORDER.map((n) => TESTIMONIALS.find((t) => t.recommender === n))} />
        </div>
      </section>
    </>
  )
}

export default Home
