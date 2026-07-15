// Button component types
export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'small' | 'medium' | 'large'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  ariaLabel?: string
}

// Section component types
export interface SectionProps {
  children: React.ReactNode
  className?: string
  background?: 'default' | 'white' | 'dark' | 'light-gray' | 'alt'
  id?: string
}

// Container component types
export interface ContainerProps {
  children: React.ReactNode
  className?: string
  size?: 'small' | 'medium' | 'large' | 'full'
}

// Re-export chat types
export * from './chat'

// Re-export auth types
export * from './auth'

// Re-export api types
export * from './api'

// Re-export payment types
export * from './payment'
