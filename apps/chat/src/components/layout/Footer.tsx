import { Container } from '@/components/common'
import { t, interpolate } from '@/lib/i18n'
import { site } from '@/lib/site'

export function Footer() {
  const marketingUrl = site.url

  return (
    <footer className="border-t border-border bg-background py-8">
      <Container>
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <div className="text-sm text-foreground-secondary">
            {interpolate(t.footer.copyright, { year: new Date().getFullYear().toString() })}
          </div>
          <div className="flex gap-4">
            <a href={`${marketingUrl}/privacybeleid`} className="text-sm text-foreground-secondary transition-colors hover:text-foreground">
              {t.footer.privacy}
            </a>
            <a href={`${marketingUrl}/algemene-voorwaarden`} className="text-sm text-foreground-secondary transition-colors hover:text-foreground">
              {t.footer.terms}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
