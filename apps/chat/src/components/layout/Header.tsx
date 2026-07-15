import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { HiMenu, HiX } from 'react-icons/hi'
import { Container, Button } from '@/components/common'
import { MobileMenu } from './MobileMenu'
import { navigationData } from '@/data/navigation'
import { useAuth } from '@/hooks'
import { site } from '@/lib/site'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { logout, isAuthenticated } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-sm transition-all duration-300 bg-background-banner ${
          isScrolled
            ? 'shadow-md'
            : 'shadow-none'
        }`}
      >
        <Container>
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            {isAuthenticated ? (
              <Link to="/dashboard" className="flex items-center">
                <img
                  src="/assets/images/logos/vastgoedai-logo-short.svg"
                  alt={navigationData.brand}
                  className="h-10 w-auto"
                />
              </Link>
            ) : (
              <a href={site.url} className="flex items-center">
                <img
                  src="/assets/images/logos/vastgoedai-logo-short.svg"
                  alt={navigationData.brand}
                  className="h-10 w-auto"
                />
              </a>
            )}

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-8 md:flex">
              {isAuthenticated && navigationData.authenticatedItems.map((item) => {
                const isActive = location.pathname.startsWith(item.path)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`transition-colors hover:!text-foreground ${isActive ? 'font-semibold text-foreground' : 'text-foreground-secondary'}`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden items-center gap-4 md:flex">
              {isAuthenticated ? (
                <Button variant="outline" size="small" onClick={handleLogout}>
                  {navigationData.logoutButton.label}
                </Button>
              ) : location.pathname !== '/login' && (
                <Link to={navigationData.loginButton.path} className="text-foreground-secondary transition-colors hover:!text-foreground">
                  {navigationData.loginButton.label}
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-foreground md:hidden"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenu className="h-6 w-6" />
              )}
            </button>
          </nav>
        </Container>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} isAuthenticated={isAuthenticated} onLogout={handleLogout} currentPath={location.pathname} />
    </>
  )
}
