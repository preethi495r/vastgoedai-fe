import { useState, useEffect } from 'react'
import { HiShoppingCart } from 'react-icons/hi'
import { t, interpolate } from '@/lib/i18n'
import { useAuth, usePayment } from '@/hooks'
import {
  getCurrentSubscription,
  cancelSubscription,
  reactivateSubscription,
  getAutoReplenish,
  setAutoReplenish,
  getCreditPacks,
} from '@/services'
import { PlanSelector } from '@/components/payment'
import { FEATURES } from '@/config/api'
import type { Subscription, AutoReplenishSettings, CreditPack } from '@/types'

export function BillingSection() {
  const { credits } = useAuth()
  const { openBuyCredits } = usePayment()

  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [autoReplenishSettings, setAutoReplenishSettings] = useState<AutoReplenishSettings | null>(null)
  const [creditPacks, setCreditPacks] = useState<CreditPack[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [cancellingOrReactivating, setCancellingOrReactivating] = useState(false)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)
  const [savingAutoReplenish, setSavingAutoReplenish] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    let cancelled = false

    // Skip the auto-replenish fetch entirely when the feature is hidden —
    // avoids a wasted API call on every dashboard mount. The block that
    // would consume `autoReplenishSettings` is also gated below.
    const autoReplenishFetch = FEATURES.AUTO_REPLENISH
      ? getAutoReplenish().catch(() => ({ success: false, data: null }))
      : Promise.resolve({ success: false, data: null })

    Promise.all([
      getCurrentSubscription().catch(() => ({ success: false, data: null })),
      autoReplenishFetch,
      getCreditPacks().catch(() => ({ success: false, data: [] })),
    ]).then(([subRes, arRes, packsRes]) => {
      if (cancelled) return
      if (subRes.success) setSubscription(subRes.data)
      if (arRes.success && arRes.data) setAutoReplenishSettings(arRes.data)
      if (packsRes.success && packsRes.data) setCreditPacks(packsRes.data)
      setIsLoading(false)
    })

    return () => { cancelled = true }
  }, [])

  const handleCancel = async () => {
    setCancellingOrReactivating(true)
    try {
      const response = await cancelSubscription()
      if (response.success) {
        setSubscription((prev) => prev ? { ...prev, status: 'cancelled', cancel_at_period_end: true } : null)
      }
    } catch { /* ignore */ }
    setCancellingOrReactivating(false)
    setShowCancelConfirm(false)
  }

  const handleReactivate = async () => {
    setCancellingOrReactivating(true)
    try {
      const response = await reactivateSubscription()
      if (response.success && response.data) {
        setSubscription(response.data)
      }
    } catch { /* ignore */ }
    setCancellingOrReactivating(false)
  }

  const handleAutoReplenishToggle = async () => {
    if (!autoReplenishSettings) return
    setSavingAutoReplenish(true)
    try {
      const response = await setAutoReplenish({
        enabled: !autoReplenishSettings.enabled,
        threshold: autoReplenishSettings.threshold ?? undefined,
        pack_slug: autoReplenishSettings.pack_slug ?? undefined,
      })
      if (response.success && response.data) {
        setAutoReplenishSettings(response.data)
      }
    } catch { /* ignore */ }
    setSavingAutoReplenish(false)
  }

  const handleAutoReplenishSave = async (threshold: number, packSlug: string) => {
    setSavingAutoReplenish(true)
    setSaveSuccess(false)
    try {
      const response = await setAutoReplenish({
        enabled: true,
        threshold,
        pack_slug: packSlug,
      })
      if (response.success && response.data) {
        setAutoReplenishSettings(response.data)
        setSaveSuccess(true)
        setTimeout(() => setSaveSuccess(false), 3000)
      }
    } catch { /* ignore */ }
    setSavingAutoReplenish(false)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const statusLabel = subscription?.status === 'active' ? t.dashboard.billing.active
    : subscription?.status === 'cancelled' ? t.dashboard.billing.cancelled
    : subscription?.status === 'past_due' ? t.dashboard.billing.pastDue
    : subscription?.status === 'expired' ? t.dashboard.billing.expired
    : ''

  const statusColor = subscription?.status === 'active' ? 'bg-green-50 text-green-700'
    : subscription?.status === 'cancelled' ? 'bg-amber-50 text-amber-700'
    : subscription?.status === 'past_due' ? 'bg-red-50 text-red-700'
    : 'bg-background-alt text-foreground-muted'

  return (
    <div className="space-y-6">
      {/* Credits Balance */}
      <div className="p-5 border border-border rounded-xl">
        <h3 className="text-xs font-medium text-foreground-muted mb-3">
          {t.dashboard.billing.creditsBalance}
        </h3>
        <div className="text-3xl font-heading font-medium text-foreground mb-2">
          {credits?.total ?? 0}
        </div>
        <div className="text-xs text-foreground-muted space-y-0.5">
          <div>{interpolate(t.dashboard.overview.subscriptionCredits, { amount: String(credits?.subscription ?? 0) })}</div>
          <div>{interpolate(t.dashboard.overview.purchasedCredits, { amount: String(credits?.purchased ?? 0) })}</div>
          <div className="text-foreground-muted">{t.dashboard.billing.purchasedNeverExpire}</div>
        </div>
      </div>

      {/* Current Plan */}
      <div className="p-5 border border-border rounded-xl">
        <h3 className="text-xs font-medium text-foreground-muted mb-3">
          {t.dashboard.billing.currentPlan}
        </h3>

        {subscription ? (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg font-semibold text-foreground">{subscription.plan_name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor}`}>
                {statusLabel}
              </span>
            </div>
            <p className="text-sm text-foreground-secondary mb-1">
              {interpolate(t.dashboard.billing.creditsPerMonth, { amount: String(subscription.credits_per_month) })}
            </p>
            <p className="text-xs text-foreground-muted mb-4">
              {t.dashboard.billing.renewal}: {new Date(subscription.current_period_end).toLocaleDateString('nl-NL')}
            </p>

            {subscription.status === 'active' && !subscription.cancel_at_period_end && (
              <>
                {showCancelConfirm ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-foreground-secondary">{t.dashboard.billing.cancelConfirm}</span>
                    <button
                      onClick={handleCancel}
                      disabled={cancellingOrReactivating}
                      className="px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-full hover:bg-red-50 transition-colors"
                    >
                      {t.common.yes}
                    </button>
                    <button
                      onClick={() => setShowCancelConfirm(false)}
                      className="px-3 py-1.5 text-xs font-medium text-foreground-muted border border-border rounded-full hover:bg-background-alt transition-colors"
                    >
                      {t.common.no}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowCancelConfirm(true)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    {t.dashboard.billing.cancelSubscription}
                  </button>
                )}
              </>
            )}

            {(subscription.status === 'cancelled' || subscription.cancel_at_period_end) && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-foreground-muted">
                  {interpolate(t.dashboard.billing.cancelledUntil, {
                    date: new Date(subscription.current_period_end).toLocaleDateString('nl-NL'),
                  })}
                </span>
                <button
                  onClick={handleReactivate}
                  disabled={cancellingOrReactivating}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all"
                >
                  {t.dashboard.billing.reactivate}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg font-semibold text-foreground">{t.dashboard.billing.payAsYouGo}</span>
            </div>
            <p className="text-sm text-foreground-muted mb-4">
              {t.dashboard.billing.payAsYouGoDescription}
            </p>
            <button
              onClick={() => openBuyCredits({ returnTo: '/dashboard?section=billing' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-[#ff9b20] text-white hover:scale-105 transition-all"
            >
              <HiShoppingCart className="w-4 h-4" />
              {t.payment.buyCredits}
            </button>
          </div>
        )}
      </div>

      {/* Subscription Plans */}
      {!subscription && (
        <div className="p-5 border border-border rounded-xl">
          <PlanSelector currentPlanSlug={undefined} />
        </div>
      )}

      {/* Auto-Replenish — hidden until off-session VAT is wired
          (see docs/post_launch_invoicing_compliance.md, Package B).
          Set VITE_ENABLE_AUTO_REPLENISH=true to surface the toggle. */}
      {FEATURES.AUTO_REPLENISH && (
        <div className="p-5 border border-border rounded-xl">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-foreground">{t.dashboard.billing.autoReplenish}</h3>
              <p className="text-xs text-foreground-muted">{t.dashboard.billing.autoReplenishDescription}</p>
            </div>
            <button
              onClick={handleAutoReplenishToggle}
              disabled={savingAutoReplenish || !autoReplenishSettings}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                autoReplenishSettings?.enabled ? 'bg-accent-blue' : 'bg-background-alt border border-border'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  autoReplenishSettings?.enabled ? 'translate-x-5' : ''
                }`}
              />
            </button>
          </div>

          {autoReplenishSettings?.enabled && (
            <AutoReplenishForm
              settings={autoReplenishSettings}
              creditPacks={creditPacks}
              onSave={handleAutoReplenishSave}
              isSaving={savingAutoReplenish}
            />
          )}

          {saveSuccess && (
            <p className="text-sm text-green-600 mt-2">{t.dashboard.billing.settingsSaved}</p>
          )}

          {!autoReplenishSettings && (
            <p className="text-xs text-foreground-muted">{t.dashboard.billing.firstPurchaseRequired}</p>
          )}
        </div>
      )}
    </div>
  )
}

interface AutoReplenishFormProps {
  settings: AutoReplenishSettings
  creditPacks: CreditPack[]
  onSave: (threshold: number, packSlug: string) => void
  isSaving: boolean
}

function AutoReplenishForm({ settings, creditPacks, onSave, isSaving }: AutoReplenishFormProps) {
  const [threshold, setThreshold] = useState(settings.threshold ?? 10)
  const [packSlug, setPackSlug] = useState(settings.pack_slug ?? creditPacks[0]?.slug ?? '')

  return (
    <div className="space-y-3 pt-3 border-t border-border">
      <div>
        <label className="block text-xs font-medium text-foreground-muted mb-1">
          {t.dashboard.billing.threshold}
        </label>
        <input
          type="number"
          min={1}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="w-24 px-3 py-2 text-sm border border-border rounded-lg bg-background-white text-foreground focus:border-accent-blue transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-foreground-muted mb-1">
          {t.dashboard.billing.creditPack}
        </label>
        <select
          value={packSlug}
          onChange={(e) => setPackSlug(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background-white text-foreground focus:border-accent-blue transition-colors"
        >
          {creditPacks.map((pack) => (
            <option key={pack.slug} value={pack.slug}>
              {pack.name} — {pack.price}
            </option>
          ))}
        </select>
      </div>
      <button
        onClick={() => onSave(threshold, packSlug)}
        disabled={isSaving}
        className="px-4 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all"
      >
        {isSaving ? t.dashboard.profile.saving : t.common.save}
      </button>
    </div>
  )
}
