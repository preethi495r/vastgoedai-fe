import { useState, useEffect, useCallback } from 'react'
import { HiCheck } from 'react-icons/hi'
import { t, interpolate } from '@/lib/i18n'
import { getPlans, createCheckout } from '@/services'
import type { Plan } from '@/types'
import { PriceWithBtwCaption } from './PriceWithBtwCaption'

interface PlanSelectorProps {
  currentPlanSlug?: string | null
  onClose?: () => void
}

export function PlanSelector({ currentPlanSlug, onClose }: PlanSelectorProps) {
  const [plans, setPlans] = useState<Plan[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [subscribingSlug, setSubscribingSlug] = useState<string | null>(null)

  // Fetch plans on mount
  useEffect(() => {
    let cancelled = false

    getPlans()
      .then((response) => {
        if (cancelled) return
        if (response.success && response.data) {
          const paidPlans = response.data.filter(
            (plan) => plan.slug !== 'pay_as_you_go' && plan.price_monthly_cents > 0
          )
          setPlans(paidPlans)
        } else {
          setError(t.payment.errorLoadingPlans)
        }
      })
      .catch(() => {
        if (!cancelled) setError(t.payment.errorLoadingPlans)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  const handleSubscribe = useCallback(async (plan: Plan) => {
    setSubscribingSlug(plan.slug)
    setError(null)

    try {
      const response = await createCheckout('subscription', plan.slug, 'monthly')

      if (response.success && response.data) {
        sessionStorage.setItem('payment_return_to', '/dashboard?section=billing')
        window.location.href = response.data.checkout_url
      } else {
        setError(t.payment.errorCheckout)
        setSubscribingSlug(null)
      }
    } catch {
      setError(t.payment.errorCheckout)
      setSubscribingSlug(null)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error && plans.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h3 className="font-heading text-lg font-medium text-foreground">
          {t.payment.choosePlan}
        </h3>
        <p className="text-sm text-foreground-muted mt-1">
          {t.payment.choosePlanDescription}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => {
          const isCurrent = plan.slug === currentPlanSlug

          return (
            <div
              key={plan.id}
              className={`flex flex-col p-5 border rounded-xl transition-colors ${
                isCurrent
                  ? 'border-accent-blue bg-accent-blue/5'
                  : 'border-border hover:border-accent-blue/40'
              }`}
            >
              {/* Plan name */}
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-lg font-semibold text-foreground">{plan.name}</h4>
                {isCurrent && (
                  <span className="text-xs font-medium text-accent-blue bg-accent-blue/10 rounded-full px-2 py-0.5">
                    {t.payment.currentPlan}
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="mb-1">
                <span className="text-2xl font-bold text-foreground">{plan.price_monthly}</span>
                <span className="text-sm text-foreground-muted ml-1">/ {t.payment.perMonth}</span>
              </div>
              <PriceWithBtwCaption
                exclCents={plan.price_monthly_excl_btw_cents}
                inclCents={plan.price_monthly_incl_btw_cents}
              />

              {/* Credits per month */}
              <p className="text-sm text-foreground-secondary mb-1">
                {interpolate(t.payment.creditsPerMonth, { amount: String(plan.credits_per_month) })}
              </p>

              {/* Yearly discount */}
              {plan.yearly_discount_percent > 0 && (
                <p className="text-xs text-green-700 mb-4">
                  {interpolate(t.payment.yearlyDiscount, { percent: String(plan.yearly_discount_percent) })}
                </p>
              )}

              {/* Features */}
              {plan.features && typeof plan.features === 'object' && 'description' in plan.features && (
                <p className="text-xs text-foreground-muted mb-4 flex-1">
                  {String(plan.features.description)}
                </p>
              )}

              {/* Subscribe button */}
              {isCurrent ? (
                <div className="flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium text-accent-blue">
                  <HiCheck className="w-4 h-4" />
                  {t.payment.currentPlan}
                </div>
              ) : (
                <button
                  onClick={() => handleSubscribe(plan)}
                  disabled={subscribingSlug !== null}
                  className={`w-full py-2.5 px-4 rounded-full text-sm font-medium transition-all ${
                    subscribingSlug === plan.slug
                      ? 'bg-accent-blue text-white opacity-75 cursor-wait'
                      : subscribingSlug !== null
                        ? 'bg-background-alt text-foreground-muted cursor-not-allowed'
                        : 'bg-primary text-primary-foreground hover:scale-105'
                  }`}
                >
                  {subscribingSlug === plan.slug ? t.payment.subscribing : t.payment.subscribe}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Close button if used in modal context */}
      {onClose && (
        <div className="mt-4 text-center">
          <button
            onClick={onClose}
            className="text-sm text-foreground-muted hover:text-foreground transition-colors"
          >
            {t.payment.close}
          </button>
        </div>
      )}
    </div>
  )
}
