/**
 * API Client
 *
 * Generic HTTP client with token management and error handling.
 * All API services should use this client for HTTP requests.
 */

import { API_BASE_URL, TIMEOUTS, STORAGE_KEYS } from '@/config'
import type { RequestConfig } from '@/types'

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  public statusCode: number
  public errorCode: string
  public details?: Record<string, unknown>

  constructor(
    message: string,
    statusCode: number,
    errorCode: string = 'UNKNOWN_ERROR',
    details?: Record<string, unknown>
  ) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
    this.errorCode = errorCode
    this.details = details
  }
}

/**
 * Endpoints where a 401 means "wrong credentials" / "invalid request body",
 * not "session expired". For these, the centralized unauthorized handler
 * MUST NOT fire — the page (Login, ResetPassword, etc.) shows its own inline
 * error and stays put. /auth/logout and /auth/refresh are listed to avoid
 * re-entrant loops when the handler itself is invalidating the session.
 */
const UNAUTH_HANDLER_SKIP_PATTERNS = [
  '/auth/login',
  '/auth/signup',
  '/auth/refresh',
  '/auth/logout',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/verify-email',
] as const

let unauthorizedHandler: (() => void | Promise<void>) | null = null

/**
 * Register a handler invoked on every 401 from a non-auth endpoint.
 * Typically used to log the user out and redirect to /login when their
 * session expires mid-session. Pass null to unregister.
 */
export function setUnauthorizedHandler(
  handler: (() => void | Promise<void>) | null
): void {
  unauthorizedHandler = handler
}

function shouldDispatchUnauthorized(endpoint: string): boolean {
  return !UNAUTH_HANDLER_SKIP_PATTERNS.some((p) => endpoint.startsWith(p))
}

/**
 * Token storage utilities
 */
export const tokenStorage = {
  getAccessToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
  },

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken)
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken)
  },

  clearTokens(): void {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
  },

  hasTokens(): boolean {
    return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  },
}

/**
 * Make an API request
 */
async function request<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<T> {
  const {
    method = 'GET',
    body,
    headers = {},
    timeout = TIMEOUTS.DEFAULT,
  } = config

  const url = `${API_BASE_URL}${endpoint}`
  const accessToken = tokenStorage.getAccessToken()

  // Build headers
  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  }

  if (accessToken) {
    requestHeaders['Authorization'] = `Bearer ${accessToken}`
  }

  // Create abort controller for timeout
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    // Handle non-JSON responses
    const contentType = response.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      if (!response.ok) {
        throw new ApiError('Server error', response.status, 'SERVER_ERROR')
      }
      return {} as T
    }

    const data = await response.json()

    // Handle rate limiting
    if (response.status === 429) {
      throw new ApiError(
        data.error?.message || 'Rate limited',
        429,
        'RATE_LIMITED',
        data.error?.details
      )
    }

    // Handle error responses
    if (!response.ok) {
      // Centralized session-expired dispatch. Skip auth endpoints (login,
      // signup, etc.) where 401 means wrong credentials, not expired session.
      if (response.status === 401 && unauthorizedHandler && shouldDispatchUnauthorized(endpoint)) {
        // Fire-and-forget — handler is async (logout + navigate). We don't
        // block the throw on it; the caller still gets the rejection so any
        // local UI state can react if needed.
        void unauthorizedHandler()
      }
      throw new ApiError(
        data.error?.message || data.error || 'An error occurred',
        response.status,
        data.error?.code || 'UNKNOWN_ERROR',
        data.error?.details
      )
    }

    return data as T
  } catch (error) {
    clearTimeout(timeoutId)

    if (error instanceof ApiError) {
      throw error
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timed out', 408, 'TIMEOUT')
    }

    throw new ApiError(
      error instanceof Error ? error.message : 'Network error',
      0,
      'NETWORK_ERROR'
    )
  }
}

/**
 * API client with convenience methods
 */
export const apiClient = {
  get<T>(endpoint: string, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    return request<T>(endpoint, { ...config, method: 'GET' })
  },

  post<T>(endpoint: string, body?: unknown, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    return request<T>(endpoint, { ...config, method: 'POST', body })
  },

  put<T>(endpoint: string, body?: unknown, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    return request<T>(endpoint, { ...config, method: 'PUT', body })
  },

  patch<T>(endpoint: string, body?: unknown, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    return request<T>(endpoint, { ...config, method: 'PATCH', body })
  },

  delete<T>(endpoint: string, config?: Omit<RequestConfig, 'method' | 'body'>): Promise<T> {
    return request<T>(endpoint, { ...config, method: 'DELETE' })
  },
}
