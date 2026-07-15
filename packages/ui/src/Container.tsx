// packages/ui/src/Container.tsx
// Framework-agnostic Container component

import type { ContainerProps } from './types'

const sizeStyles = {
  small: 'max-w-3xl',
  medium: 'max-w-5xl',
  large: 'max-w-7xl',
  full: 'max-w-full',
}

export function Container({
  children,
  className = '',
  size = 'large',
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizeStyles[size]} ${className}`}
    >
      {children}
    </div>
  )
}
