// Payment-related TypeScript types

// Subscription plan from GET /api/plans
export interface Plan {
  id: string
  slug: string
  name: string
  price_monthly: string
  price_monthly_cents: number
  price_yearly: string
  price_yearly_cents: number
  // BTW breakdown (Phase 4 — optional during the brief deploy gap; required
  // once backend Phase 4 is live everywhere). Stripe Tax recomputes the
  // actual rate at checkout based on the customer's billing country.
  price_monthly_excl_btw_cents?: number
  price_monthly_incl_btw_cents?: number
  btw_monthly_cents?: number
  price_yearly_excl_btw_cents?: number
  price_yearly_incl_btw_cents?: number
  btw_yearly_cents?: number
  btw_rate?: number
  credits_per_month: number
  yearly_discount_percent: number
  features: Record<string, unknown>
}

// Credit pack from GET /api/credit-packs
export interface CreditPack {
  id: string
  slug: string
  name: string
  credits: number
  bonus_credits: number
  total_credits: number
  has_bonus: boolean
  price: string
  price_cents: number
  price_per_credit: string
  // BTW breakdown (Phase 4 — optional during deploy gap, see Plan above).
  price_excl_btw_cents?: number
  price_incl_btw_cents?: number
  btw_cents?: number
  btw_rate?: number
}

// Checkout response from POST /api/payments/create-checkout
export interface CheckoutResponse {
  checkout_url: string
  session_id: string
}

// Checkout status from GET /api/payments/status/<session_id>
export interface CheckoutStatus {
  status: 'pending' | 'completed' | 'failed'
  payment_id?: string
  credits_balance?: number
  report_checkout?: {
    activities: string[]
    postcode: string
    huisnummer: string
    message: string | null
    conversation_id: string | null
  }
}

// Report checkout breakdown item
export interface ReportCheckoutBreakdownItem {
  activity: string
  product_slug: string
  credits: number
  price_eur: number
}

// BTW breakdown for the report (inclusive) flow — values in EUR (not cents).
export interface ReportCheckoutBtwBreakdown {
  subtotal_eur: number
  btw_eur: number
  total_eur: number
  btw_rate: number
}

// Report checkout preview from POST /api/payments/report-checkout-preview
export interface ReportCheckoutPreview {
  breakdown: ReportCheckoutBreakdownItem[]
  subtotal_credits: number
  subtotal_eur: number
  discount_percent: number
  credits_granted: number
  total_eur: number
  // BTW breakdown (Phase 4 — optional during deploy gap).
  btw_breakdown?: ReportCheckoutBtwBreakdown
}

// Report checkout response from POST /api/payments/create-report-checkout
export interface ReportCheckoutResponse extends ReportCheckoutPreview {
  checkout_url: string
  session_id: string
}

// Payment from GET /api/payments/history
export interface Payment {
  id: string
  type: 'subscription' | 'credit_pack'
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  amount: string
  amount_cents: number
  currency: string
  credits_purchased: number
  created_at: string
  completed_at: string | null
}

// Invoice from GET /api/payments/invoices
export interface Invoice {
  id: string
  invoice_number: string
  subtotal: string
  tax: string
  total: string
  tax_rate: string
  status: 'draft' | 'issued' | 'voided'
  description: string
  issued_at: string | null
  pdf_url: string | null
}

// Subscription from GET /api/subscriptions/current
export interface Subscription {
  plan_name: string
  plan_slug: string
  status: 'active' | 'past_due' | 'cancelled' | 'expired'
  billing_cycle: 'monthly' | 'yearly'
  current_period_end: string
  cancel_at_period_end: boolean
  credits_per_month: number
}

// Auto-replenish settings
export interface AutoReplenishSettings {
  enabled: boolean
  threshold: number | null
  pack_slug: string | null
  pack_name: string | null
  failure_count: number
}

// Report cost entry from GET /api/report-costs
export interface ReportCostEntry {
  product_slug: string
  credit_cost: number
}

// Map of category ID to cost entry
export type ReportCostsMap = Record<string, ReportCostEntry>
