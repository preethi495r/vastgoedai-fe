import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { HiLogout, HiChevronDown, HiCheck } from 'react-icons/hi'
import { useAuth, usePayment } from '@/hooks'
import { t } from '@/lib/i18n'
import type { Persona } from '@/types'

interface PersonaOption {
  value: Persona
  label: string
}

const personaOptions: PersonaOption[] = [
  { value: 'huiseigenaar', label: t.chat.profile.personas.realestate.label },
  { value: 'architect',    label: t.chat.profile.personas.construction.label },
]

interface ProfileMenuProps {
  isMinimized?: boolean
}

/**
 * Profile button and popup menu for the sidebar
 */
export function ProfileMenu({ isMinimized = false }: ProfileMenuProps) {
  const { user, credits, logout, updatePersona } = useAuth()
  const { openBuyCredits } = usePayment()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [personaUpdating, setPersonaUpdating] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Server is the source of truth. Default to 'huiseigenaar' for the unlikely
  // case a logged-in user reaches this component before persona is loaded.
  const persona: Persona = (user?.persona ?? 'huiseigenaar') as Persona

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Close on escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const handlePersonaChange = async (newPersona: Persona) => {
    if (personaUpdating || newPersona === persona) return
    setPersonaUpdating(true)
    try {
      await updatePersona(newPersona)
    } catch {
      // Non-fatal: AuthContext keeps the previous persona, UI re-renders unchanged.
    } finally {
      setPersonaUpdating(false)
    }
  }

  const handleLogout = async () => {
    setIsOpen(false)
    await logout()
    navigate('/login')
  }

  const handleBuyCredits = () => {
    setIsOpen(false)
    openBuyCredits({ returnTo: window.location.pathname })
  }

  const handleDashboard = () => {
    setIsOpen(false)
    navigate('/dashboard')
  }

  const initials = user?.full_name
    ? user.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.email?.[0]?.toUpperCase() || 'U'

  const displayName = user?.full_name || user?.email?.split('@')[0] || t.chat.profile.defaultUser

  if (isMinimized) {
    return (
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-full bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors"
          aria-label={t.chat.profile.menu}
        >
          <span className="text-xs font-medium">{initials}</span>
        </button>

        {isOpen && (
          <ProfilePopup
            user={user}
            displayName={displayName}
            initials={initials}
            persona={persona}
            personaOptions={personaOptions}
            onPersonaChange={handlePersonaChange}
            onLogout={handleLogout}
            creditsTotal={credits?.total ?? 0}
            onBuyCredits={handleBuyCredits}
            onDashboard={handleDashboard}
            position="right"
          />
        )}
      </div>
    )
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-background-white transition-colors text-left"
        aria-label={t.chat.profile.menu}
      >
        {/* Avatar */}
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-accent-blue text-white flex items-center justify-center">
          <span className="text-sm font-medium">{initials}</span>
        </div>

        {/* Name and email */}
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-foreground truncate">
            {displayName}
          </div>
          <div className="text-xs text-foreground-muted truncate">
            {user?.email}
          </div>
        </div>

        {/* Chevron */}
        <HiChevronDown className={`w-4 h-4 text-foreground-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <ProfilePopup
          user={user}
          displayName={displayName}
          initials={initials}
          persona={persona}
          personaOptions={personaOptions}
          onPersonaChange={handlePersonaChange}
          onLogout={handleLogout}
          creditsTotal={credits?.total ?? 0}
          onBuyCredits={handleBuyCredits}
          onDashboard={handleDashboard}
          position="top"
        />
      )}
    </div>
  )
}

interface ProfilePopupProps {
  user: { full_name: string; email: string } | null
  displayName: string
  initials: string
  persona: Persona
  personaOptions: PersonaOption[]
  onPersonaChange: (persona: Persona) => void
  onLogout: () => void
  creditsTotal: number
  onBuyCredits: () => void
  onDashboard: () => void
  position: 'top' | 'right'
}

function ProfilePopup({
  user,
  displayName,
  initials,
  persona,
  personaOptions,
  onPersonaChange,
  onLogout,
  creditsTotal,
  onBuyCredits,
  onDashboard,
  position,
}: ProfilePopupProps) {
  const positionClasses = position === 'right'
    ? 'left-full bottom-0 ml-2 w-64'
    : 'bottom-full mb-2 -left-3 -right-3'

  return (
    <div className={`absolute ${positionClasses} bg-background-white border border-border rounded-xl shadow-lg z-50 overflow-hidden`}>
      {/* User info header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-blue text-white flex items-center justify-center">
            <span className="text-sm font-medium">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-foreground truncate">
              {displayName}
            </div>
            <div className="text-xs text-foreground-muted truncate">
              {user?.email}
            </div>
          </div>
        </div>
      </div>

      {/* Credits & actions */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-foreground-muted">{t.payment.credits}</span>
          <span className="text-sm font-semibold text-foreground">{creditsTotal}</span>
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={onBuyCredits}
            className="text-xs text-accent-blue hover:underline text-left"
          >
            {t.payment.buyCredits}
          </button>
          <button
            onClick={onDashboard}
            className="text-xs text-accent-blue hover:underline text-left"
          >
            {t.dashboard.title}
          </button>
        </div>
      </div>

      {/* Persona selector - inline radio buttons */}
      <div className="p-3 border-b border-border">
        <label className="block text-xs font-medium text-foreground-muted mb-2">
          {t.chat.profile.iAmA}
        </label>
        <div className="flex flex-col gap-1">
          {personaOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onPersonaChange(option.value)}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors ${
                persona === option.value
                  ? 'bg-accent-blue/10 text-accent-blue font-medium'
                  : 'text-foreground hover:bg-background'
              }`}
            >
              <span>{option.label}</span>
              {persona === option.value && (
                <HiCheck className="w-4 h-4" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Logout button */}
      <div className="p-2">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <HiLogout className="w-4 h-4" />
          <span>{t.chat.profile.logout}</span>
        </button>
      </div>
    </div>
  )
}

export type { Persona }
