// packages/ui/src/Section.tsx
// Framework-agnostic Section component

import type { SectionProps } from './types'

const backgroundStyles = {
  default: 'bg-background',
  white: 'bg-background-white',
  dark: 'bg-background-dark text-foreground-light',
  'light-gray': 'bg-accent-light-gray',
  alt: 'bg-background-alt',
  banner: 'bg-background-banner',
}

export function Section({
  children,
  className = '',
  background = 'default',
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-12 md:py-16 lg:py-20 ${backgroundStyles[background]} ${className}`}
    >
      {children}
    </section>
  )
}
