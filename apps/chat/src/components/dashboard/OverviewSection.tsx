import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { HiChat, HiShoppingCart } from 'react-icons/hi'
import { t, interpolate } from '@/lib/i18n'
import { useAuth, usePayment } from '@/hooks'
import { getCurrentSubscription } from '@/services'
import type { Subscription } from '@/types'

export function OverviewSection() {
  const { user, credits, isLoading } = useAuth()
  const { openBuyCredits } = usePayment()
  const [subscription, setSubscription] = useState<Subscription | null>(null)

  useEffect(() => {
    let cancelled = false

    getCurrentSubscription()
      .then((response) => {
        if (!cancelled && response.success) {
          setSubscription(response.data)
        }
      })
      .catch(() => {})

    return () => { cancelled = true }
  }, [])

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('nl-NL', { year: 'numeric', month: 'long', day: 'numeric' })
    : ''

  return (
    <div className="space-y-6">
      {/* Credits & Plan row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Credits card */}
        <div className="p-5 border border-border rounded-xl">
          <h3 className="text-xs font-medium text-foreground-muted mb-3">
            {t.dashboard.overview.creditsBalance}
          </h3>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              <div className="text-4xl font-heading font-medium text-foreground mb-2">
                {credits?.total ?? 0}
              </div>
              <div className="text-xs text-foreground-muted space-y-0.5 mb-4">
                <div>{interpolate(t.dashboard.overview.subscriptionCredits, { amount: String(credits?.subscription ?? 0) })}</div>
                <div>{interpolate(t.dashboard.overview.purchasedCredits, { amount: String(credits?.purchased ?? 0) })}</div>
              </div>
            </>
          )}
        </div>

        {/* Current plan card */}
        <div className="p-5 border border-border rounded-xl">
          <h3 className="text-xs font-medium text-foreground-muted mb-3">
            {t.dashboard.overview.currentPlan}
          </h3>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-semibold text-foreground">
              {subscription?.plan_name ?? t.payment.payAsYouGo}
            </span>
            {subscription ? (
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent-blue/10 text-accent-blue font-medium">
                {t.dashboard.billing.active}
              </span>
            ) : (
              <span className="text-xs px-2 py-0.5 rounded-full bg-background-alt text-foreground-muted font-medium">
                {t.payment.payAsYouGo}
              </span>
            )}
          </div>
          {subscription && (
            <p className="text-sm text-foreground-secondary mb-4">
              {interpolate(t.dashboard.billing.creditsPerMonth, { amount: String(subscription.credits_per_month) })}
            </p>
          )}
          <Link
            to="/dashboard?section=billing"
            className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border border-border text-foreground hover:bg-background-alt transition-colors"
          >
            {subscription ? t.dashboard.overview.manage : t.dashboard.overview.upgrade}
          </Link>
        </div>
      </div>

      {/* Quick actions */}
      <div className="p-5 border border-border rounded-xl">
        <h3 className="text-xs font-medium text-foreground-muted mb-3">
          {t.dashboard.overview.quickActions}
        </h3>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/chat"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all"
          >
            <HiChat className="w-4 h-4" />
            {t.dashboard.overview.startChat}
          </Link>
          <button
            onClick={() => openBuyCredits({ returnTo: '/dashboard' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border border-border text-foreground hover:bg-background-alt transition-colors"
          >
            <HiShoppingCart className="w-4 h-4" />
            {t.payment.buyCredits}
          </button>
        </div>
      </div>

      {/* Account summary */}
      <div className="p-5 border border-border rounded-xl">
        <h3 className="text-xs font-medium text-foreground-muted mb-3">
          {t.dashboard.overview.accountSummary}
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground-muted">{t.dashboard.profile.name}</span>
            <span className="text-foreground font-medium">{user?.full_name || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground-muted">{t.dashboard.profile.email}</span>
            <span className="text-foreground font-medium">{user?.email || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground-muted">{t.dashboard.overview.memberSince}</span>
            <span className="text-foreground font-medium">{memberSince || '-'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
