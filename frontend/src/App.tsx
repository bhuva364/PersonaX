import { AppShell } from './components/AppShell'
import { ButtonLink } from './components/ButtonLink'
import { Panel } from './components/Panel'
import { StatusBadge } from './components/StatusBadge'
import './App.css'

const principles = [
  {
    number: '01',
    title: 'Beyond the résumé',
    description:
      'Make room for the context and curiosity that a list of credentials can miss.',
  },
  {
    number: '02',
    title: 'Grounded in evidence',
    description:
      'Build a recruiter experience that keeps candidate information clear and considered.',
  },
  {
    number: '03',
    title: 'Designed to grow',
    description:
      'Start with a thoughtful foundation, then add focused tools one phase at a time.',
  },
]

function App() {
  return (
    <AppShell>
      <main id="overview">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">
              <span className="eyebrow__spark" aria-hidden="true" />
              AI portfolio assistant for recruiters
            </p>
            <h1 id="hero-title">
              Beyond the résumé.
              <span>Ask Nova.</span>
            </h1>
            <p className="hero__summary">
              A more considered way to explore a candidate’s story. PersonaX is
              building a recruiter-first workspace, one useful step at a time.
            </p>
            <div className="hero__actions">
              <ButtonLink href="#principles">
                Explore the approach
                <svg
                  aria-hidden="true"
                  className="button-link__icon"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </ButtonLink>
              <span className="hero__caption">The foundation is in place.</span>
            </div>
          </div>

          <Panel className="nova-card">
            <div className="nova-card__glow" aria-hidden="true" />
            <div className="nova-card__header">
              <div className="nova-identity">
                <span className="nova-identity__mark" aria-hidden="true">
                  N
                </span>
                <span>
                  <strong>Nova</strong>
                  <small>Your recruiter assistant</small>
                </span>
              </div>
              <StatusBadge>Foundation</StatusBadge>
            </div>

            <div className="nova-orbit" aria-hidden="true">
              <span className="nova-orbit__ring nova-orbit__ring--outer" />
              <span className="nova-orbit__ring nova-orbit__ring--inner" />
              <span className="nova-orbit__star">N</span>
              <span className="nova-orbit__spark nova-orbit__spark--one" />
              <span className="nova-orbit__spark nova-orbit__spark--two" />
            </div>

            <div className="nova-card__footer">
              <div>
                <p className="nova-card__eyebrow">PERSONAX / PHASE 01</p>
                <h2>A thoughtful place to begin.</h2>
              </div>
              <span className="nova-card__index" aria-hidden="true">
                01
              </span>
            </div>
          </Panel>
        </section>

        <section
          className="principles"
          id="principles"
          aria-labelledby="principles-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">A considered foundation</p>
              <h2 id="principles-title">Built around better conversations.</h2>
            </div>
            <p className="section-heading__summary">
              The first phase establishes the experience. The next steps will
              bring Nova’s recruiter tools into focus.
            </p>
          </div>

          <div className="principle-grid">
            {principles.map((principle) => (
              <Panel className="principle-card" key={principle.number}>
                <span className="principle-card__number">
                  {principle.number}
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </Panel>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  )
}

export default App
