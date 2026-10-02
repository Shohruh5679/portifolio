import { useEffect, useRef } from 'react'
import { ArrowUpRight, Check, Github, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import type { Project } from '../data/projects'
import ProjectVisual from './ProjectVisual'

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], input, [tabindex="0"]',
        )
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus({ preventScroll: true })
    }
  }, [onClose])

  return createPortal(
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="project-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
      >
        <button
          className="modal-close icon-button"
          onClick={onClose}
          ref={closeRef}
          aria-label="Close project details"
        >
          <X size={22} />
        </button>
        <ProjectVisual variant={project.visual} />
        <div className="modal-content">
          <div className="project-meta">
            <span>{project.category}</span>
            <span className="project-status">{project.status}</span>
          </div>
          <span className="modal-eyebrow">{project.eyebrow}</span>
          <h2 id="project-modal-title">{project.title}</h2>
          <p id="project-modal-description">{project.description}</p>
          <h3>
            {project.status === 'Concept'
              ? 'Concepts & possibilities'
              : 'Inside the project'}
          </h3>
          <ul className="feature-list">
            {project.features.map((feature) => (
              <li key={feature}>
                <Check size={15} />
                {feature}
              </li>
            ))}
          </ul>
          <h3>Built with</h3>
          <div className="skill-tags">
            {project.technologies.map((technology) => (
              <span className="tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>
          <div className="modal-actions">
            {project.githubUrl ? (
              <a
                className="button button-outline"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} />
                GitHub
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <button className="button button-outline" disabled>
                <Github size={17} />
                GitHub
              </button>
            )}
            {project.liveUrl ? (
              <a
                className="button button-light"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <button className="button button-outline" disabled>
                Live Demo
                <ArrowUpRight size={16} />
              </button>
            )}
          </div>
          {(!project.githubUrl || !project.liveUrl) && (
            <p className="modal-link-note">
              {!project.githubUrl && !project.liveUrl
                ? 'Repository and demo links have not been provided for this project.'
                : !project.githubUrl
                  ? 'A repository link has not been provided for this project.'
                  : 'A live demo link has not been provided for this project.'}{' '}
              The preview above is an illustrative interface study.
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
