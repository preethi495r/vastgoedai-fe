'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { getConsent, setConsent, clearConsent, type ConsentValue } from '@/lib/cookieConsent'

interface CookieConsentContextValue {
  consent: ConsentValue | null
  isLoaded: boolean
  acceptAll: () => void
  declineAll: () => void
  resetConsent: () => void
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null)

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsentState] = useState<ConsentValue | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setConsentState(getConsent())
    setIsLoaded(true)
  }, [])

  function acceptAll() {
    setConsent('accepted')
    setConsentState('accepted')
  }

  function declineAll() {
    setConsent('declined')
    setConsentState('declined')
  }

  function resetConsent() {
    clearConsent()
    setConsentState(null)
  }

  return (
    <CookieConsentContext.Provider value={{ consent, isLoaded, acceptAll, declineAll, resetConsent }}>
      {children}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext)
  if (!ctx) throw new Error('useCookieConsent must be used within CookieConsentProvider')
  return ctx
}
