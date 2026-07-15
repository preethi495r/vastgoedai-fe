'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { HiMenu, HiX } from 'react-icons/hi'
import { Container, Button } from '@repo/ui'
import { useSite } from '@/lib/use-site'
import { t } from '@/lib/i18n'

const navItems = [
  { label: t.common.about, path: '/about' },
  // TODO: re-enable once Producten page is finished
  // { label: t.nav.products, path: '/producten' },
  { label: t.common.pricing, path: '/prijzen' },
  { label: t.common.contact, path: '/contact' },
  { label: t.provincesListing.title, path: '/kosten-vooronderzoek-bestemmingsplan' },
  { label: t.common.blog, path: '/blog' },
]

export function Header() {
  const { site, urls } = useSite()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-sm transition-all duration-300 bg-background-banner ${
          isScrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        <Container>
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/assets/images/logos/vastgoedai-logo-short.svg"
                alt={site.name}
                width={120}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-8 md:flex">
              {navItems.map((item) => {
                const isActive = pathname === item.path || pathname.startsWith(item.path + '/')
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`transition-colors hover:!text-foreground ${isActive ? 'font-semibold text-foreground' : 'text-foreground-secondary'}`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden items-center gap-4 md:flex">
              <a
                href={urls.login()}
                className="text-foreground-secondary transition-colors hover:!text-foreground"
              >
                {t.common.login}
              </a>
              <Button variant="primary" size="small" href={urls.signup()}>
                {t.common.getStarted}
              </Button>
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
      {isMobileMenuOpen && (
        <div
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 bg-background-banner md:hidden flex flex-col h-[calc(100vh-72px)] overflow-hidden"
        >
          <nav className="flex flex-col px-4 py-6">
            {navItems.map((item) => {
              const isActive = pathname === item.path || pathname.startsWith(item.path + '/')
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={closeMobileMenu}
                  className={`border-b border-border py-4 text-lg transition-colors hover:text-accent-orange ${isActive ? 'font-semibold text-foreground' : 'text-foreground'}`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-auto px-4 pb-6 flex flex-col gap-4">
            <Button
              variant="outline"
              size="medium"
              href={urls.login()}
              onClick={closeMobileMenu}
              className="w-full"
            >
              {t.common.login}
            </Button>
            <Button
              variant="primary"
              size="medium"
              href={urls.signup()}
              onClick={closeMobileMenu}
              className="w-full"
            >
              {t.common.getStarted}
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
