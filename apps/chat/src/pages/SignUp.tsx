import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { HiEye, HiEyeOff } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { Button } from '@/components/common'
import { useAuth } from '@/hooks'
import { createCheckout } from '@/services'
import { site } from '@/lib/site'

function TermsCheckbox({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  // Split the terms template "Ik ga akkoord met de {terms} en het {privacy}"
  // into parts and insert actual links
  const template = t.auth.signup.terms
  const [beforeTerms, rest] = template.split('{terms}')
  const [betweenTermsAndPrivacy, afterPrivacy] = (rest || '').split('{privacy}')

  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 flex-shrink-0 rounded border-border text-accent-blue focus:ring-accent-blue cursor-pointer"
        required
      />
      <span className="text-xs text-foreground-muted">
        {beforeTerms}
        <a href={`${site.url}/algemene-voorwaarden`} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground" onClick={(e) => e.stopPropagation()}>
          {t.auth.signup.termsLink}
        </a>
        {betweenTermsAndPrivacy}
        <a href={`${site.url}/privacybeleid`} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground" onClick={(e) => e.stopPropagation()}>
          {t.auth.signup.privacyLink}
        </a>
        {afterPrivacy}
      </span>
    </label>
  )
}

export function SignUp() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { signup, isLoading, error, clearError, isAuthenticated } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const planSlug = searchParams.get('plan')

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/chat')
    }
  }, [isAuthenticated, navigate])

  // Clear errors when inputs change
  useEffect(() => {
    if (error) {
      clearError()
    }
  }, [email, password, fullName]) // eslint-disable-line react-hooks/exhaustive-deps

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const validateEmail = (value: string) => {
    if (value && !isValidEmail(value)) {
      setEmailError(t.auth.errors.invalidEmail)
      return false
    }
    setEmailError('')
    return true
  }

  const validatePassword = (value: string) => {
    if (value && value.length < 8) {
      setPasswordError(t.auth.errors.passwordMinLength)
      return false
    }
    setPasswordError('')
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email) || !validatePassword(password)) return
    const success = await signup(email, password, fullName || undefined)
    if (success) {
      if (planSlug) {
        try {
          const response = await createCheckout('subscription', planSlug, 'monthly')
          if (response.success && response.data?.checkout_url) {
            sessionStorage.setItem('payment_return_to', '/dashboard?section=billing')
            window.location.href = response.data.checkout_url
            return
          }
        } catch {
          // If checkout fails, fall through to dashboard
        }
      }
      navigate('/chat')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        {/* Heading */}
        <h1 className="mb-8 text-center font-heading text-h2 font-normal italic text-foreground">
          {t.auth.signup.heading}
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              {t.auth.signup.name}
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-border bg-background-white px-4 py-3 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2"
              placeholder={t.auth.signup.namePlaceholder}
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              {t.auth.signup.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (emailError && isValidEmail(e.target.value)) setEmailError('') }}
              onBlur={() => validateEmail(email)}
              className={`w-full rounded-lg border bg-background-white px-4 py-3 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 ${emailError ? 'border-red-500' : 'border-border'}`}
              placeholder={t.auth.signup.emailPlaceholder}
              required
            />
            {emailError && (
              <p className="mt-1 text-xs text-red-500">{emailError}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              {t.auth.signup.password}
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (passwordError && e.target.value.length >= 8) setPasswordError('') }}
                onBlur={() => validatePassword(password)}
                className={`w-full rounded-lg border bg-background-white px-4 py-3 pr-12 text-foreground placeholder-foreground-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 ${passwordError ? 'border-red-500' : 'border-border'}`}
                placeholder={t.auth.signup.passwordPlaceholder}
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
            {passwordError && (
              <p className="mt-1 text-xs text-red-500">{passwordError}</p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Terms agreement */}
          <TermsCheckbox checked={acceptedTerms} onChange={setAcceptedTerms} />

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="large"
              className="w-full"
              disabled={isLoading || !acceptedTerms || !email || !password || !!error || !!emailError || !!passwordError}
            >
              {isLoading ? t.auth.signup.submitting : t.auth.signup.submit}
            </Button>
          </div>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-foreground-secondary">
          {t.auth.signup.hasAccount}{' '}
          <Link
            to="/login"
            className="font-medium text-foreground underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-accent-blue hover:decoration-accent-blue"
          >
            {t.auth.signup.loginLink}
          </Link>
        </p>
      </div>
    </div>
  )
}
