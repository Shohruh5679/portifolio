import { useCallback, useState } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import SectionHeading from './SectionHeading'

const filters = ['All projects', 'Full-Stack', 'AI / ML', 'Telegram'] as const

export default function Projects() {
  const [filter, setFilter] = useState<string>('All projects')
  const [selected, setSelected] = useState<Project | null>(null)
  const closeModal = useCallback(() => setSelected(null), [])
  const visible = projects.filter(
    (project) => filter === 'All projects' || project.category === filter,
  )

  return (
    <section id="projects" className="section section-anchor">
      <div className="container">
        <div className="projects-heading">
          <SectionHeading
            label="SELECTED WORK"
            title="From an idea to something real."
            description="A selection of things I’ve built, explored and imagined."
          />
          <span className="section-aside">
            BUILT WITH INTENTION<small>AND A LITTLE EXPERIMENTATION.</small>
          </span>
        </div>
        <div className="project-filters" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={filter === item ? 'selected' : ''}
              aria-pressed={filter === item}
            >
              {item}
              {item === 'All projects' && (
                <span>{projects.length.toString().padStart(2, '0')}</span>
              )}
            </button>
          ))}
        </div>
        <div className="projects-grid" key={filter}>
          {visible.map((project, i) => (
            <ProjectCard
              project={project}
              index={i}
              key={project.id}
              onOpen={setSelected}
            />
          ))}
        </div>
        <p className="project-preview-note">
          Custom interface studies visualize the projects. AI concepts are
          marked as concepts.
        </p>
      </div>
      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </section>
  )
}
