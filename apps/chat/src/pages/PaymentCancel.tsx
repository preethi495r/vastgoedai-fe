import { Link } from 'react-router-dom'
import { HiXCircle } from 'react-icons/hi'
import { Container } from '@/components/common'
import { t } from '@/lib/i18n'

export function PaymentCancel() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Container size="small">
        <div className="text-center">
          <HiXCircle className="mx-auto w-16 h-16 text-foreground-muted mb-4" />
          <h1 className="font-heading text-2xl font-medium text-foreground mb-2">
            {t.payment.cancel.title}
          </h1>
          <p className="text-foreground-secondary mb-6">
            {t.payment.cancel.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/dashboard?section=billing"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-105"
            >
              {t.payment.cancel.tryAgain}
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background-alt"
            >
              {t.payment.cancel.goToDashboard}
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
