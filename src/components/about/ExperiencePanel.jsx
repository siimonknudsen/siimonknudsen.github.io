// ExperiencePanel: what shows inside an open Experience row on /about.
// Picked from a 30-version lab as "Poster tiles" (Simon, 2026-12-05), then
// About the company and My responsibilities side by side at half width each,
// and the key projects 4 to a row. Square typographic tiles, the project name
// big in the corner; hover, focus or tap brings the sentence up.
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { allArchiveProjects } from '../../data/projects'
import styles from './ExperiencePanel.module.css'

const BY_ID = Object.fromEntries(allArchiveProjects.map((p) => [p.id, p]))

export default function ExperiencePanel({ job }) {
  const uid = useId()
  const projects = job.projects || []
  const [open, setOpen] = useState(null)

  return (
    <div className={styles.root}>
      <dl className={styles.story}>
        <div>
          <dt>About the company</dt>
          <dd>{job.about}</dd>
        </div>
        <div>
          <dt>My responsibilities</dt>
          <dd>{job.intro}</dd>
        </div>
      </dl>

      {projects.length > 0 && (
        <ul className={styles.grid} aria-label={`Key projects at ${job.company}`}>
          {projects.map(([name, what, ids = []], i) => {
            const nameId = `${uid}-name-${i}`
            const whatId = `${uid}-what-${i}`
            // Case studies on this site that belong to the project (Simon,
            // 2026-12-05). The tile shows the first one with a picture.
            const cases = ids.map((id) => BY_ID[id]).filter(Boolean)
            const cover = cases.find((p) => !p.noMedia)
            const isOpen = open === i
            return (
              <li key={name}>
                <div
                  className={`${styles.tile} ${cover ? styles.hasMedia : ''}`}
                  data-open={isOpen || undefined}
                >
                  {cover && (
                    <>
                      <img
                        className={styles.media}
                        src={`${import.meta.env.BASE_URL}projects/${cover.id}/images/hero.webp`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <span className={styles.shade} aria-hidden="true" />
                    </>
                  )}
                  {/* The whole tile is one tap target that shows the sentence
                      (touch needs it; hover and keyboard focus show it too).
                      The case-study links sit above it, so they stay
                      clickable. The sentence is always readable by screen
                      readers, so the button is named and described by it
                      rather than claiming to expand anything (code review,
                      2026-12-05). */}
                  <button
                    type="button"
                    className={styles.hit}
                    aria-labelledby={nameId}
                    aria-describedby={whatId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  />
                  <span className={styles.stack}>
                    <span id={nameId} className={styles.name}>{name}</span>
                    <span className={styles.reveal}>
                      <span id={whatId} className={styles.what}>
                        {what}
                        {cases.length > 0 && (
                          <span className={styles.links}>
                            {cases.map((p) => (
                              <Link key={p.id} to={`/project/${p.id}`} className={styles.link}>
                                <span className={styles.linkText}>{p.title}</span>
                                <span className={styles.linkArrow} aria-hidden="true">→</span>
                              </Link>
                            ))}
                          </span>
                        )}
                      </span>
                    </span>
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
