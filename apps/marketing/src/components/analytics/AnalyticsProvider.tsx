'use client'

import { GoogleAnalytics } from '@next/third-parties/google'
import { ClarityProvider } from '@/components/analytics/ClarityProvider'
import { useCookieConsent } from '@/contexts/CookieConsentContext'

interface AnalyticsProviderProps {
  gaId: string | undefined
  clarityId: string | undefined
}

export function AnalyticsProvider({ gaId, clarityId }: AnalyticsProviderProps) {
  const { consent } = useCookieConsent()

  if (consent !== 'accepted') return null

  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}
      {clarityId && <ClarityProvider projectId={clarityId} />}
    </>
  )
}
