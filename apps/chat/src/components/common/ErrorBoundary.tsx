import { Component, type ErrorInfo, type ReactNode } from 'react'
import { t } from '@/lib/i18n'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center px-4 py-16 text-center">
          <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
            {t.chat.errors.somethingWrong}
          </h2>
          <p className="mb-6 text-foreground-secondary">
            {t.chat.errors.couldNotLoad}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-primary px-6 py-3 text-primary-foreground transition-colors hover:bg-[#0a3d6b]"
          >
            {t.chat.errors.refreshPage}
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
