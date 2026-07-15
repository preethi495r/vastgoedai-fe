import Link from 'next/link'
import { site, urls } from '@/lib/site'
import { t } from '@/lib/i18n'
import { Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <h1 className="text-6xl font-bold text-foreground">{t.errors.notFound.title}</h1>
          <p className="mt-4 text-xl text-foreground-secondary">{t.errors.notFound.heading}</p>
          <p className="mt-2 text-foreground-muted">
            {t.errors.notFound.message}
          </p>
          <div className="mt-8">
            <Button
              variant="primary"
              size="medium"
              href={urls.home()}
              LinkComponent={Link}
            >
              {t.common.backToHome}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
