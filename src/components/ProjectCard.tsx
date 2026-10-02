import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../data/projects'
import ProjectVisual from './ProjectVisual'

export default function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: (project: Project) => void
}) {
  return (
    <article
      className={`project-card reveal ${index % 4 === 0 || index % 4 === 3 ? 'project-wide' : ''}`}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest('button, a')) onOpen(project)
      }}
    >
      <button
        className="project-preview-button"
        onClick={() => onOpen(project)}
        aria-label={`View ${project.title} details`}
      >
        <ProjectVisual variant={project.visual} />
        <span className="preview-open">
          <ArrowUpRight size={21} />
        </span>
      </button>
      <div className="project-info">
        <div className="project-meta">
          <span>{project.category}</span>
          <span className="project-status">{project.status}</span>
        </div>
        <button
          className="project-title-button"
          onClick={() => onOpen(project)}
        >
          <h3>{project.title}</h3>
          <ArrowUpRight size={22} />
        </button>
        <p>{project.description}</p>
        <div className="project-tech">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="project-links">
          <button onClick={() => onOpen(project)}>
            Explore project
            <ArrowUpRight size={14} />
          </button>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
            >
              <Github size={14} />
              GitHub
            </a>
          ) : (
            <button
              className="repository-note"
              disabled
              title="A repository URL has not been provided"
            >
              <Github size={13} />
              GitHub · Not linked
            </button>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live demo
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
