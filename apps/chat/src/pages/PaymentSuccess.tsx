import { useState, useEffect, useCallback } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { HiCheckCircle, HiXCircle, HiClock } from 'react-icons/hi'
import { Container } from '@/components/common'
import { t, interpolate } from '@/lib/i18n'
import { getCheckoutStatus } from '@/services'
import { useAuth } from '@/hooks'
import type { CheckoutStatus } from '@/types'

const POLL_INTERVAL = 2000
const POLL_TIMEOUT = 30000
const REDIRECT_DELAY = 3

export function PaymentSuccess() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { refreshUser } = useAuth()

  const sessionId = searchParams.get('session_id')
  const [returnTo] = useState(() => sessionStorage.getItem('payment_return_to'))

  const [status, setStatus] = useState<CheckoutStatus | null>(null)
  const [phase, setPhase] = useState<'loading' | 'pending' | 'completed' | 'failed' | 'timeout'>('loading')
  const [countdown, setCountdown] = useState(REDIRECT_DELAY)

  // Clean up sessionStorage
  useEffect(() => {
    sessionStorage.removeItem('payment_return_to')
  }, [])

  // Redirect if no session_id
  useEffect(() => {
    if (!sessionId) {
      navigate('/dashboard', { replace: true })
    }
  }, [sessionId, navigate])

  // Fetch initial status
  useEffect(() => {
    if (!sessionId) return

    let cancelled = false

    getCheckoutStatus(sessionId)
      .then((response) => {
        if (cancelled) return
        if (response.success && response.data) {
          setStatus(response.data)
          setPhase(response.data.status)
        } else {
          setPhase('failed')
        }
      })
      .catch(() => {
        if (!cancelled) setPhase('failed')
      })

    return () => { cancelled = true }
  }, [sessionId])

  // Poll when pending
  useEffect(() => {
    if (phase !== 'pending' || !sessionId) return

    const startTime = Date.now()

    const interval = setInterval(async () => {
      if (Date.now() - startTime > POLL_TIMEOUT) {
        clearInterval(interval)
        setPhase('timeout')
        return
      }

      try {
        const response = await getCheckoutStatus(sessionId)
        if (response.success && response.data && response.data.status !== 'pending') {
          setStatus(response.data)
          setPhase(response.data.status)
          clearInterval(interval)
        }
      } catch {
        // Keep polling on transient errors
      }
    }, POLL_INTERVAL)

    return () => clearInterval(interval)
  }, [phase, sessionId])

  // Refresh user credits on completion, redirect for report checkout
  useEffect(() => {
    if (phase !== 'completed') return

    refreshUser()

    // If this was a report checkout, navigate to chat with auto-submit
    if (status?.report_checkout) {
      const rc = status.report_checkout
      const path = rc.conversation_id ? `/chat/${rc.conversation_id}` : '/chat'
      navigate(path, {
        state: {
          autoSubmit: {
            postcode: rc.postcode,
            huisnummer: rc.huisnummer,
            activities: rc.activities,
            message: rc.message,
          },
        },
        replace: true,
      })
      return
    }
  }, [phase, refreshUser, status, navigate])

  // Countdown and auto-redirect on completion (only for non-report-checkout payments)
  useEffect(() => {
    if (phase !== 'completed' || status?.report_checkout) return

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [phase, status?.report_checkout])

  // Redirect when countdown reaches 0 (non-report-checkout only)
  useEffect(() => {
    if (phase === 'completed' && countdown === 0 && !status?.report_checkout) {
      navigate(returnTo || '/dashboard?section=billing', { replace: true })
    }
  }, [phase, countdown, navigate, returnTo, status])

  const redirectPath = returnTo || '/dashboard?section=billing'

  const handleGoNow = useCallback(() => {
    navigate(redirectPath, { replace: true })
  }, [navigate, redirectPath])

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Container size="small">
        <div className="text-center">
          {/* Loading / Pending */}
          {(phase === 'loading' || phase === 'pending') && (
            <>
              <HiClock className="mx-auto w-16 h-16 text-accent-blue mb-4" />
              <h1 className="font-heading text-2xl font-medium text-foreground mb-2">
                {t.payment.success.processing}
              </h1>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="w-5 h-5 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
              </div>
            </>
          )}

          {/* Completed */}
          {phase === 'completed' && (
            <>
              <HiCheckCircle className="mx-auto w-16 h-16 text-green-500 mb-4" />
              <h1 className="font-heading text-2xl font-medium text-foreground mb-2">
                {t.payment.success.title}
              </h1>
              {status?.credits_balance !== undefined && (
                <p className="text-foreground-secondary mb-4">
                  {interpolate(t.payment.success.creditsAdded, {
                    amount: String(status.credits_balance),
                  })}
                </p>
              )}
              <p className="text-sm text-foreground-muted mb-6">
                {interpolate(t.payment.success.redirecting, {
                  seconds: String(countdown),
                })}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleGoNow}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-105"
                >
                  {t.payment.success.goNow}
                </button>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background-alt"
                >
                  {t.payment.success.goToDashboard}
                </Link>
              </div>
            </>
          )}

          {/* Failed */}
          {phase === 'failed' && (
            <>
              <HiXCircle className="mx-auto w-16 h-16 text-red-500 mb-4" />
              <h1 className="font-heading text-2xl font-medium text-foreground mb-2">
                {t.payment.success.failed}
              </h1>
              <p className="text-foreground-secondary mb-6">
                {t.payment.success.failedDescription}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/dashboard?section=billing"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-105"
                >
                  {t.payment.success.tryAgain}
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background-alt"
                >
                  {t.payment.success.goToDashboard}
                </Link>
              </div>
            </>
          )}

          {/* Timeout */}
          {phase === 'timeout' && (
            <>
              <HiClock className="mx-auto w-16 h-16 text-amber-500 mb-4" />
              <h1 className="font-heading text-2xl font-medium text-foreground mb-2">
                {t.payment.success.takingLong}
              </h1>
              <div className="flex items-center justify-center gap-3 mt-6">
                <Link
                  to="/dashboard?section=billing"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-105"
                >
                  {t.payment.success.goToDashboard}
                </Link>
              </div>
            </>
          )}
        </div>
      </Container>
    </div>
  )
}
