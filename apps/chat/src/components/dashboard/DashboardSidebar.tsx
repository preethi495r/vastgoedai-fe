import { useSearchParams } from 'react-router-dom'
import { HiViewGrid, HiUser, HiCreditCard, HiDocumentText, HiCog } from 'react-icons/hi'
import { t } from '@/lib/i18n'

const sections = [
  { id: 'overview', icon: HiViewGrid, label: t.dashboard.sections.overview },
  { id: 'profile', icon: HiUser, label: t.dashboard.sections.profile },
  { id: 'billing', icon: HiCreditCard, label: t.dashboard.sections.billing },
  { id: 'history', icon: HiDocumentText, label: t.dashboard.sections.history },
  { id: 'settings', icon: HiCog, label: t.dashboard.sections.settings },
] as const

export type DashboardSection = (typeof sections)[number]['id']

interface DashboardSidebarProps {
  activeSection: string
}

export function DashboardSidebar({ activeSection }: DashboardSidebarProps) {
  const [, setSearchParams] = useSearchParams()

  return (
    <nav className="w-56 flex-shrink-0">
      <ul className="space-y-1">
        {sections.map((section) => {
          const isActive = activeSection === section.id
          const Icon = section.icon

          return (
            <li key={section.id}>
              <button
                onClick={() => setSearchParams({ section: section.id })}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                  isActive
                    ? 'bg-accent-blue/10 text-accent-blue font-medium'
                    : 'text-foreground-secondary hover:bg-background-alt'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{section.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
