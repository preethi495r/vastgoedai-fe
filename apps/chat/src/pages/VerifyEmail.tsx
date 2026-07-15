import { useState, useEffect, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { HiCheckCircle, HiXCircle, HiExclamationCircle } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { verifyEmail, resendVerification } from '@/services'
import { useAuth } from '@/hooks'

type VerifyStatus = 'loading' | 'success' | 'error' | 'no-token' | 'resent' | 'already-verified'

export function VerifyEmail() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { isAuthenticated, refreshUser } = useAuth()
  const calledRef = useRef(false)

  const token = searchParams.get('token')
  const [status, setStatus] = useState<VerifyStatus>(token ? 'loading' : 'no-token')
  const [resending, setResending] = useState(false)

  useEffect(() => {
    if (calledRef.current || !token) return
    calledRef.current = true

    verifyEmail(token)
      .then((res) => {
        if (res.success) {
          setStatus('success')
          if (isAuthenticated) refreshUser()
        } else {
          setStatus('error')
        }
      })
      .catch(() => {
        setStatus('error')
      })
  }, [token, isAuthenticated, refreshUser])

  const handleResend = async () => {
    setResending(true)
    try {
      const res = await resendVerification()
      if (res.success) {
        setStatus('resent')
      } else if (res.error?.includes('al bevestigd') || res.error?.includes('already verified')) {
        setStatus('already-verified')
      }
    } catch {
      // Keep current status
    }
    setResending(false)
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        {/* Loading */}
        {status === 'loading' && (
          <div className="space-y-4">
            <div className="w-10 h-10 mx-auto border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-foreground-muted">{t.auth.verification.verifying}</p>
          </div>
        )}

        {/* Success */}
        {status === 'success' && (
          <div className="space-y-4">
            <HiCheckCircle className="w-16 h-16 mx-auto text-green-500" />
            <h1 className="text-2xl font-heading font-medium text-foreground">
              {t.auth.verification.success}
            </h1>
            <p className="text-sm text-foreground-muted">
              {t.auth.verification.successDescription}
            </p>
            <button
              onClick={() => navigate('/chat', { replace: true })}
              className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all"
            >
              {t.auth.verification.goToChat}
            </button>
          </div>
        )}

        {/* Error — token invalid/expired */}
        {status === 'error' && (
          <div className="space-y-4">
            <HiXCircle className="w-16 h-16 mx-auto text-red-500" />
            <h1 className="text-2xl font-heading font-medium text-foreground">
              {t.auth.verification.error}
            </h1>
            <p className="text-sm text-foreground-muted">
              {t.auth.verification.errorDescription}
            </p>
            {isAuthenticated ? (
              <button
                onClick={handleResend}
                disabled={resending}
                className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all disabled:opacity-60"
              >
                {resending ? t.auth.verification.resending : t.auth.verification.resend}
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-foreground-muted">
                  {t.auth.verification.loginToResend}
                </p>
                <button
                  onClick={() => navigate('/login')}
                  className="px-6 py-2.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all"
                >
                  {t.auth.verification.goToLogin}
                </button>
              </div>
            )}
          </div>
        )}

        {/* No token in URL */}
        {status === 'no-token' && (
          <div className="space-y-4">
            <HiExclamationCircle className="w-16 h-16 mx-auto text-amber-500" />
            <h1 className="text-2xl font-heading font-medium text-foreground">
              {t.auth.verification.noToken}
            </h1>
            <p className="text-sm text-foreground-muted">
              {t.auth.verification.noTokenDescription}
            </p>
          </div>
        )}

        {/* Resent successfully */}
        {status === 'resent' && (
          <div className="space-y-4">
            <HiCheckCircle className="w-16 h-16 mx-auto text-green-500" />
            <h1 className="text-2xl font-heading font-medium text-foreground">
              {t.auth.verification.resent}
            </h1>
          </div>
        )}

        {/* Already verified */}
        {status === 'already-verified' && (
          <div className="space-y-4">
            <HiCheckCircle className="w-16 h-16 mx-auto text-green-500" />
            <h1 className="text-2xl font-heading font-medium text-foreground">
              {t.auth.verification.alreadyVerified}
            </h1>
            <button
              onClick={() => navigate('/chat', { replace: true })}
              className="mt-4 px-6 py-2.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:scale-105 transition-all"
            >
              {t.auth.verification.goToChat}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
