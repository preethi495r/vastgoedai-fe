/**
 * Payment Service
 *
 * Handles all payment, subscription, and catalog API calls.
 */

import { apiClient } from './apiClient'
import { ENDPOINTS } from '@/config'
import type {
  Plan,
  CreditPack,
  CheckoutResponse,
  CheckoutStatus,
  Payment,
  Invoice,
  Subscription,
  AutoReplenishSettings,
  ReportCostsMap,
  ReportCheckoutPreview,
  ReportCheckoutResponse,
} from '@/types'

// ========== CATALOG (public, no auth) ==========

export async function getPlans(): Promise<{ success: boolean; data: Plan[] }> {
  return apiClient.get(ENDPOINTS.CATALOG.PLANS)
}

export async function getCreditPacks(): Promise<{ success: boolean; data: CreditPack[] }> {
  return apiClient.get(ENDPOINTS.CATALOG.CREDIT_PACKS)
}

export async function getReportCosts(): Promise<{ success: boolean; data: ReportCostsMap }> {
  return apiClient.get(ENDPOINTS.CATALOG.REPORT_COSTS)
}

// ========== CHECKOUT ==========

export async function createCheckout(
  type: 'subscription' | 'credit_pack',
  slug: string,
  billingCycle?: 'monthly' | 'yearly'
): Promise<{ success: boolean; data: CheckoutResponse }> {
  return apiClient.post(ENDPOINTS.PAYMENTS.CREATE_CHECKOUT, {
    type,
    slug,
    billing_cycle: billingCycle,
  })
}

export async function reportCheckoutPreview(
  activities: string[]
): Promise<{ success: boolean; data: ReportCheckoutPreview }> {
  return apiClient.post(ENDPOINTS.PAYMENTS.REPORT_CHECKOUT_PREVIEW, { activities })
}

export async function createReportCheckout(
  activities: string[],
  postcode: string,
  huisnummer: string,
  message?: string,
  conversationId?: string
): Promise<{ success: boolean; data: ReportCheckoutResponse }> {
  return apiClient.post(ENDPOINTS.PAYMENTS.CREATE_REPORT_CHECKOUT, {
    activities,
    postcode,
    huisnummer,
    message: message || null,
    conversation_id: conversationId || null,
  })
}

export async function getCheckoutStatus(
  sessionId: string
): Promise<{ success: boolean; data: CheckoutStatus }> {
  return apiClient.get(ENDPOINTS.PAYMENTS.STATUS(sessionId))
}

// ========== PAYMENT HISTORY ==========

export async function getPaymentHistory(
  page: number = 1,
  perPage: number = 20
): Promise<{ success: boolean; data: { payments: Payment[]; total: number; page: number; per_page: number } }> {
  return apiClient.get(`${ENDPOINTS.PAYMENTS.HISTORY}?page=${page}&per_page=${perPage}`)
}

export async function getInvoices(
  page: number = 1,
  perPage: number = 20
): Promise<{ success: boolean; data: { invoices: Invoice[]; total: number; page: number; per_page: number } }> {
  return apiClient.get(`${ENDPOINTS.PAYMENTS.INVOICES}?page=${page}&per_page=${perPage}`)
}

// ========== SUBSCRIPTIONS ==========

export async function getCurrentSubscription(): Promise<{ success: boolean; data: Subscription | null }> {
  return apiClient.get(ENDPOINTS.SUBSCRIPTIONS.CURRENT)
}

export async function cancelSubscription(): Promise<{ success: boolean; data: { active_until: string } }> {
  return apiClient.post(ENDPOINTS.SUBSCRIPTIONS.CANCEL, {})
}

export async function reactivateSubscription(): Promise<{ success: boolean; data: Subscription }> {
  return apiClient.post(ENDPOINTS.SUBSCRIPTIONS.REACTIVATE, {})
}

// ========== AUTO-REPLENISH ==========

export async function getAutoReplenish(): Promise<{ success: boolean; data: AutoReplenishSettings }> {
  return apiClient.get(ENDPOINTS.PAYMENTS.AUTO_REPLENISH)
}

export async function setAutoReplenish(settings: {
  enabled: boolean
  threshold?: number
  pack_slug?: string
}): Promise<{ success: boolean; data: AutoReplenishSettings }> {
  return apiClient.post(ENDPOINTS.PAYMENTS.AUTO_REPLENISH, settings)
}

// Export as object for convenient importing
export const paymentService = {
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
}
