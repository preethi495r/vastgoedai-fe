/**
 * Protected Route Component
 *
 * Wraps routes that require authentication and email verification.
 * - Unauthenticated users → redirected to login
 * - Unverified users → shown verification pending screen
 * - Verified users → rendered normally
 */

import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { HiMail } from 'react-icons/hi'
import { useAuth } from '@/hooks/useAuth'
import { resendVerification, setUnauthorizedHandler } from '@/services'
import { t, interpolate } from '@/lib/i18n'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  // TODO: re-enable user and logout destructures once Mailgun email verification is set up
  const { isAuthenticated, isLoading, user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  // Centralized session-expired handling. When any non-auth API call returns
  // 401, log the user out, stash their current path so Login can preserve a
  // /chat/<id> on re-login, and redirect to /login. Registered while a
  // protected route is mounted; deregistered on unmount so login/signup
  // pages don't trigger it.
  useEffect(() => {
    setUnauthorizedHandler(async () => {
      const path = `${window.location.pathname}${window.location.search}`
      sessionStorage.setItem('errorDrivenLogoutPath', path)
      await logout()
      navigate('/login', { replace: true })
    })
    return () => setUnauthorizedHandler(null)
  }, [logout, navigate])

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent-blue border-t-transparent" />
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Persona gate: an authenticated user without a persona is routed to /persona.
  // The /persona route itself is exempted to avoid a redirect loop.
  if (user && user.persona == null && location.pathname !== '/persona') {
    return <Navigate to="/persona" replace />
  }

  // Inverse: a user with a persona who lands on /persona doesn't belong there.
  if (user && user.persona != null && location.pathname === '/persona') {
    return <Navigate to="/chat" replace />
  }

  // TODO: re-enable once Mailgun email verification is set up
  // if (user && !user.is_verified) {
  //   return <VerificationPendingScreen email={user.email} onLogout={logout} />
  // }

  return <>{children}</>
}

interface VerificationPendingScreenProps {
  email: string
  onLogout: () => void
}

// TODO: re-enable once Mailgun email verification is set up
export function VerificationPendingScreen({ email, onLogout }: VerificationPendingScreenProps) {
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)

  const handleResend = async () => {
    setResending(true)
    try {
      const res = await resendVerification()
      if (res.success) {
        setResent(true)
      }
    } catch {
      // Ignore
    }
    setResending(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="mx-auto w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center">
          <HiMail className="w-8 h-8 text-amber-600" />
        </div>

        <h1 className="text-2xl font-heading font-medium text-foreground">
          {t.auth.verification.pendingTitle}
        </h1>

        <p className="text-sm text-foreground-muted">
          {interpolate(t.auth.verification.pendingDescription, { email })}
        </p>

        {resent ? (
          <p className="text-sm font-medium text-green-600">
            {t.auth.verification.resent}
          </p>
        ) : (
          <button
            onClick={handleResend}
            disabled={resending}
            className="px-6 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {resending ? t.auth.verification.resending : t.auth.verification.resend}
          </button>
        )}

        <div>
          <button
            onClick={onLogout}
            className="text-sm text-foreground-muted hover:text-foreground transition-colors"
          >
            Uitloggen
          </button>
        </div>
      </div>
    </div>
  )
}
