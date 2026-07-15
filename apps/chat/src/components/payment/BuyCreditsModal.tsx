import { useState, useEffect, useRef, useCallback } from 'react'
import { HiX } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { getCreditPacks, createCheckout } from '@/services'
import { useAuth } from '@/hooks'
import { PlanSelector } from './PlanSelector'
import { PriceWithBtwCaption } from './PriceWithBtwCaption'
import type { CreditPack } from '@/types'

interface BuyCreditsModalProps {
  isOpen: boolean
  onClose: () => void
  returnTo?: string
}

export function BuyCreditsModal({ isOpen, onClose, returnTo }: BuyCreditsModalProps) {
  const { user } = useAuth()
  const canBuyPacks = user?.can_buy_credit_packs !== false
  const [packs, setPacks] = useState<CreditPack[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [buyingSlug, setBuyingSlug] = useState<string | null>(null)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [activeTab, setActiveTab] = useState<'packs' | 'plans'>(canBuyPacks ? 'packs' : 'plans')
  const backdropRef = useRef<HTMLDivElement>(null)

  // Fetch credit packs on open
  useEffect(() => {
    if (!isOpen) return

    // Reset stale state from previous open
    setError(null)
    setIsLoading(true)
    setPacks([])
    setActiveTab(canBuyPacks ? 'packs' : 'plans')

    let cancelled = false

    getCreditPacks()
      .then((response) => {
        if (cancelled) return
        if (response.success && response.data) {
          setPacks(response.data)
        } else {
          setError(t.payment.errorLoadingPacks)
        }
      })
      .catch(() => {
        if (!cancelled) setError(t.payment.errorLoadingPacks)
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => { cancelled = true }
  }, [isOpen, canBuyPacks])

  // Close on escape
  useEffect(() => {
    if (!isOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [isOpen])

  const handleBackdropClick = useCallback((event: React.MouseEvent) => {
    if (event.target === backdropRef.current) {
      onClose()
    }
  }, [onClose])

  const handleBuy = useCallback(async (pack: CreditPack) => {
    setBuyingSlug(pack.slug)
    setError(null)
    setIsRedirecting(true)

    try {
      const response = await createCheckout('credit_pack', pack.slug)

      if (response.success && response.data) {
        if (returnTo) {
          sessionStorage.setItem('payment_return_to', returnTo)
        }
        setIsRedirecting(true)
        window.location.href = response.data.checkout_url
        return
      } else {
        setError(t.payment.errorCheckout)
        setBuyingSlug(null)
        setIsRedirecting(false)
      }
    } catch {
      setError(t.payment.errorCheckout)
      setBuyingSlug(null)
      setIsRedirecting(false)
    }
  }, [returnTo])

  if (!isOpen && !isRedirecting) return null

  if (isRedirecting) {
    return (
      <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="w-10 h-10 border-3 border-accent-blue border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-sm text-foreground-secondary">{t.payment.redirecting}</p>
      </div>
    )
  }

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div className="relative w-full max-w-2xl bg-background-white rounded-2xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-0">
          <h2 className="font-heading text-xl font-medium text-foreground">
            {t.payment.buyCredits}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-background-alt transition-colors text-foreground-muted"
            aria-label={t.payment.close}
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border mx-6 mt-4">
          {canBuyPacks && (
            <button
              onClick={() => setActiveTab('packs')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'packs'
                  ? 'border-accent-blue text-accent-blue'
                  : 'border-transparent text-foreground-muted hover:text-foreground'
              }`}
            >
              {t.payment.creditPacks}
            </button>
          )}
          <button
            onClick={() => setActiveTab('plans')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'plans'
                ? 'border-accent-blue text-accent-blue'
                : 'border-transparent text-foreground-muted hover:text-foreground'
            }`}
          >
            {t.payment.subscriptions}
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'packs' && (
            <>
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              {error && !isLoading && (
                <div className="text-center py-8">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {!isLoading && !error && packs.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {packs.map((pack) => (
                    <CreditPackCard
                      key={pack.id}
                      pack={pack}
                      isBuying={buyingSlug === pack.slug}
                      disabled={buyingSlug !== null}
                      onBuy={() => handleBuy(pack)}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'plans' && (
            <PlanSelector />
          )}
        </div>
      </div>
    </div>
  )
}

interface CreditPackCardProps {
  pack: CreditPack
  isBuying: boolean
  disabled: boolean
  onBuy: () => void
}

function CreditPackCard({ pack, isBuying, disabled, onBuy }: CreditPackCardProps) {
  return (
    <div className="flex flex-col items-center p-5 border border-border rounded-xl hover:border-accent-blue/40 transition-colors">
      {/* Credits amount */}
      <div className="text-3xl font-heading font-medium text-foreground mb-1">
        {pack.total_credits}
      </div>
      <div className="text-sm text-foreground-muted mb-3">
        {t.payment.credits}
      </div>

      {/* Bonus badge */}
      {pack.has_bonus && pack.bonus_credits > 0 && (
        <div className="text-xs font-medium text-green-700 bg-green-50 rounded-full px-2 py-0.5 mb-3">
          +{pack.bonus_credits} {t.payment.bonus}
        </div>
      )}

      {/* Price */}
      <div className="text-lg font-semibold text-foreground mb-1">
        {pack.price}
      </div>
      <PriceWithBtwCaption
        exclCents={pack.price_excl_btw_cents}
        inclCents={pack.price_incl_btw_cents}
      />
      <div className="text-xs text-foreground-muted mb-4">
        {pack.price_per_credit} {t.payment.perCredit}
      </div>

      {/* Buy button */}
      <button
        onClick={onBuy}
        disabled={disabled}
        className={`w-full py-2.5 px-4 rounded-full text-sm font-medium transition-all ${
          isBuying
            ? 'bg-accent-blue text-white opacity-75 cursor-wait'
            : disabled
              ? 'bg-background-alt text-foreground-muted cursor-not-allowed'
              : 'bg-primary text-primary-foreground hover:scale-105'
        }`}
      >
        {isBuying ? t.payment.buying : t.payment.buy}
      </button>
    </div>
  )
}
