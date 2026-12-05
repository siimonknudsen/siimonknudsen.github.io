import { Link } from 'react-router-dom'
import { ANALYTICS_ENABLED } from '../lib/consent'
import Avatar from './Avatar'
import Location from './Location'
import { Reveal } from './motion'
import { allProjects, allArchiveProjects } from '../data/projects'

// The archive column lists only the older work, not the projects already in
// the Projects column (Simon, 2026-12-03: "an archive section like projects").
const projectIds = new Set(allProjects.map((p) => p.id))
const archiveOnly = allArchiveProjects.filter((p) => !projectIds.has(p.id))
import styles from './Footer.module.css'

function Footer() {

  return (
    <footer className={`text-color-primary ${styles.footer}`}>
      <div className={styles.container}>
        {/* Four columns */}
        <div className={styles.columns}>
          {/* Column 1: Simon Knudsen */}
          <div className={styles.column}>
            <div className={styles.avatarWrap}>
              <Avatar name="Simon Knudsen" title="Product Designer" size="small" />
            </div>

            <div className={styles.locationWrap}>
              <Location />
            </div>

            {/* Contact sits under the name and location (Simon, 2026-12-03;
                was its own column). */}
            <div className={styles.linkList}>
              <a href="mailto:simonoverlund@hotmail.com" className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}>
                simonoverlund@hotmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/simon-knudsen/"
                target="_blank"
                rel="noopener noreferrer"
                className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Column 2: Projects */}
          <div className={styles.column}>
            <h3 className={`type-label text-color-primary ${styles.heading}`}>Projects</h3>
            <div className={styles.linkList}>
              {allProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/project/${project.id}`}
                  className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}
                >
                  {project.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Archive, built like Projects */}
          <div className={styles.column}>
            <h3 className={`type-label text-color-primary ${styles.heading}`}>Archive</h3>
            <div className={styles.linkList}>
              {archiveOnly.map((project) => (
                <Link
                  key={project.id}
                  to={`/project/${project.id}`}
                  className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}
                >
                  {project.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: About */}
          <div className={styles.column}>
            <h3 className={`type-label text-color-primary ${styles.heading}`}>About</h3>
            <div className={styles.linkList}>
              <Link to="/about#about-me" className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}>
                About me
              </Link>
              <Link to="/about#companies" className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}>
                Companies
              </Link>
              <Link to="/about#skills" className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}>
                Skills
              </Link>
              <Link to="/#testimonials" className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}>
                Testimonials
              </Link>
              <Link to="/about#pictures" className={`type-body-sm text-color-tertiary focus-ring ${styles.link}`}>
                Pictures
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className={styles.bottom}>
          <p className={`type-caption text-color-tertiary ${styles.copyright}`}>
            © 2021-{new Date().getFullYear()} Simon Knudsen. All rights reserved.
            {ANALYTICS_ENABLED && (
              <>
                {' '}
                <Link to="/privacy" className={`focus-ring ${styles.link}`}>
                  Privacy
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Wordmark: the name at full-bleed scale, closing the page. Pale ink
          that fades out toward the bottom edge, where it is cropped (after
          cronicle.me). aria-hidden: the name is already in the column above
          and the copyright line. It triggers as soon as it enters the screen:
          the page ends before it could reach the usual 15% line (2026-12-06). */}
      <Reveal
        as="p"
        preset="fade-up"
        rootMargin="0px"
        className={styles.wordmark}
        aria-hidden="true"
      >
        Simon Knudsen
      </Reveal>
    </footer>
  )
}

export default Footer
