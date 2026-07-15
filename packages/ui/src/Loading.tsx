// packages/ui/src/Loading.tsx
// Loading spinner component

interface LoadingProps {
  className?: string
  size?: 'small' | 'medium' | 'large'
}

const sizeStyles = {
  small: 'h-6 w-6 border-2',
  medium: 'h-10 w-10 border-4',
  large: 'h-16 w-16 border-4',
}

export function Loading({ className = '', size = 'medium' }: LoadingProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`animate-spin rounded-full border-primary border-t-transparent ${sizeStyles[size]}`}
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}

/**
 * Full page loading state - use in loading.tsx files
 */
export function PageLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Loading size="large" />
    </div>
  )
}
