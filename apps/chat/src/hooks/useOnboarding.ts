import { useState } from 'react'
import { useAuth } from './useAuth'

const STORAGE_KEY = 'vastgoedai_onboarding_dismissed'
const NEW_USER_DAYS = 7

function isDismissed(userId: string, calloutId: string): boolean {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${userId}`)
    const dismissed: string[] = raw ? JSON.parse(raw) : []
    return dismissed.includes(calloutId)
  } catch {
    return false
  }
}

function persistDismiss(userId: string, calloutId: string): void {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${userId}`)
    const dismissed: string[] = raw ? JSON.parse(raw) : []
    if (!dismissed.includes(calloutId)) {
      localStorage.setItem(`${STORAGE_KEY}_${userId}`, JSON.stringify([...dismissed, calloutId]))
    }
  } catch {
    // Ignore storage errors (private mode, quota exceeded, etc.)
  }
}

function isNewUser(createdAt: string | undefined): boolean {
  if (!createdAt) return false
  const created = new Date(createdAt).getTime()
  const cutoff = Date.now() - NEW_USER_DAYS * 24 * 60 * 60 * 1000
  return created >= cutoff
}

export function useOnboarding(calloutId: string) {
  const { user } = useAuth()

  const [hidden, setHidden] = useState<boolean>(() => {
    if (!user) return true
    if (!isNewUser(user.created_at)) return true
    return isDismissed(user.id, calloutId)
  })

  const dismiss = () => {
    if (user) persistDismiss(user.id, calloutId)
    setHidden(true)
  }

  return { visible: !hidden, dismiss }
}

interface UseCalloutOptions {
  /**
   * Eligibility gate. When `false`, the callout stays hidden regardless of its
   * dismissal state — use it to express the audience (e.g. first-time users).
   * Defaults to `true`, i.e. shown to every logged-in user until dismissed.
   */
  when?: boolean
}

/**
 * Generic one-time callout primitive: visible to every logged-in user for whom
 * `when` is true, until dismissed once — then hidden forever (persisted per user
 * in localStorage). Compose audience predicates via `when`; the dismissal concern
 * lives here so it stays consistent across features.
 */
export function useCallout(calloutId: string, { when = true }: UseCalloutOptions = {}) {
  const { user } = useAuth()

  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (!user) return true
    return isDismissed(user.id, calloutId)
  })

  const dismiss = () => {
    if (user) persistDismiss(user.id, calloutId)
    setDismissed(true)
  }

  return { visible: when && !dismissed, dismiss }
}
