import { useState } from 'react'
import { Link } from 'react-router-dom'
import { t } from '@/lib/i18n'
import { requestPasswordReset } from '@/services'

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Always returns success regardless of whether the email exists
      // (the backend prevents email enumeration)
      await requestPasswordReset(email)
    } catch (err) {
      // Even on error, show the same success state to prevent enumeration
      // and to avoid blocking the user. The error is logged for debugging.
      console.warn('Forgot password request failed', err)
    }

    setIsSubmitting(false)
    setIsSubmitted(true)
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

        {/* Heading */}
        <h1 className="mb-2 text-center font-heading text-h2 font-normal italic text-foreground">
          {t.auth.forgotPassword.title}
        </h1>
        <p className="mb-8 text-center text-sm text-foreground-muted">
          {t.auth.forgotPassword.subtitle}
        </p>

        {isSubmitted ? (
          /* Success state */
          <div className="text-center space-y-6">
            <div className="rounded-lg border border-green-200 bg-green-50 p-4">
              <p className="text-sm text-green-800">
                {t.auth.forgotPassword.success}
              </p>
            </div>
            <Link
              to="/login"
              className="inline-block text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
            >
              ← {t.auth.forgotPassword.backToLogin}
            </Link>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                {t.auth.forgotPassword.email}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border bg-background-white px-4 py-3 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2"
                placeholder={t.auth.forgotPassword.emailPlaceholder}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !email}
              className="w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t.auth.forgotPassword.submitting : t.auth.forgotPassword.submit}
            </button>

            <div className="text-center">
              <Link
                to="/login"
                className="text-sm text-foreground-secondary transition-colors hover:text-accent-blue"
              >
                ← {t.auth.forgotPassword.backToLogin}
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
