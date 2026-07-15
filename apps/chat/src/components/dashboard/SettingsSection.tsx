import { HiGlobe, HiBell, HiTrash } from 'react-icons/hi'
import { t } from '@/lib/i18n'

export function SettingsSection() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-foreground-muted mb-6">
        {t.dashboard.settingsPage.comingSoon}
      </p>

      {/* Language placeholder */}
      <div className="p-5 border border-border rounded-xl opacity-50">
        <div className="flex items-center gap-3">
          <HiGlobe className="w-5 h-5 text-foreground-muted" />
          <div>
            <h3 className="text-sm font-medium text-foreground">{t.dashboard.settingsPage.language}</h3>
            <p className="text-xs text-foreground-muted">Nederlands</p>
          </div>
        </div>
      </div>

      {/* Notifications placeholder */}
      <div className="p-5 border border-border rounded-xl opacity-50">
        <div className="flex items-center gap-3">
          <HiBell className="w-5 h-5 text-foreground-muted" />
          <div>
            <h3 className="text-sm font-medium text-foreground">{t.dashboard.settingsPage.notifications}</h3>
            <p className="text-xs text-foreground-muted">E-mail</p>
          </div>
        </div>
      </div>

      {/* Delete account placeholder */}
      <div className="p-5 border border-border rounded-xl opacity-50">
        <div className="flex items-center gap-3">
          <HiTrash className="w-5 h-5 text-foreground-muted" />
          <div>
            <h3 className="text-sm font-medium text-foreground">{t.dashboard.profile.deleteAccount}</h3>
            <p className="text-xs text-foreground-muted">{t.dashboard.profile.deleteAccountDescription}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
