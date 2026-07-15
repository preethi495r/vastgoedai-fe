/**
 * Authentication Context
 *
 * Provides global authentication state and methods throughout the app.
 * Handles login, signup, logout, and session restoration.
 *
 * Use the useAuth hook from @/hooks to access this context.
 */

import {
  createContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import type { User, UserCredits, AuthContextValue, Persona } from '@/types'
import {
  authService,
  tokenStorage,
  ApiError,
  userService,
} from '@/services'

// Legacy localStorage key from the per-browser persona implementation.
// Cleaned up once the user has a server-side persona.
const LEGACY_PERSONA_KEY = 'vastgoedai_persona'

// Create context with undefined default (will be set by provider)
export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

// Provider props
interface AuthProviderProps {
  children: ReactNode
}

/**
 * Auth Provider Component
 *
 * Wrap your app with this to provide authentication state to all components.
 *
 * @example
 * ```tsx
 * // In App.tsx or main.tsx
 * <AuthProvider>
 *   <RouterProvider router={router} />
 * </AuthProvider>
 * ```
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [credits, setCredits] = useState<UserCredits | null>(null)
  const [isLoading, setIsLoading] = useState(true) // Start loading to check existing session
  const [error, setError] = useState<string | null>(null)

  // Computed auth state
  const isAuthenticated = !!user

  /**
   * Clear any auth errors
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  /**
   * Fetch current user from API
   */
  const refreshUser = useCallback(async () => {
    try {
      const response = await authService.getMe()
      if (response.success && response.data) {
        const { credits: userCredits, ...userFields } = response.data
        setUser(userFields)
        setCredits(userCredits)
      }
    } catch {
      // If fetching user fails, clear auth state
      setUser(null)
      setCredits(null)
      tokenStorage.clearTokens()
    }
  }, [])

  /**
   * Login with email and password
   */
  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await authService.login(email, password)

      if (response.success && response.data) {
        setUser(response.data.user)
        await refreshUser()
        setIsLoading(false)
        return true
      }

      setError('Login failed')
      setIsLoading(false)
      return false
    } catch (err) {
      const message = err instanceof ApiError
        ? err.message
        : 'An unexpected error occurred'
      setError(message)
      setIsLoading(false)
      return false
    }
  }, [refreshUser])

  /**
   * Register a new user
   */
  const signup = useCallback(async (
    email: string,
    password: string,
    fullName?: string
  ): Promise<boolean> => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await authService.signup(email, password, fullName)

      if (response.success && response.data) {
        setUser(response.data.user)
        await refreshUser()
        setIsLoading(false)
        return true
      }

      setError('Registration failed')
      setIsLoading(false)
      return false
    } catch (err) {
      const message = err instanceof ApiError
        ? err.message
        : 'An unexpected error occurred'
      setError(message)
      setIsLoading(false)
      return false
    }
  }, [refreshUser])

  /**
   * Update the user's persona on the backend, then mirror into local state.
   * Throws on failure so callers can surface an error to the user.
   */
  const updatePersona = useCallback(async (persona: Persona): Promise<void> => {
    const res = await userService.updateProfile({ persona })
    if (!res.success || !res.data) {
      throw new Error('Failed to update persona')
    }
    setUser((prev) => (prev ? { ...prev, persona: res.data.persona } : prev))
  }, [])

  // Drop the legacy per-browser persona key once the user has a server-side persona.
  useEffect(() => {
    if (user && user.persona) {
      try {
        localStorage.removeItem(LEGACY_PERSONA_KEY)
      } catch {
        // Ignore — private mode etc.
      }
    }
  }, [user])

  /**
   * Logout - revoke token on server and clear all auth state
   */
  const logout = useCallback(async () => {
    await authService.logout()
    setUser(null)
    setCredits(null)
    setError(null)
  }, [])

  /**
   * Check for existing session on mount
   */
  useEffect(() => {
    const initAuth = async () => {
      // Check if we have stored tokens
      if (!authService.hasStoredTokens()) {
        setIsLoading(false)
        return
      }

      // Try to verify token and get user
      try {
        const isValid = await authService.verifyToken()

        if (isValid) {
          await refreshUser()
        } else {
          // Try to refresh the token
          const newTokens = await authService.refreshTokens()
          if (newTokens) {
            await refreshUser()
          } else {
            // Refresh failed, clear everything
            tokenStorage.clearTokens()
          }
        }
      } catch {
        // Auth check failed, clear tokens
        tokenStorage.clearTokens()
      }

      setIsLoading(false)
    }

    initAuth()
  }, [refreshUser])

  // Context value
  const value: AuthContextValue = {
    user,
    credits,
    isAuthenticated,
    isLoading,
    error,
    login,
    signup,
    logout,
    clearError,
    refreshUser,
    updatePersona,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
