'use client'

import { useEffect } from 'react'
import { t } from '@/lib/i18n'
import { Button } from '@repo/ui'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log error to monitoring service (e.g., Sentry)
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h1 className="text-4xl font-bold text-foreground">{t.errors.serverError.title}</h1>
      <p className="mt-4 text-xl text-foreground-secondary">{t.errors.serverError.heading}</p>
      <p className="mt-2 text-foreground-muted">
        {t.errors.serverError.message}
      </p>
      <div className="mt-8">
        <Button
          variant="primary"
          size="medium"
          onClick={reset}
        >
          {t.common.tryAgain}
        </Button>
      </div>
    </div>
  )
}
