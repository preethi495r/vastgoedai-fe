import { HiLightBulb, HiX } from 'react-icons/hi'

interface OnboardingCalloutProps {
  title: string
  body: string
  ctaLabel?: string
  onCta?: () => void
  onDismiss: () => void
  dismissLabel: string
}

export function OnboardingCallout({
  title,
  body,
  ctaLabel,
  onCta,
  onDismiss,
  dismissLabel,
}: OnboardingCalloutProps) {
  return (
    <div className="relative flex gap-4 p-5 rounded-xl border border-accent-blue/20 bg-accent-blue/5 animate-in">
      <div className="shrink-0 w-9 h-9 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue">
        <HiLightBulb className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground mb-1">{title}</p>
        <p className="text-sm text-foreground-secondary leading-relaxed">{body}</p>

        {ctaLabel && onCta && (
          <button
            onClick={onCta}
            className="mt-3 inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-accent-blue text-white hover:opacity-90 transition-opacity"
          >
            {ctaLabel}
          </button>
        )}
      </div>

      <button
        onClick={onDismiss}
        aria-label={dismissLabel}
        className="shrink-0 self-start p-1 rounded-md text-foreground-muted hover:text-foreground hover:bg-background-alt transition-colors"
      >
        <HiX className="w-4 h-4" />
      </button>
    </div>
  )
}
