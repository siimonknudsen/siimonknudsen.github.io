import { useParams } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { allArchiveProjects } from '../data/projects'
import ProjectCard from '../components/projects/ProjectCard'
import SectionProgress from '../components/projects/SectionProgress'
import Media from '../components/Media'
import { Reveal, Stagger } from '../components/motion'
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
              <Reveal preset="fade-up">
                <h1 className={styles.title}>{title}</h1>
              </Reveal>
              <Reveal preset="fade-up" delay={60}>
                <p className={styles.lead}>{content.description || project.description}</p>
              </Reveal>
            </header>

            {/* Client / Year / Role sit above the hero image (Simon, 2026-12-02). */}
            {details.length > 0 && (
              <Reveal preset="fade-up" delay={90} className={styles.detailsTop}>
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

            <Reveal preset="fade-up" delay={120} className={styles.frame}>
              <Media
                src={content.heroImage || `/projects/${id}/images/hero`}
                alt={title}
                aspect="fill"
                rounded="none"
                priority
              />
            </Reveal>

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
            <Stagger className={styles.screens}>
              {content.appScreens.map((screen, index) => (
                <Reveal key={index} preset="fade-up">
                  <Media
                    src={screen.src}
                    alt={`${title} — app screen ${index + 1}`}
                    aspect="auto"
                    rounded="none"
                    className={styles.screen}
                  />
                </Reveal>
              ))}
            </Stagger>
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
                  delay={(index % 2) * 80}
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
 * right half (768px+), each word filling in as you scroll (Simon,
 * 2026-12-05, picked in the text lab).
 */
function TextBlock({ label, body, index }) {
  const ref = useRef(null)
  useScrollFill(ref, body)
  if (!body) return null
  // One span per word, so the fill can move through the text word by word.
  // Plain inline spans with the spaces kept as text: copy-paste and most
  // screen readers read it as one run (a hidden duplicate for screen
  // readers was tried and dropped: copying then doubled the text).
  const words = (t, strong) =>
    t.split(/(\s+)/).map((w, i) =>
      /^\s+$/.test(w) || !w ? w : (
        <span key={i} data-w className={`${styles.w} ${strong ? styles.strong : ''}`}>{w}</span>
      ),
    )
  return (
    <Reveal preset="fade-up" className={styles.block} data-section-index={index}>
      <div ref={ref} className={styles.blockInner} data-fill>
        <p className={styles.blockLabel}>{words(label, true)}</p>
        {/* A blank line in the text starts a new paragraph, 16px below. */}
        <div className={styles.blockParas}>
          {body.split(/\n\s*\n/).map((para, i) => (
            <p key={i} className={styles.blockBody}>{words(para, false)}</p>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

/**
 * Scroll fill: words go from a quiet tone to their reading tone as the block
 * passes a reading line at the middle of the screen, one word after another.
 * Reduced motion: everything is filled at once.
 */
function useScrollFill(ref, text) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Words are looked up on every update: the project's text loads after
    // the first render and replaces the spans.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    // Scrubbed fill (Simon, 2026-12-05: word by word while scrolling, not a
    // line at a time). It starts when the first word reaches the reading line
    // (the middle of the screen; Simon: start later, 70% → 60% → 50%) and a
    // fill front moves through the words in reading order; each word fades
    // over the SOFT words behind the front, so it is a smooth wave tied to
    // the scroll. The fill runs over the text's height plus LONGER (half
    // the screen; Simon: last longer, a quarter then half; soft edge 6 then 10 words), but never past the space
    // to the next text block, so the next block only starts once this one
    // is full: sections fill strictly one after another (Simon).
    const SOFT = 10
    const START = 0.5
    const LONGER = 0.5
    // Skip the writes while a block sits still at 0 or 1 (most blocks, most
    // frames), so a long page doesn't restyle every word on every frame.
    let lastP = -1
    let lastN = 0
    const update = () => {
      frame = 0
      const words = [...el.querySelectorAll('[data-w]')]
      const n = words.length
      if (!n) return
      let p = 1
      if (!still) {
        const first = words[0].getBoundingClientRect()
        const last = words[n - 1].getBoundingClientRect()
        const line = window.innerHeight * START
        let extra = window.innerHeight * LONGER
        const blocks = [...document.querySelectorAll('[data-fill]')]
        const next = blocks[blocks.indexOf(el) + 1]?.querySelector('[data-w]')
        if (next) extra = Math.min(extra, Math.max(0, next.getBoundingClientRect().top - last.bottom))
        const span = Math.max(1, last.bottom - first.top + extra)
        p = Math.min(1, Math.max(0, (line - first.top) / span))
      }
      if (p === lastP && n === lastN) return
      lastP = p
      lastN = n
      const front = p * (n + SOFT)
      words.forEach((w, i) => {
        const t = Math.min(1, Math.max(0, (front - i) / SOFT))
        const v = (Math.round(t * 100) / 100).toString()
        if (w.style.getPropertyValue('--p') !== v) w.style.setProperty('--p', v)
      })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    // Fill again when React swaps in new words. A plain re-render keeps the
    // spans and their --p, so it needs nothing.
    const mo = new MutationObserver(onScroll)
    mo.observe(el, { childList: true, subtree: true, characterData: true })
    // The fade-up reveal moves the block while it settles (inline styles from
    // Motion), so measure again as it moves, or the fill can sit behind.
    if (el.parentElement) mo.observe(el.parentElement, { attributes: true, attributeFilter: ['style'] })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, text])
}

export default ProjectPage
