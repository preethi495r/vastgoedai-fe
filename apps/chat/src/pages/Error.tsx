import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom'
import { t } from '@/lib/i18n'
import { Container } from '@/components/common'

export function ErrorPage() {
  const error = useRouteError()

  let errorMessage = t.chat.errors.unexpected

  if (isRouteErrorResponse(error)) {
    errorMessage = error.statusText || errorMessage
  } else if (error instanceof Error) {
    errorMessage = error.message
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Container size="small">
        <div className="text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground">
            {t.chat.errors.oops}
          </h1>
          <p className="mb-4 text-foreground-secondary">
            {t.chat.errors.somethingWrong}
          </p>
          <p className="mb-8 text-sm text-foreground-muted">
            {errorMessage}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={() => window.location.reload()}
              className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-[#0a3d6b]"
            >
              {t.chat.errors.tryAgain}
            </button>
            <Link
              to="/"
              className="rounded-full border-2 border-foreground px-6 py-3 font-medium text-foreground transition-colors hover:bg-foreground hover:text-foreground-light"
            >
              {t.chat.errors.backToHome}
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
