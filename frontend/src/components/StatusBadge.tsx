import type { ReactNode } from 'react'

type StatusBadgeProps = {
  children: ReactNode
}

export function StatusBadge({ children }: StatusBadgeProps) {
  return (
    <span className="status-badge">
      <span className="status-badge__dot" aria-hidden="true" />
      {children}
    </span>
  )
}
