/**
 * Auth Service
 *
 * Handles all authentication-related API calls.
 */

import { apiClient, tokenStorage } from './apiClient'
import { ENDPOINTS } from '@/config'
import type { User, AuthTokens, AuthResponse } from '@/types'

/**
 * Login with email and password
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.LOGIN, {
    email,
    password,
  })

  // Store tokens on successful login
  if (response.success && response.data) {
    tokenStorage.setTokens(
      response.data.access_token,
      response.data.refresh_token
    )
  }

  return response
}

/**
 * Register a new user
 */
export async function signup(
  email: string,
  password: string,
  fullName?: string
): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.SIGNUP, {
    email,
    password,
    full_name: fullName,
  })

  // Store tokens on successful signup
  if (response.success && response.data) {
    tokenStorage.setTokens(
      response.data.access_token,
      response.data.refresh_token
    )
  }

  return response
}

/**
 * Get current user profile with credits
 */
export async function getMe(): Promise<{ success: boolean; data: User & { credits: { total: number; subscription: number; purchased: number } } }> {
  return apiClient.get(ENDPOINTS.AUTH.ME)
}

/**
 * Refresh access token using refresh token
 */
export async function refreshTokens(): Promise<AuthTokens | null> {
  const refreshToken = tokenStorage.getRefreshToken()
  if (!refreshToken) {
    return null
  }

  try {
    const response = await apiClient.post<{ success: boolean; data: AuthTokens }>(
      ENDPOINTS.AUTH.REFRESH,
      { refresh_token: refreshToken }
    )

    if (response.success && response.data) {
      tokenStorage.setTokens(
        response.data.access_token,
        response.data.refresh_token
      )
      return response.data
    }
    return null
  } catch {
    // If refresh fails, clear tokens
    tokenStorage.clearTokens()
    return null
  }
}

/**
 * Verify current token is valid
 */
export async function verifyToken(): Promise<boolean> {
  try {
    const response = await apiClient.get<{ success: boolean; data: { valid: boolean } }>(
      ENDPOINTS.AUTH.VERIFY
    )
    return response.success && response.data.valid
  } catch {
    return false
  }
}

/**
 * Logout - revoke token on server, then clear local tokens.
 *
 * Calls the backend /auth/logout endpoint to add the token to the
 * server-side blacklist (so it cannot be used even if it's stolen).
 * Always clears local tokens, even if the server call fails — the user
 * expects logout to work regardless of server availability.
 */
export async function logout(): Promise<void> {
  try {
    await apiClient.post(ENDPOINTS.AUTH.LOGOUT)
  } catch (e) {
    // Server logout failed (network error, server down, token already expired).
    // Continue with local logout — user still gets logged out from this device.
    console.warn('Server logout failed, continuing with local logout', e)
  }
  tokenStorage.clearTokens()
}

/**
 * Check if user has valid tokens stored
 */
export function hasStoredTokens(): boolean {
  return tokenStorage.hasTokens()
}

/**
 * Verify email address using token from verification email
 */
export async function verifyEmail(token: string): Promise<{ success: boolean; message?: string; error?: string }> {
  return apiClient.post(ENDPOINTS.AUTH.VERIFY_EMAIL, { token })
}

/**
 * Resend verification email (requires auth)
 */
export async function resendVerification(): Promise<{ success: boolean; message?: string; error?: string }> {
  return apiClient.post(ENDPOINTS.AUTH.RESEND_VERIFICATION)
}

/**
 * Request a password reset email.
 *
 * Always returns success regardless of whether the email exists
 * (the backend prevents email enumeration).
 */
export async function requestPasswordReset(email: string): Promise<{ success: boolean; data?: { message: string }; error?: string }> {
  return apiClient.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email })
}

/**
 * Reset password using a token from the reset email link.
 */
export async function resetPassword(token: string, password: string): Promise<{ success: boolean; data?: { message: string }; error?: string }> {
  return apiClient.post(ENDPOINTS.AUTH.RESET_PASSWORD, { token, password })
}

// Export as object for convenient importing
export const authService = {
  login,
  signup,
  getMe,
  refreshTokens,
  verifyToken,
  logout,
  hasStoredTokens,
  verifyEmail,
  resendVerification,
  requestPasswordReset,
  resetPassword,
}
