import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiHome, HiOfficeBuilding } from 'react-icons/hi'
import { useAuth } from '@/hooks'
import { t } from '@/lib/i18n'
import type { Persona as PersonaValue } from '@/types'

interface PersonaCardProps {
  value: PersonaValue
  label: string
  subtitle: string
  icon: React.ReactNode
  onSelect: (value: PersonaValue) => void
  disabled?: boolean
}

function PersonaCard({ value, label, subtitle, icon, onSelect, disabled }: PersonaCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      disabled={disabled}
      className={`
        flex flex-col items-center justify-center gap-4 p-8 sm:p-10 rounded-2xl
        border-2 bg-background-white shadow-sm
        transition-all duration-200 cursor-pointer text-center
        border-border hover:border-accent-blue hover:shadow-md hover:-translate-y-0.5
        disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0
      `}
    >
      <div className="w-16 h-16 rounded-full bg-background-alt flex items-center justify-center text-foreground-secondary">
        {icon}
      </div>
      <span className="text-lg font-heading font-medium text-foreground">
        {label}
      </span>
      <span className="text-sm text-foreground-muted leading-relaxed">
        {subtitle}
      </span>
    </button>
  )
}

/**
 * Persona-selection page shown to new users right after first login.
 * Selecting a card writes the choice to the user's profile and navigates to /chat.
 * Existing users with a persona never reach this page (gated by ProtectedRoute).
 */
export function Persona() {
  const { updatePersona } = useAuth()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSelect = async (value: PersonaValue) => {
    if (submitting) return
    setSubmitting(true)
    setError('')
    try {
      await updatePersona(value)
      navigate('/chat', { replace: true })
    } catch {
      setError(t.persona.error)
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-3xl text-center">
        <h1 className="text-3xl sm:text-4xl font-heading font-medium text-foreground mb-3">
          {t.persona.title}
        </h1>
        <p className="text-base text-foreground-muted mb-10">
          {t.persona.subtitle}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <PersonaCard
            value="huiseigenaar"
            label={t.persona.realestate.label}
            subtitle={t.persona.realestate.subtitle}
            icon={<HiHome className="w-8 h-8" />}
            onSelect={handleSelect}
            disabled={submitting}
          />
          <PersonaCard
            value="architect"
            label={t.persona.construction.label}
            subtitle={t.persona.construction.subtitle}
            icon={<HiOfficeBuilding className="w-8 h-8" />}
            onSelect={handleSelect}
            disabled={submitting}
          />
        </div>

        {error && (
          <p className="mt-6 text-sm text-red-500">{error}</p>
        )}
      </div>
    </div>
  )
}
