import { Link } from 'react-router-dom'
import { Button } from '@/components/common'
import { navigationData } from '@/data/navigation'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  isAuthenticated: boolean
  onLogout: () => void
  currentPath: string
}

export function MobileMenu({ isOpen, onClose, isAuthenticated, onLogout, currentPath }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <div className="fixed top-[72px] left-0 right-0 bottom-0 bg-background-white overflow-y-auto">
        <nav className="flex flex-col p-6">
          {/* Navigation Links */}
          <div className="flex flex-col gap-4 mb-8">
            {isAuthenticated && navigationData.authenticatedItems.map((item) => {
              const isActive = currentPath.startsWith(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-lg transition-colors hover:text-foreground py-2 ${isActive ? 'font-semibold text-foreground' : 'text-foreground-secondary'}`}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* Auth Buttons */}
          <div className="flex flex-col gap-4 mt-auto">
            {isAuthenticated ? (
              <Button
                variant="outline"
                size="medium"
                onClick={() => {
                  onLogout()
                  onClose()
                }}
                className="w-full"
              >
                {navigationData.logoutButton.label}
              </Button>
            ) : currentPath !== '/login' && (
              <Link
                to={navigationData.loginButton.path}
                className="text-lg text-foreground-secondary transition-colors hover:text-foreground py-2"
                onClick={onClose}
              >
                {navigationData.loginButton.label}
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}
