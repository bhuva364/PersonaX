import type { ReactNode } from 'react'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell" id="top">
      <a className="skip-link" href="#overview">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="PersonaX home">
          <span className="brand__mark" aria-hidden="true">
            P
          </span>
          <span className="brand__text">
            <strong>PersonaX</strong>
            <small>Recruiter workspace</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#overview" aria-current="page">
            Overview
          </a>
          <a href="#principles">Our approach</a>
        </nav>

        <div className="site-header__phase">
          <span className="site-header__phase-dot" aria-hidden="true" />
          Phase 1
        </div>
      </header>

      <div className="page-content">{children}</div>

      <footer className="site-footer">
        <a className="site-footer__brand" href="#top">
          PersonaX
        </a>
        <span>Beyond the résumé. Ask Nova.</span>
        <span className="site-footer__note">A recruiter-first experience</span>
      </footer>
    </div>
  )
}
