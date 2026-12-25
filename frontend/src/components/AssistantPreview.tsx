import { candidate } from '../data/portfolio'
import { Panel } from './Panel'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

export function AssistantPreview() {
  return (
    <section
      className="portfolio-section assistant-section"
      id="assistant"
      aria-labelledby="assistant-title"
    >
      <SectionHeading
        number="04 / AI ASSISTANT"
        eyebrow="NOVA"
        title={`Ask Nova about ${candidate.name}.`}
        titleId="assistant-title"
        description="A profile-grounded recruiter assistant. The chat experience will be connected to the existing API in a later phase."
      />

      <Panel className="assistant-panel">
        <div className="assistant-panel__header">
          <div className="assistant-identity">
            <span className="assistant-identity__mark" aria-hidden="true">
              N
            </span>
            <span>
              <strong>Nova</strong>
              <small>PersonaX AI assistant</small>
            </span>
          </div>
          <div className="assistant-panel__status">
            <StatusBadge>Preview only</StatusBadge>
            <span>API not connected</span>
          </div>
        </div>

        <div className="assistant-panel__conversation" aria-live="polite">
          <div className="assistant-message">
            <span className="assistant-message__avatar" aria-hidden="true">
              N
            </span>
            <div>
              <p className="assistant-message__label">NOVA / WELCOME</p>
              <p>
                Hi, I’m Nova, PersonaX’s AI assistant. Ask me about Raj’s
                projects, education, or current focus.
              </p>
            </div>
          </div>
          <p className="assistant-panel__notice">
            Chat and session handling will be enabled after API integration.
          </p>
        </div>

        <div className="assistant-composer">
          <label className="visually-hidden" htmlFor="nova-message">
            Message Nova
          </label>
          <textarea
            id="nova-message"
            rows={1}
            placeholder="Nova chat will be available in a later phase."
            disabled
          />
          <button type="button" className="send-button" disabled>
            Send
          </button>
        </div>
      </Panel>
    </section>
  )
}
