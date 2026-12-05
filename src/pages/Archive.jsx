import { allArchiveProjects } from '../data/projects'
import ProjectCard from '../components/projects/ProjectCard'
import { REVEAL_STAGGER_MS } from '../components/motion'
import styles from './Archive.module.css'

function Archive() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* No visible title (Simon, 2026-11-30): the cards start right under the
            floating header. The h1 stays for screen readers. */}
        <h1 className={styles.srOnly}>Archive</h1>
        <div className={styles.grid}>
          {allArchiveProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              description={project.summary ?? project.description}
              tags={project.tags}
              delay={(index % 2) * REVEAL_STAGGER_MS}
              noMedia={project.noMedia}
              compact
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Archive
