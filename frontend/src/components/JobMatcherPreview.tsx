import { Panel } from './Panel'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

export function JobMatcherPreview() {
  return (
    <section
      className="portfolio-section matcher-section"
      id="job-matcher"
      aria-labelledby="matcher-title"
    >
      <SectionHeading
        number="05 / JOB MATCHER"
        eyebrow="ROLE ALIGNMENT"
        title="See how the profile aligns."
        titleId="matcher-title"
        description="Add a role description to compare its requirements with the evidence in the candidate profile."
      />

      <div className="matcher-layout">
        <Panel className="matcher-input-panel">
          <label className="card-kicker" htmlFor="job-description">
            PASTE A JOB DESCRIPTION
          </label>
          <textarea
            id="job-description"
            className="job-description-input"
            placeholder="Paste the role requirements here..."
            rows={9}
            aria-describedby="matcher-note"
          />
          <button type="button" className="analyze-button" disabled>
            Analyze role
          </button>
          <p className="matcher-input-panel__note" id="matcher-note">
            Analysis will be enabled after API integration.
          </p>
        </Panel>

        <Panel className="matcher-results-panel">
          <div className="matcher-results-panel__header">
            <p className="card-kicker">MATCH ANALYSIS</p>
            <StatusBadge>Awaiting analysis</StatusBadge>
          </div>
          <div className="match-score">
            <span>Estimated match</span>
            <strong aria-label="No score yet">—</strong>
          </div>
          <div className="match-result-row">
            <h3>Matching skills</h3>
            <p>Matches supported by the profile will appear here.</p>
          </div>
          <div className="match-result-row">
            <h3>Requirements without profile evidence</h3>
            <p>Requirements without evidence will appear here.</p>
          </div>
          <div className="match-result-row">
            <h3>Recommendation</h3>
            <p>The profile-based recommendation will appear here.</p>
          </div>
        </Panel>
      </div>
      <p className="matcher-disclaimer">
        Any match score is an estimate, not a hiring probability. A missing
        skill means the profile has no evidence for that requirement; it does
        not prove a deficiency.
      </p>
    </section>
  )
}
