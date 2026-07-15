'use client'

import { useCookieConsent } from '@/contexts/CookieConsentContext'
import { t } from '@/lib/i18n'

export function CookieSettingsButton() {
  const { resetConsent } = useCookieConsent()

  return (
    <button
      onClick={resetConsent}
      className="text-sm text-foreground-secondary transition-colors hover:text-foreground"
    >
      {t.cookieBanner.settings}
    </button>
  )
}
