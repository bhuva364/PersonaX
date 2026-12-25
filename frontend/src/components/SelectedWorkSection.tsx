import { projects } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function SelectedWorkSection() {
  return (
    <section
      className="portfolio-section work-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <SectionHeading
        number="03 / SELECTED WORK"
        eyebrow="PROJECTS"
        title="Selected work"
        titleId="projects-title"
        description="Projects and work in progress listed in Raj’s profile, with their original technology stacks."
      />

      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-row" key={project.name}>
            <span className="project-row__index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="project-row__content">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul
                className="project-row__technologies"
                aria-label={`${project.name} technologies`}
              >
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
            {project.github && (
              <a
                className="project-row__github"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
              >
                GitHub
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="external-link-icon"
                >
                  <path
                    d="M5 11 11 5M5.5 5H11v5.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
