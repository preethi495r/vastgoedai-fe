const STORAGE_KEY = 'cookie_consent'

export type ConsentValue = 'accepted' | 'declined'

export function getConsent(): ConsentValue | null {
  if (typeof window === 'undefined') return null
  const value = localStorage.getItem(STORAGE_KEY)
  if (value === 'accepted' || value === 'declined') return value
  return null
}

export function setConsent(value: ConsentValue): void {
  localStorage.setItem(STORAGE_KEY, value)
}

export function clearConsent(): void {
  localStorage.removeItem(STORAGE_KEY)
}
