import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { HiEye, HiEyeOff } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { resetPassword } from '@/services'

type ResetStatus = 'form' | 'success' | 'error'

export function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<ResetStatus>(token ? 'form' : 'error')
  const [validationError, setValidationError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError('')

    if (password.length < 8) {
      setValidationError(t.auth.errors.passwordMinLength)
      return
    }

    if (password !== confirmPassword) {
      setValidationError(t.auth.errors.passwordMismatch)
      return
    }

    setIsSubmitting(true)

    try {
      // token is non-null here because the form is only shown when status === 'form'
      // (which requires token to be present from the URL)
      await resetPassword(token!, password)
      setStatus('success')
    } catch (err) {
      // Token invalid/expired, weak password, or server error
      setStatus('error')
      console.warn('Reset password failed', err)
    }

    setIsSubmitting(false)
  }

  return (
    <div className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-16 text-center">
          <Link
            to="/"
            className="font-heading text-2xl font-normal text-foreground transition-colors hover:text-foreground-secondary"
          >
            vastgoedai
          </Link>
        </div>

        {/* Success */}
        {status === 'success' && (
          <div className="text-center space-y-6">
            <h1 className="font-heading text-h2 font-normal italic text-foreground">
              {t.auth.resetPassword.title}
            </h1>
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm text-green-800">
                {t.auth.resetPassword.success}
              </p>
            </div>
            <Link
              to="/login"
              className="inline-block rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t.auth.forgotPassword.backToLogin}
            </Link>
          </div>
        )}

        {/* Error — invalid/expired token */}
        {status === 'error' && (
          <div className="text-center space-y-6">
            <h1 className="font-heading text-h2 font-normal italic text-foreground">
              {t.auth.resetPassword.title}
            </h1>
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-800">
                {t.auth.errors.invalidResetLink}
              </p>
            </div>
            <Link
              to="/forgot-password"
              className="inline-block text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
            >
              {t.auth.errors.newRequest}
            </Link>
          </div>
        )}

        {/* Form */}
        {status === 'form' && (
          <>
            <h1 className="mb-8 text-center font-heading text-h2 font-normal italic text-foreground">
              {t.auth.resetPassword.title}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* New password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {t.auth.resetPassword.password}
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background-white px-4 py-3 pr-12 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2"
                    placeholder={t.auth.resetPassword.passwordPlaceholder}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {showPassword ? <HiEyeOff className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  {t.auth.resetPassword.confirmPassword}
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background-white px-4 py-3 pr-12 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2"
                    placeholder={t.auth.resetPassword.confirmPasswordPlaceholder}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {showConfirmPassword ? <HiEyeOff className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Validation error */}
              {validationError && (
                <p className="text-sm text-red-600">{validationError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !password || !confirmPassword}
                className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t.auth.resetPassword.submitting : t.auth.resetPassword.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
