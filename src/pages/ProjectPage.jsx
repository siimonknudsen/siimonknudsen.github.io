import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { allArchiveProjects } from '../data/projects'
import ProjectCard from '../components/projects/ProjectCard'
import SectionProgress from '../components/projects/SectionProgress'
import Media from '../components/Media'
import { Reveal, REVEAL_STAGGER_MS } from '../components/motion'
import usePageTitle from '../hooks/usePageTitle'
import { loadProjectContent, getDefaultProjectContent } from '../data/projectContentLoader'
import styles from './ProjectPage.module.css'

// How many images run before a process note is dropped in — the alternating
// rhythm of the case-study template.
const IMAGES_PER_NOTE = 2

function ProjectPage() {
  const { id } = useParams()
  const project = allArchiveProjects.find((p) => p.id === id)
  const [content, setContent] = useState(getDefaultProjectContent())
  const [loadedId, setLoadedId] = useState(id)
  usePageTitle(project ? content.title || project.title : 'Project not found')

  // Reset to default the instant the id changes (render-phase state adjustment —
  // React's recommended way to reset state on a prop change). This avoids
  // flashing the previous project's body content before the new fetch resolves,
  // without the cascading render of a setState-in-effect.
  if (loadedId !== id) {
    setLoadedId(id)
    setContent(getDefaultProjectContent())
  }

  useEffect(() => {
    // Guard against a stale resolve: navigating A→B fires two loads; without
    // this flag the slower (A) response could overwrite B.
    let active = true
    loadProjectContent(id).then((loaded) => {
      if (active) setContent(loaded)
    })
    return () => {
      active = false
    }
  }, [id])

  if (!project) {
    return (
      <div className={styles.notFound}>
        <p className="type-body text-color-tertiary">Project not found</p>
      </div>
    )
  }

  const title = content.title || project.title
  const details = [
    { label: 'Client', value: content.client },
    { label: 'Year', value: content.year },
    { label: 'Industry', value: content.industry },
    { label: 'Role', value: content.role },
  ].filter((d) => d.value)

  const images = (content.content || []).filter((block) => block.type === 'image')
  const notes = content.process || []
  const otherProjects = allArchiveProjects.filter((p) => p.id !== id)

  // Body: images run full width, with a process note landing after every pair.
  // Whichever list is longer keeps going once the other runs out.
  const body = []
  for (let i = 0; i * IMAGES_PER_NOTE < images.length || i < notes.length; i++) {
    images.slice(i * IMAGES_PER_NOTE, (i + 1) * IMAGES_PER_NOTE).forEach((image, j) => {
      body.push({ kind: 'image', src: image.src, key: `image-${i}-${j}` })
    })
    if (notes[i]) body.push({ kind: 'note', note: notes[i], key: `note-${i}` })
  }

  // Section map for the progress bar: labels in page order. Each
  // section element below carries its position as data-section-index.
  const sections = ['Overview']
  const problemBody = content.problem || content.challenge
  const problemIndex = problemBody ? sections.push('Problem') - 1 : -1
  const solutionIndex = content.solution ? sections.push('Solution') - 1 : -1
  const noteIndex = {}
  body.forEach((item) => {
    if (item.kind === 'note') noteIndex[item.key] = sections.push(item.note.step) - 1
  })
  const relatedIndex = sections.push('Projects') - 1

  return (
    <>
      {/* Reading progress: a segmented bar at the right edge (Simon,
          2026-12-03, after lukebaffait.fr). Replaces the top bar and the left
          section index removed on 2026-12-02. */}
      <SectionProgress sections={sections} />
      <article className={styles.page}>
        <div className={styles.container}>
          {/* Title, hero and the project's facts read as one opening unit
              (64px apart), then the narrative blocks space out to 128. */}
          <div className={styles.opening}>
            <header className={styles.intro} data-section-index={0}>
              {/* Title, lead and facts rise one after another, 150ms
                  apart, like Apple's headline lockups (Simon, 2026-12-06). */}
              <Reveal preset="fade-up">
                <h1 className={styles.title}>{title}</h1>
              </Reveal>
              <Reveal preset="fade-up" delay={REVEAL_STAGGER_MS}>
                <p className={styles.lead}>{content.description || project.description}</p>
              </Reveal>
            </header>

            {/* Client / Year / Role sit above the hero image (Simon, 2026-12-02). */}
            {details.length > 0 && (
              <Reveal preset="fade-up" delay={REVEAL_STAGGER_MS * 2} className={styles.detailsTop}>
                <dl className={styles.details}>
                  {details.map((detail) => (
                    <div key={detail.label} className={styles.detail}>
                      <dt className={styles.detailLabel}>{detail.label}</dt>
                      <dd className={styles.detailValue}>{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}

            {/* The full-width hero stays still, like Apple's big media
                (Simon, 2026-12-06); the images further down rise in. */}
            <div className={styles.frame}>
              <Media
                src={content.heroImage || `/projects/${id}/images/hero`}
                alt={title}
                aspect="fill"
                rounded="none"
                priority
              />
            </div>

            <div className={styles.meta}>
              {problemBody && <TextBlock label="Problem" body={problemBody} index={problemIndex} />}

              {content.solution && <TextBlock label="Solution" body={content.solution} index={solutionIndex} />}
            </div>
          </div>

          {body.map((item) =>
            item.kind === 'image' ? (
              <Reveal key={item.key} preset="fade-up" className={styles.plate}>
                <Media src={item.src} alt={title} aspect="auto" rounded="none" />
              </Reveal>
            ) : (
              <TextBlock key={item.key} label={item.note.step} body={item.note.body} index={noteIndex[item.key]} />
            ),
          )}

          {content.appScreens && content.appScreens.length > 0 && (
            <div className={styles.screens}>
              {/* Each row steps 150ms per column (3 across), like the other
                  grids; a running count made the 9th screen wait 1.2s. */}
              {content.appScreens.map((screen, index) => (
                <Reveal key={index} preset="fade-up" delay={(index % 3) * REVEAL_STAGGER_MS}>
                  <Media
                    src={screen.src}
                    alt={`${title} — app screen ${index + 1}`}
                    aspect="auto"
                    rounded="none"
                    className={styles.screen}
                  />
                </Reveal>
              ))}
            </div>
          )}

          <div className={styles.rule} />

          <section className={styles.related} data-section-index={relatedIndex}>
            <h2 className={styles.relatedHeading}>Projects</h2>
            <div className={styles.relatedGrid}>
              {otherProjects.map((other, index) => (
                <ProjectCard
                  key={other.id}
                  id={other.id}
                  title={other.title}
                  description={other.summary ?? other.description}
                  tags={other.tags}
                  delay={(index % 2) * REVEAL_STAGGER_MS}
                  noMedia={other.noMedia}
                  compact
                />
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  )
}

/**
 * A labelled block of prose: the label in a left column, the text in the
 * right half (768px+). It only uses the shared reveal, like Apple's copy
 * (Simon, 2026-12-06: the word-by-word scroll fill was removed).
 */
function TextBlock({ label, body, index }) {
  if (!body) return null
  return (
    <div className={styles.block} data-section-index={index}>
      {/* Label first, then the text 150ms later, like Apple's lockups
          (Simon, 2026-12-06; the block used to rise as one piece). */}
      <div className={styles.blockInner}>
        <Reveal as="p" preset="fade-up" className={styles.blockLabel}>{label}</Reveal>
        {/* A blank line in the text starts a new paragraph, 16px below. */}
        <Reveal preset="fade-up" delay={REVEAL_STAGGER_MS} className={styles.blockParas}>
          {body.split(/\n\s*\n/).map((para, i) => (
            <p key={i} className={styles.blockBody}>{para}</p>
          ))}
        </Reveal>
      </div>
    </div>
  )
}

export default ProjectPage
