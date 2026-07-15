import { useEffect, useRef, useCallback } from 'react'
import { HiX } from 'react-icons/hi'
import { t, interpolate } from '@/lib/i18n'
import type { ReportCheckoutPreview } from '@/types'

// Map activity IDs to display names
const activityNames: Record<string, string> = {
  uitbouw: 'Uitbouw',
  bijgebouw: 'Bijgebouw',
  dakkapel: 'Dakkapel',
  zwembad: 'Zwembad',
  kelder: 'Kelder',
  energiesubsidie: 'Energiesubsidie',
  verzorginghuis: 'Verzorginghuis',
  serre: 'Serre',
  'woning-splitsen': 'Woning Splitsen',
}

interface ReportCheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  preview: ReportCheckoutPreview | null
  onPay: () => void
  isLoading: boolean
}

export function ReportCheckoutModal({ isOpen, onClose, preview, onPay, isLoading }: ReportCheckoutModalProps) {
  const backdropRef = useRef<HTMLDivElement>(null)

  // Close on escape
  useEffect(() => {
    if (!isOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Prevent body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [isOpen])

  // Dev-only: catch backend regressions where the BTW breakdown doesn't
  // reconcile with the gross total. Stripe's own extraction always sums
  // exactly (verified in Phase 2 sandbox: 23.97 + 5.03 == 29.00). A drift
  // here means the backend changed the math and the frontend display will
  // disagree with what Stripe actually charges.
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const b = preview?.btw_breakdown
    if (!b) return
    const drift = Math.abs(b.subtotal_eur + b.btw_eur - b.total_eur)
    if (drift > 0.01) {
      console.warn(
        `[ReportCheckoutModal] BTW breakdown does not reconcile: ` +
        `${b.subtotal_eur} + ${b.btw_eur} = ${b.subtotal_eur + b.btw_eur} ≠ ${b.total_eur}`
      )
    }
  }, [preview])

  const handleBackdropClick = useCallback((event: React.MouseEvent) => {
    if (event.target === backdropRef.current) onClose()
  }, [onClose])

  if (!isOpen || !preview) return null

  const discountAmount = preview.subtotal_eur - preview.total_eur

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div className="relative w-full max-w-md bg-background-white rounded-2xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className="font-heading text-xl font-medium text-foreground">
            {t.payment.reportCheckout.title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-background-alt transition-colors text-foreground-muted"
            aria-label={t.payment.close}
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Breakdown */}
        <div className="px-6">
          <div className="border border-border rounded-xl divide-y divide-border">
            {preview.breakdown.map((item) => (
              <div key={item.activity} className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-foreground">
                  {activityNames[item.activity] || item.activity}
                </span>
                <span className="text-sm font-medium text-foreground">
                  €{item.price_eur.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="px-6 mt-4 space-y-2">
          <div className="flex justify-between text-sm text-foreground-secondary">
            <span>{t.payment.reportCheckout.subtotal}</span>
            <span>€{preview.subtotal_eur.toFixed(2)}</span>
          </div>

          {preview.discount_percent > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>
                {interpolate(t.payment.reportCheckout.discount, {
                  percent: String(preview.discount_percent),
                  count: String(preview.breakdown.length),
                })}
              </span>
              <span>-€{discountAmount.toFixed(2)}</span>
            </div>
          )}

          {/* BTW breakdown — informational; the customer pays preview.total_eur
              regardless. Stripe Tax recomputes the rate at checkout based on
              the customer's billing country (e.g. 19% for DE, 0% for EU B2B
              reverse-charge), so values here are NL-rate display amounts. */}
          {preview.btw_breakdown && (
            <>
              <div className="flex justify-between text-xs text-foreground-muted">
                <span>{t.payment.reportCheckout.netSubtotal}</span>
                <span>€{preview.btw_breakdown.subtotal_eur.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-foreground-muted">
                <span>
                  {interpolate(t.payment.reportCheckout.btw, {
                    percent: String(Math.round(preview.btw_breakdown.btw_rate * 100)),
                  })}
                </span>
                <span>€{preview.btw_breakdown.btw_eur.toFixed(2)}</span>
              </div>
            </>
          )}

          <div className="border-t border-border pt-2 flex justify-between text-base font-semibold text-foreground">
            <span>{t.payment.reportCheckout.total}</span>
            <span>€{preview.total_eur.toFixed(2)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 pt-5 space-y-3">
          <button
            onClick={onPay}
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-full text-sm font-medium transition-all ${
              isLoading
                ? 'bg-accent-blue text-white opacity-75 cursor-wait'
                : 'bg-primary text-primary-foreground hover:scale-105'
            }`}
          >
            {isLoading
              ? t.payment.redirecting
              : interpolate(t.payment.reportCheckout.pay, { amount: preview.total_eur.toFixed(2) })
            }
          </button>

          <p className="text-xs text-foreground-muted text-center">
            {t.payment.reportCheckout.stripeRedirect}
            {' '}
            {t.payment.reportCheckout.autoGenerate}
          </p>

          <button
            onClick={onClose}
            disabled={isLoading}
            className="w-full py-2 text-sm text-foreground-muted hover:text-foreground transition-colors"
          >
            {t.payment.reportCheckout.cancel}
          </button>
        </div>
      </div>
    </div>
  )
}
