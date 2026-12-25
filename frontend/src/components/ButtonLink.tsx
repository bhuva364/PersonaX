import type { ReactNode } from 'react'

type ButtonLinkProps = {
  children: ReactNode
  href: string
}

export function ButtonLink({ children, href }: ButtonLinkProps) {
  return (
    <a className="button-link" href={href}>
      {children}
    </a>
  )
}
