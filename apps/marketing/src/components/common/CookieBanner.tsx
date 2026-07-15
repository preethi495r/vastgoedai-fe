'use client'

import Link from 'next/link'
import { useCookieConsent } from '@/contexts/CookieConsentContext'
import { t } from '@/lib/i18n'

export function CookieBanner() {
  const { consent, isLoaded, acceptAll, declineAll } = useCookieConsent()

  if (!isLoaded || consent !== null) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background p-4 shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-foreground-secondary">
          {t.cookieBanner.description}{' '}
          <Link href="/cookiebeleid" className="underline transition-colors hover:text-foreground">
            {t.cookieBanner.cookiePolicy}
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={declineAll}
            className="rounded-md border border-border px-4 py-2 text-sm text-foreground-secondary transition-colors hover:bg-background-dark hover:text-foreground"
          >
            {t.cookieBanner.declineAll}
          </button>
          <button
            onClick={acceptAll}
            className="rounded-md bg-accent-blue px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            {t.cookieBanner.acceptAll}
          </button>
        </div>
      </div>
    </div>
  )
}
