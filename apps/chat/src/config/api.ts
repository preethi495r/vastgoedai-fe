/**
 * API Configuration
 *
 * Centralized configuration for API endpoints, timeouts, and feature flags.
 * All API-related constants should be defined here.
 */

// Base URL from environment
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

// Request timeouts (in milliseconds)
export const TIMEOUTS = {
  DEFAULT: 30000,      // 30 seconds for normal requests
  STREAMING: 120000,   // 2 minutes for streaming requests
  UPLOAD: 60000,       // 1 minute for file uploads
} as const

// Local storage keys for auth tokens
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'vastgoed_access_token',
  REFRESH_TOKEN: 'vastgoed_refresh_token',
} as const

// API endpoints
export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    VERIFY: '/auth/verify',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    HANDOFF_TOKEN: '/auth/handoff-token',
    VALIDATE_HANDOFF: '/auth/validate-handoff',
  },
  USERS: {
    PROFILE: '/users/profile',
    CREDITS: '/users/credits',
  },
  CHAT: {
    SEND: '/chat',
    CONVERSATIONS: '/conversations',
    CONVERSATION: (id: string) => `/conversations/${id}`,
    REPORT_DOWNLOAD: (convId: string, artifactId: string) =>
      `/conversations/${convId}/reports/${encodeURIComponent(artifactId)}/download`,
    FEEDBACK: (messageId: string) => `/chat/${messageId}/feedback`,
  },
  PAYMENTS: {
    CREATE_CHECKOUT: '/payments/create-checkout',
    REPORT_CHECKOUT_PREVIEW: '/payments/report-checkout-preview',
    CREATE_REPORT_CHECKOUT: '/payments/create-report-checkout',
    STATUS: (sessionId: string) => `/payments/status/${sessionId}`,
    HISTORY: '/payments/history',
    INVOICES: '/payments/invoices',
    AUTO_REPLENISH: '/payments/auto-replenish',
  },
  SUBSCRIPTIONS: {
    CURRENT: '/subscriptions/current',
    CANCEL: '/subscriptions/cancel',
    REACTIVATE: '/subscriptions/reactivate',
  },
  CATALOG: {
    PLANS: '/plans',
    CREDIT_PACKS: '/credit-packs',
    REPORT_COSTS: '/report-costs',
  },
} as const

// HTTP status codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
} as const

// Feature flags
export const FEATURES = {
  MOCK_MODE: import.meta.env.VITE_ENABLE_MOCK_MODE === 'true',
  DEBUG_MODE: import.meta.env.VITE_DEBUG_MODE === 'true',
  // Auto-replenish UI is hidden until off-session VAT is wired
  // (see docs/post_launch_invoicing_compliance.md, Package B).
  // Set VITE_ENABLE_AUTO_REPLENISH=true to surface the toggle.
  AUTO_REPLENISH: import.meta.env.VITE_ENABLE_AUTO_REPLENISH === 'true',
} as const
