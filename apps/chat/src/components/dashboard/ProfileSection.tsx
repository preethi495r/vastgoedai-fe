import { useState, useEffect } from 'react'
import { HiCheck } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { useAuth } from '@/hooks'
import { updateProfile } from '@/services'
import type { Persona } from '@/types'

const personaOptions: { value: Persona; label: string; subtitle: string }[] = [
  {
    value: 'huiseigenaar',
    label: t.chat.profile.personas.realestate.label,
    subtitle: t.chat.profile.personas.realestate.subtitle,
  },
  {
    value: 'architect',
    label: t.chat.profile.personas.construction.label,
    subtitle: t.chat.profile.personas.construction.subtitle,
  },
]

export function ProfileSection() {
  const { user, isLoading, refreshUser, updatePersona } = useAuth()

  const [fullName, setFullName] = useState(user?.full_name || '')
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [personaUpdating, setPersonaUpdating] = useState(false)

  // Sync when user loads after auth check
  useEffect(() => {
    if (user?.full_name && !fullName) {
      setFullName(user.full_name)
    }
  }, [user?.full_name, fullName])

  // Server is the source of truth — fall back to 'huiseigenaar' only if absent
  // (shouldn't happen for a logged-in user reaching the dashboard).
  const persona: Persona = (user?.persona ?? 'huiseigenaar') as Persona

  const handleSaveName = async () => {
    if (!fullName.trim() || fullName === user?.full_name) return
    setSaveState('saving')

    try {
      const response = await updateProfile({ full_name: fullName.trim() })
      if (response.success) {
        await refreshUser()
        setSaveState('saved')
        setTimeout(() => setSaveState('idle'), 2000)
      } else {
        setSaveState('idle')
      }
    } catch {
      setSaveState('idle')
    }
  }

  const handlePersonaChange = async (value: Persona) => {
    if (personaUpdating || value === persona) return
    setPersonaUpdating(true)
    try {
      await updatePersona(value)
    } catch {
      // Non-fatal: AuthContext keeps the previous persona, UI re-renders unchanged.
    } finally {
      setPersonaUpdating(false)
    }
  }

  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('nl-NL', { year: 'numeric', month: 'long', day: 'numeric' })
    : '-'

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Name */}
      <div className="p-5 border border-border rounded-xl">
        <label className="block text-xs font-medium text-foreground-muted mb-2">
          {t.dashboard.profile.name}
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="flex-1 px-3 py-2 text-sm border border-border rounded-lg bg-background-white text-foreground focus:border-accent-blue transition-colors"
          />
          <button
            onClick={handleSaveName}
            disabled={saveState === 'saving' || fullName === user?.full_name}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              saveState === 'saved'
                ? 'bg-green-50 text-green-700'
                : saveState === 'saving'
                  ? 'bg-background-alt text-foreground-muted cursor-wait'
                  : fullName !== user?.full_name
                    ? 'bg-primary text-primary-foreground hover:scale-105'
                    : 'bg-background-alt text-foreground-muted cursor-not-allowed'
            }`}
          >
            {saveState === 'saving' ? t.dashboard.profile.saving
              : saveState === 'saved' ? t.dashboard.profile.saved
              : t.dashboard.profile.save}
          </button>
        </div>
      </div>

      {/* Email (read-only) */}
      <div className="p-5 border border-border rounded-xl">
        <label className="block text-xs font-medium text-foreground-muted mb-2">
          {t.dashboard.profile.email}
        </label>
        <input
          type="text"
          value={user?.email || ''}
          disabled
          className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background-alt text-foreground-muted"
        />
      </div>

      {/* Persona selector */}
      <div className="p-5 border border-border rounded-xl">
        <label className="block text-xs font-medium text-foreground-muted mb-3">
          {t.dashboard.profile.persona}
        </label>
        <div className="flex flex-col gap-2">
          {personaOptions.map((option) => {
            const isActive = persona === option.value
            return (
              <button
                key={option.value}
                onClick={() => handlePersonaChange(option.value)}
                disabled={personaUpdating}
                className={`w-full flex items-start justify-between gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                  isActive
                    ? 'bg-accent-blue/10 text-accent-blue'
                    : 'text-foreground hover:bg-background-alt'
                } ${personaUpdating ? 'cursor-wait opacity-70' : ''}`}
              >
                <div className="flex-1 min-w-0">
                  <div className={`text-sm ${isActive ? 'font-medium' : 'font-medium text-foreground'}`}>
                    {option.label}
                  </div>
                  <div className={`text-xs mt-0.5 ${isActive ? 'text-accent-blue/80' : 'text-foreground-muted'}`}>
                    {option.subtitle}
                  </div>
                </div>
                {isActive && <HiCheck className="w-4 h-4 mt-0.5 flex-shrink-0" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Account info */}
      <div className="p-5 border border-border rounded-xl">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground-muted">{t.dashboard.profile.authProvider}</span>
            <span className="text-foreground font-medium capitalize">{user?.auth_provider || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground-muted">{t.dashboard.profile.memberSince}</span>
            <span className="text-foreground font-medium">{memberSince}</span>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="p-5 border border-red-200 rounded-xl">
        <h3 className="text-sm font-medium text-red-600 mb-1">{t.dashboard.profile.deleteAccount}</h3>
        <p className="text-xs text-foreground-muted">{t.dashboard.profile.deleteAccountDescription}</p>
      </div>
    </div>
  )
}
