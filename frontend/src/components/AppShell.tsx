import type { ReactNode } from 'react'
import { useState } from 'react'

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <div className="app-shell" id="top" data-theme={theme}>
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
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#assistant">AI Assistant</a>
          <a href="#job-matcher">Job Matcher</a>
        </nav>

        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${nextTheme} theme`}
          aria-pressed={theme === 'light'}
          onClick={() => setTheme(nextTheme)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="theme-toggle__icon"
          >
            {theme === 'dark' ? (
              <path
                d="M16.4 12.35A6.7 6.7 0 0 1 7.65 3.6a6.72 6.72 0 1 0 8.75 8.75Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            ) : (
              <>
                <circle
                  cx="10"
                  cy="10"
                  r="3.3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M10 2.5v1.2m0 12.6v1.2M17.5 10h-1.2M3.7 10H2.5m12.8-5.3-.85.85m-8.9 8.9-.85.85m12.3 0-.85-.85m-8.9-8.9-.85-.85"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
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
