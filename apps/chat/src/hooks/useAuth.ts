/**
 * useAuth Hook
 *
 * Provides access to authentication context.
 * Must be used within an AuthProvider.
 */

import { useContext } from 'react'
import { AuthContext } from '@/contexts/AuthContext'
import type { AuthContextValue } from '@/types'

/**
 * Hook to access authentication state and methods
 *
 * @throws Error if used outside of AuthProvider
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { user, isAuthenticated, login, logout } = useAuth()
 *
 *   if (!isAuthenticated) {
 *     return <LoginPrompt />
 *   }
 *
 *   return <div>Welcome, {user?.full_name}</div>
 * }
 * ```
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}
