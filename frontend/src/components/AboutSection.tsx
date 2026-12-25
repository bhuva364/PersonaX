import { candidate } from '../data/portfolio'
import { Panel } from './Panel'
import { SectionHeading } from './SectionHeading'

export function AboutSection() {
  return (
    <section
      className="portfolio-section about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <SectionHeading
        number="02 / PROFILE"
        eyebrow={`ABOUT ${candidate.name.toUpperCase()}`}
        title="Building intelligent applications with AI."
        titleId="about-title"
        description={candidate.summary}
      />

      <div className="about-grid">
        <Panel className="about-card">
          <p className="card-kicker">EDUCATION</p>
          <div className="education-list">
            {candidate.education.map((record) => (
              <article className="education-entry" key={record.institution}>
                <div>
                  <h3>{record.degree}</h3>
                  {record.specialization && (
                    <p className="education-entry__specialization">
                      {record.specialization}
                    </p>
                  )}
                  <p className="education-entry__institution">
                    {record.institution}
                  </p>
                </div>
                <span className="education-entry__period">{record.period}</span>
              </article>
            ))}
          </div>
        </Panel>

        <Panel className="about-card focus-card">
          <p className="card-kicker">CURRENT FOCUS</p>
          <p className="focus-card__summary">{candidate.focus}</p>
          <div className="focus-card__learning">
            <h3>Currently learning</h3>
            <div className="tag-list">
              {candidate.skillGroups[2].skills.map((skill) => (
                <span className="tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Panel>
      </div>

      <div className="skills-grid" aria-label="Profile skills">
        {candidate.skillGroups.map((group, index) => (
          <article className="skill-group" key={group.label}>
            <span className="skill-group__index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{group.label}</h3>
            <p>{group.skills.join(' · ')}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
