'use client'

import { useState } from 'react'
import { HiCheckCircle, HiExclamationCircle } from 'react-icons/hi'
import { t } from '@/lib/i18n'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  phone: string
  inquiryType: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const inquiryOptions = [
  { value: 'particulier', label: t.contact.form.inquiryOptions.particulier },
  { value: 'makelaar', label: t.contact.form.inquiryOptions.makelaar },
  { value: 'architect', label: t.contact.form.inquiryOptions.architect },
  { value: 'ontwikkelaar', label: t.contact.form.inquiryOptions.ontwikkelaar },
  { value: 'anders', label: t.contact.form.inquiryOptions.anders },
]

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = t.contact.form.required
  }

  if (!data.email.trim()) {
    errors.email = t.contact.form.required
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = t.contact.form.invalidEmail
  }

  if (!data.message.trim()) {
    errors.message = t.contact.form.required
  }

  return errors
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target
    const fieldErrors = validateForm(formData)
    if (fieldErrors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name as keyof FormErrors] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const fieldErrors = validateForm(formData)
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const handleRetry = () => {
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-border bg-background-white p-8 text-center">
        <div className="mb-4 flex justify-center">
          <HiCheckCircle className="h-12 w-12 text-green-500" />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">
          {t.contact.form.successHeading}
        </h3>
        <p className="text-foreground-secondary">
          {t.contact.form.successText}
        </p>
      </div>
    )
  }

  const inputBaseStyles =
    'w-full rounded-lg border bg-background-white px-4 py-3 text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent'
  const inputErrorStyles = 'border-red-400'
  const inputDefaultStyles = 'border-border'

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="rounded-xl border border-border bg-background-white p-8">
        <h2 className="mb-6 font-heading text-h3 font-normal italic text-foreground">
          {t.contact.form.heading}
        </h2>

        {status === 'error' && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
            <HiExclamationCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
            <div>
              <p className="text-sm text-red-700">{t.contact.form.errorText}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="mt-1 text-sm font-medium text-red-700 underline"
              >
                {t.contact.form.retry}
              </button>
            </div>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {/* Name */}
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
              {t.contact.form.name} *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={t.contact.form.namePlaceholder}
              className={`${inputBaseStyles} ${errors.name ? inputErrorStyles : inputDefaultStyles}`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
              {t.contact.form.email} *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={t.contact.form.emailPlaceholder}
              className={`${inputBaseStyles} ${errors.email ? inputErrorStyles : inputDefaultStyles}`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
              {t.contact.form.phone}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={t.contact.form.phonePlaceholder}
              className={`${inputBaseStyles} ${inputDefaultStyles}`}
            />
          </div>

          {/* Inquiry Type */}
          <div>
            <label htmlFor="inquiryType" className="mb-1.5 block text-sm font-medium text-foreground">
              {t.contact.form.inquiryType}
            </label>
            <select
              id="inquiryType"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              className={`${inputBaseStyles} ${inputDefaultStyles}`}
            >
              <option value="">{t.contact.form.inquiryPlaceholder}</option>
              {inquiryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        <div className="mt-5">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
            {t.contact.form.message} *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={t.contact.form.messagePlaceholder}
            rows={5}
            className={`${inputBaseStyles} resize-vertical ${errors.message ? inputErrorStyles : inputDefaultStyles}`}
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-500">{errors.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="mt-6">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center rounded-full bg-[#ff9b20] px-8 py-3 font-medium text-white transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
          >
            {status === 'submitting' ? t.contact.form.submitting : t.contact.form.submit}
          </button>
        </div>
      </div>
    </form>
  )
}
