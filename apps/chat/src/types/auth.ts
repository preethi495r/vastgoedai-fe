// Authentication-related TypeScript types

// Subscription info from /api/auth/me
export interface UserSubscription {
  plan_slug: string
  plan_name: string
  status: string
  billing_cycle: string
  credits_per_month: number
  renews_at: string
}

// User persona — drives prompt and pipeline personalization.
//   'architect'    → construction professionals (architects, draftsmen, contractors, advisors)
//   'huiseigenaar' → homeowners and real-estate professionals (owners, realtors, appraisers)
//   null           → user has not yet chosen one (frontend gates them to /persona)
export type Persona = 'architect' | 'huiseigenaar'

// User object returned from API
export interface User {
  id: string
  email: string
  full_name: string
  persona: Persona | null
  auth_provider: string
  is_active: boolean
  is_verified: boolean
  created_at: string
  last_login: string | null
  user_type: 'subscriber' | 'report_buyer'
  can_chat: boolean
  can_buy_credit_packs: boolean
  can_buy_reports: boolean
  subscription: UserSubscription | null
}

// User credits information
export interface UserCredits {
  total: number
  subscription: number
  purchased: number
}

// User profile with credits
export interface UserProfile {
  id: string
  email: string
  full_name: string
  persona: Persona | null
  auth_provider: string
  is_active: boolean
  is_verified: boolean
  created_at: string
  last_login: string | null
  credits: UserCredits
}

// Auth tokens
export interface AuthTokens {
  access_token: string
  refresh_token: string
}

// Login request payload
export interface LoginRequest {
  email: string
  password: string
}

// Signup request payload
export interface SignupRequest {
  email: string
  password: string
  full_name?: string
}

// Auth response from login/signup
export interface AuthResponse {
  success: boolean
  data: {
    user: User
    access_token: string
    refresh_token: string
  }
  message?: string
}

// API error response
export interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: Record<string, unknown>
  }
}

// Auth state for context
export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

// Auth context value
export interface AuthContextValue extends AuthState {
  credits: UserCredits | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, fullName?: string) => Promise<boolean>
  logout: () => Promise<void>
  clearError: () => void
  refreshUser: () => Promise<void>
  /** Updates the user's persona via the backend API and refreshes local state. */
  updatePersona: (persona: Persona) => Promise<void>
}
