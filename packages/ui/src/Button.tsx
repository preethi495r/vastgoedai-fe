// packages/ui/src/Button.tsx
// Framework-agnostic Button component

import type { ButtonProps, LinkComponent } from './types'

const variantStyles = {
  primary: 'bg-accent-orange text-white hover:text-white border-2 border-transparent',
  secondary: 'bg-transparent text-foreground border-2 border-foreground',
  outline: 'bg-transparent text-foreground border-2 border-border',
}

const sizeStyles = {
  small: 'px-4 py-2 text-sm',
  medium: 'px-6 py-3 text-base',
  large: 'px-8 py-4 text-lg',
}

export interface ButtonWithLinkProps extends ButtonProps {
  /**
   * Optional Link component for internal navigation.
   * - In Next.js: pass `Link` from 'next/link'
   * - In Vite/React Router: pass `Link` from 'react-router-dom'
   * - If not provided, uses <a> tag for all links
   */
  LinkComponent?: LinkComponent
}

export function Button({
  children,
  variant = 'primary',
  size = 'medium',
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
  LinkComponent,
}: ButtonWithLinkProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-full transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2'

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${
    disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
  }`

  if (href) {
    const isExternal = href.startsWith('http')

    // External links always use <a> tag
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedStyles}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
        >
          {children}
        </a>
      )
    }

    // Internal links use LinkComponent if provided, otherwise <a> tag
    if (LinkComponent) {
      return (
        <LinkComponent
          href={href}
          className={combinedStyles}
          aria-label={ariaLabel}
          onClick={onClick as any}
        >
          {children}
        </LinkComponent>
      )
    }

    // Fallback to <a> tag for internal links
    return (
      <a
        href={href}
        className={combinedStyles}
        aria-label={ariaLabel}
        onClick={onClick as any}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick as any}
      className={combinedStyles}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
