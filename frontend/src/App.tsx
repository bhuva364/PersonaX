import { AboutSection } from './components/AboutSection'
import { AssistantPreview } from './components/AssistantPreview'
import { ButtonLink } from './components/ButtonLink'
import { JobMatcherPreview } from './components/JobMatcherPreview'
import { SelectedWorkSection } from './components/SelectedWorkSection'
import { AppShell } from './components/AppShell'
import { candidate } from './data/portfolio'
import './App.css'

function ArrowIcon() {
  return (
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
  )
}

function DownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="button-link__icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M10 3.75v12.5m0 0 5-5m-5 5-5-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function App() {
  return (
    <AppShell>
      <main id="overview">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="section-index">01 / INTRODUCTION</p>
            <p className="eyebrow">{candidate.headline}</p>
            <h1 id="hero-title">
              <span className="hero__highlight">Building intelligent</span>
              <span className="hero__highlight">systems.</span>
              <span className="hero__muted">Solving real problems.</span>
            </h1>
            <p className="hero__summary">
              I’m {candidate.name}, an AI student focused on machine learning,
              generative AI, and LLM-powered applications.
            </p>
            <div className="hero__actions">
              <ButtonLink href="#projects" variant="primary">
                Explore Projects
                <DownIcon />
              </ButtonLink>
              <ButtonLink href="#assistant" variant="quiet">
                Talk to Nova
                <ArrowIcon />
              </ButtonLink>
            </div>
          </div>

          <aside className="hero__details" aria-label="Profile details">
            <div className="hero__detail">
              <span>BASED IN</span>
              <strong>{candidate.location}</strong>
            </div>
            <div className="hero__detail">
              <span>STUDYING AT</span>
              <strong>Parul University</strong>
            </div>
          </aside>
        </section>

        <AboutSection />
        <SelectedWorkSection />
        <AssistantPreview />
        <JobMatcherPreview />
      </main>
    </AppShell>
  )
}

export default App
