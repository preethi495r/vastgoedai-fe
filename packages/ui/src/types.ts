// packages/ui/src/types.ts
// Shared component types

import type { ReactNode, ComponentType, MouseEventHandler } from 'react'

// Button component types
export interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  href?: string
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  ariaLabel?: string
}

// Section component types
export interface SectionProps {
  children: ReactNode
  className?: string
  background?: 'default' | 'white' | 'dark' | 'light-gray' | 'alt' | 'banner'
  id?: string
}

// Container component types
export interface ContainerProps {
  children: ReactNode
  className?: string
  size?: 'small' | 'medium' | 'large' | 'full'
}

// Link component type for framework-agnostic links
export interface LinkComponentProps {
  href: string
  className?: string
  children: ReactNode
  onClick?: MouseEventHandler<HTMLAnchorElement>
  'aria-label'?: string
}

export type LinkComponent = ComponentType<LinkComponentProps>
