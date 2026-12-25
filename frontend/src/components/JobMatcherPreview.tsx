import { useState } from 'react'
import type { FormEvent } from 'react'
import { Panel } from './Panel'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'
import {
  analyzeJobMatch,
  type MatchAnalysis,
} from '../services/jobMatchApi'

const MAX_JOB_DESCRIPTION_LENGTH = 12000

function errorMessage(error: unknown): string {
  if (error instanceof TypeError) {
    return 'Could not reach the PersonaX API. Check that the backend is running and the API URL is correct.'
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'The job match analysis could not be completed.'
}

export function JobMatcherPreview() {
  const [jobDescription, setJobDescription] = useState('')
  const [analysis, setAnalysis] = useState<MatchAnalysis | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedDescription = jobDescription.trim()
    if (!trimmedDescription || isAnalyzing) {
      return
    }

    setIsAnalyzing(true)
    setAnalysis(null)
    setError(null)
    try {
      const result = await analyzeJobMatch(trimmedDescription)
      setAnalysis(result)
    } catch (requestError) {
      setError(errorMessage(requestError))
    } finally {
      setIsAnalyzing(false)
    }
  }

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
          <form onSubmit={handleSubmit}>
            <label className="card-kicker" htmlFor="job-description">
              PASTE A JOB DESCRIPTION
            </label>
            <textarea
              id="job-description"
              className="job-description-input"
              placeholder="Paste the role requirements here..."
              rows={9}
              maxLength={MAX_JOB_DESCRIPTION_LENGTH}
              value={jobDescription}
              onChange={(event) => {
                setJobDescription(event.currentTarget.value)
                setAnalysis(null)
                setError(null)
              }}
              aria-describedby={
                error ? 'matcher-note matcher-error' : 'matcher-note'
              }
            />
            <button
              type="submit"
              className="analyze-button"
              disabled={!jobDescription.trim() || isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing…' : 'Analyze role'}
            </button>
            <p className="matcher-input-panel__note" id="matcher-note">
              Maximum 12,000 characters. Scores are estimates based on profile
              evidence.
            </p>
            {error && (
              <p className="matcher-error" id="matcher-error" role="alert">
                {error}
              </p>
            )}
          </form>
        </Panel>

        <Panel className="matcher-results-panel">
          <div className="matcher-results-panel__header">
            <p className="card-kicker">MATCH ANALYSIS</p>
            <StatusBadge>
              {isAnalyzing
                ? 'Analyzing'
                : analysis
                  ? 'Analysis complete'
                  : 'Awaiting analysis'}
            </StatusBadge>
          </div>
          <div className="matcher-results" aria-busy={isAnalyzing}>
            {isAnalyzing && (
              <p className="matcher-loading" role="status">
                Analyzing the job description against profile evidence…
              </p>
            )}
            <div className="match-score">
              <span>Estimated match</span>
              <strong
                aria-label={
                  analysis
                    ? `Estimated match ${analysis.match_score} percent`
                    : 'No score yet'
                }
              >
                {analysis ? `${analysis.match_score}%` : '—'}
              </strong>
            </div>
            <div className="match-result-row">
              <h3>Matching skills</h3>
              {analysis ? (
                analysis.matching_skills.length ? (
                  <ul className="match-skill-list">
                    {analysis.matching_skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No matching skills were identified in the profile.</p>
                )
              ) : (
                <p>Matches supported by the profile will appear here.</p>
              )}
            </div>
            <div className="match-result-row">
              <h3>Requirements without profile evidence</h3>
              {analysis ? (
                analysis.missing_skills.length ? (
                  <>
                    <p>
                      These requirements are unverified in the profile; this
                      does not prove a deficiency.
                    </p>
                    <ul className="match-skill-list">
                      {analysis.missing_skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>
                    No unverified requirements were identified for this
                    profile.
                  </p>
                )
              ) : (
                <p>Requirements without evidence will appear here.</p>
              )}
            </div>
            <div className="match-result-row">
              <h3>Recommendation</h3>
              <p>
                {analysis
                  ? analysis.recommendation
                  : 'The profile-based recommendation will appear here.'}
              </p>
            </div>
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
