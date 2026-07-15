import { HiExclamation, HiX } from 'react-icons/hi'
import { t, interpolate } from '@/lib/i18n'

interface InsufficientCreditsBannerProps {
  creditsNeeded?: number
  creditsAvailable?: number
  onBuyCredits: () => void
  onDismiss: () => void
}

export function InsufficientCreditsBanner({ creditsNeeded, creditsAvailable, onBuyCredits, onDismiss }: InsufficientCreditsBannerProps) {
  const message = creditsNeeded && creditsAvailable !== undefined
    ? interpolate(t.payment.insufficientCredits, { needed: String(creditsNeeded), available: String(creditsAvailable) })
    : 'Je hebt niet genoeg credits.'

  return (
    <div className="mx-4 mb-2 flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg animate-in">
      <HiExclamation className="w-4 h-4 text-amber-600 flex-shrink-0" />
      <span className="text-sm text-amber-800 flex-1">
        {message}
      </span>
      <button
        onClick={onBuyCredits}
        className="text-xs font-medium text-white bg-primary px-3 py-1 rounded-full hover:scale-105 transition-all flex-shrink-0"
      >
        {t.payment.buyCredits}
      </button>
      <button
        onClick={onDismiss}
        className="p-0.5 text-amber-600 hover:text-amber-800 transition-colors flex-shrink-0"
        aria-label={t.payment.close}
      >
        <HiX className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
