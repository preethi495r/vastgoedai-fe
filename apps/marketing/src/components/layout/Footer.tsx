import Link from 'next/link'
import Image from 'next/image'
import { Container } from '@repo/ui'
import { t, interpolate } from '@/lib/i18n'
import { site } from '@/lib/site'
import { CookieSettingsButton } from '@/components/common/CookieSettingsButton'

const productLinks = [
  { label: t.common.pricing, href: '/prijzen' },
  // TODO: re-enable once Producten page is finished
  // { label: t.nav.products, href: '/producten' },
  { label: t.common.blog, href: '/blog' },
  { label: t.provincesListing.title, href: '/kosten-vooronderzoek-bestemmingsplan' },
]

const companyLinks = [
  { label: t.common.about, href: '/about' },
  { label: t.common.contact, href: '/contact' },
  { label: t.nav.forRealtors, href: '/voor-makelaars' },
  { label: t.nav.forArchitects, href: '/voor-architecten' },
  { label: t.nav.forHomeowners, href: '/voor-huiseigenaren' },
]

const legalLinks = [
  { label: t.footer.privacy, href: '/privacybeleid' },
  { label: t.footer.terms, href: '/algemene-voorwaarden' },
  { label: t.footer.cookies, href: '/cookiebeleid' },
  { label: t.legal.disclaimer.title, href: '/disclaimer' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container>
        {/* Main footer grid */}
        <div className="grid gap-10 py-12 md:grid-cols-4 lg:gap-8">
          {/* Brand column */}
          <div>
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/assets/images/logos/vastgoedai-logo-short.svg"
                alt={site.name}
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-foreground-secondary">
              {t.footer.description}
            </p>
          </div>

          {/* Product column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              {t.footer.links.product}
            </h3>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-secondary transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              {t.footer.links.company}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-secondary transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              {t.footer.links.legal}
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-secondary transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="text-sm text-foreground-secondary">
              {interpolate(t.footer.copyright, { year: new Date().getFullYear().toString() })}
            </p>
            <div className="flex gap-4">
              <Link href="/privacybeleid" className="text-sm text-foreground-secondary transition-colors hover:text-foreground">
                {t.footer.privacy}
              </Link>
              <Link href="/algemene-voorwaarden" className="text-sm text-foreground-secondary transition-colors hover:text-foreground">
                {t.footer.terms}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
