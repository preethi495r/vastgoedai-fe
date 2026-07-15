/**
 * Services Index
 *
 * Central export for all API services.
 */

// API client and utilities
export { apiClient, tokenStorage, ApiError, setUnauthorizedHandler } from './apiClient'

// Domain services
export { authService } from './authService'
export { userService } from './userService'
export { chatService } from './chatService'
export { paymentService } from './paymentService'

// Also export individual functions for tree-shaking
export {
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
} from './authService'

export {
  getProfile,
  updateProfile,
  getCredits,
} from './userService'

export {
  sendMessage,
  listConversations,
  getConversation,
  createConversation,
  updateConversation,
  deleteConversation,
  submitFeedback,
} from './chatService'

// Re-export types from chatService
export type {
  ConversationListItem,
  ConversationMessage,
  ConversationDetail,
  ChatMessageResponse,
} from './chatService'

export {
  getPlans,
  getCreditPacks,
  getReportCosts,
  createCheckout,
  reportCheckoutPreview,
  createReportCheckout,
  getCheckoutStatus,
  getPaymentHistory,
  getInvoices,
  getCurrentSubscription,
  cancelSubscription,
  reactivateSubscription,
  getAutoReplenish,
  setAutoReplenish,
} from './paymentService'

// Sanity CMS services
export { sanityClient, urlFor } from './sanityClient'

// PDOK Locatieserver (address autocomplete)
export { pdokService, suggestAddresses, lookupAddress } from './pdokService'
export type { AddressSuggestion, AddressDetails } from './pdokService'
