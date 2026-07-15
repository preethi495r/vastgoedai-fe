import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { HiEye, HiEyeOff } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { Button } from '@/components/common'
import { useAuth } from '@/hooks'

export function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isLoading, error, clearError, isAuthenticated } = useAuth()

  // Error-driven re-login path stashed by Chat.tsx's error handler.
  // Read once on mount and clear immediately so the next login doesn't pick
  // up a stale entry. Persists across the inevitable Login re-mount that
  // happens during the logout/redirect race.
  const errorDrivenPath = useMemo(() => {
    const stashed = sessionStorage.getItem('errorDrivenLogoutPath')
    if (stashed) sessionStorage.removeItem('errorDrivenLogoutPath')
    return stashed
  }, [])

  // Where to send the user after a successful login.
  // Rules:
  //   - errorDrivenPath set & it's a /chat/<id> path → preserve the id
  //   - /dashboard            → /dashboard          (user was managing their account)
  //   - /chat/<id> (explicit) → /chat               (fresh chat — see fixes for cross-user safety)
  //   - /chat                 → /chat
  //   - anything else         → /chat               (default)
  const navState = location.state as
    | { from?: { pathname: string; search: string } }
    | null
  const from = navState?.from
  const redirectTo = (() => {
    if (errorDrivenPath && errorDrivenPath.startsWith('/chat/')) {
      return errorDrivenPath
    }
    if (!from?.pathname) return '/chat'
    if (from.pathname === '/dashboard') return '/dashboard'
    if (from.pathname.startsWith('/chat/')) return '/chat'
    if (from.pathname === '/chat') return '/chat'
    return '/chat'
  })()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true })
    }
  }, [isAuthenticated, navigate, redirectTo])

  // Clear errors when inputs change
  useEffect(() => {
    if (error) {
      clearError()
    }
  }, [email, password]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await login(email, password)
    if (success) {
      navigate(redirectTo, { replace: true })
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        {/* Heading */}
        <h1 className="mb-8 text-center font-heading text-h2 font-normal italic text-foreground">
          {t.auth.login.welcomeBack}
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              {t.auth.login.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-background-white px-4 py-3 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2"
              placeholder={t.auth.login.emailPlaceholder}
              required
            />
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                {t.auth.login.password}
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
              >
                {t.auth.login.forgotPassword}
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-border bg-background-white px-4 py-3 pr-12 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2"
                placeholder={t.auth.login.passwordPlaceholder}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-secondary transition-colors hover:text-foreground"
                aria-label={showPassword ? t.auth.login.hidePassword : t.auth.login.showPassword}
              >
                {showPassword ? (
                  <HiEyeOff className="h-5 w-5" />
                ) : (
                  <HiEye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="large"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? t.auth.login.submitting : t.auth.login.submit}
            </Button>
          </div>
        </form>

        {/* Sign Up Link */}
        <p className="mt-8 text-center text-foreground-secondary">
          {t.auth.login.noAccount}{' '}
          <Link
            to="/signup"
            className="font-medium text-foreground underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-accent-blue hover:decoration-accent-blue"
          >
            {t.auth.signup.submit}
          </Link>
        </p>
      </div>
    </div>
  )
}
