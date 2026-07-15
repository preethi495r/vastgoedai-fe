import { HiLightBulb, HiX } from 'react-icons/hi'
import { t } from '@/lib/i18n'

type ArrowPlacement = 'left' | 'right' | 'top' | 'bottom' | 'none'
type Size = 'sm' | 'md' | 'lg'

interface StepCalloutProps {
  title: string
  body: string
  onDismiss: () => void
  /** Width variant. sm=208px, md=320px, lg=full. Full-width on mobile, configured size at xl+. Default: 'md' */
  size?: Size
  /** Which edge of the card the pointer arrow appears on. Side arrows (left/right/top) show at xl+
   *  only; bottom arrow always shows. Suppressed for lg. Default: 'left' */
  arrow?: ArrowPlacement
  /** Icon rendered in the circular badge. Defaults to a lightbulb. */
  icon?: React.ReactNode
}

const sizeClasses: Record<Size, string> = {
  sm: 'w-full sm:w-52',
  md: 'w-full sm:w-80',
  lg: 'w-full',
}

const ARROW_COLOR = 'rgba(92, 139, 158, 0.3)'

function Arrow({ placement }: { placement: ArrowPlacement }) {
  if (placement === 'none') return null

  const base: React.CSSProperties = { width: 0, height: 0 }

  const configs: Record<Exclude<ArrowPlacement, 'none'>, { wrapperClass: string; style: React.CSSProperties }> = {
    // Callout is to the RIGHT of the element — arrow on the left edge, pointing left
    left: {
      wrapperClass: 'hidden sm:block absolute top-1/2 -translate-y-1/2 right-full',
      style: {
        ...base,
        borderTop: '6px solid transparent',
        borderBottom: '6px solid transparent',
        borderRight: `7px solid ${ARROW_COLOR}`,
      },
    },
    // Callout is to the LEFT of the element — arrow on the right edge, pointing right
    right: {
      wrapperClass: 'hidden sm:block absolute top-1/2 -translate-y-1/2 left-full',
      style: {
        ...base,
        borderTop: '6px solid transparent',
        borderBottom: '6px solid transparent',
        borderLeft: `7px solid ${ARROW_COLOR}`,
      },
    },
    // Callout is BELOW the element — arrow on the top edge, pointing up
    top: {
      wrapperClass: 'hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2',
      style: {
        ...base,
        borderLeft: '6px solid transparent',
        borderRight: '6px solid transparent',
        borderBottom: `7px solid ${ARROW_COLOR}`,
      },
    },
    // Callout is ABOVE the element — arrow on the bottom edge, pointing down
    bottom: {
      wrapperClass: 'absolute top-full right-6',
      style: {
        ...base,
        borderLeft: '6px solid transparent',
        borderRight: '6px solid transparent',
        borderTop: `7px solid ${ARROW_COLOR}`,
      },
    },
  }

  const { wrapperClass, style } = configs[placement]
  return <div className={wrapperClass} style={style} />
}

export function StepCallout({
  title,
  body,
  onDismiss,
  size = 'md',
  arrow = 'left',
  icon,
}: StepCalloutProps) {
  const effectiveArrow = size === 'lg' ? 'none' : arrow

  return (
    <div className={`relative ${sizeClasses[size]}`}>
      <Arrow placement={effectiveArrow} />
      <div className="flex gap-2.5 p-3 rounded-xl border border-accent-blue/20 bg-accent-blue/5 animate-in">
        <div className="shrink-0 w-7 h-7 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue">
          {icon ?? <HiLightBulb className="w-4 h-4" />}
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          <p className="text-xs font-semibold text-foreground mb-0.5 leading-snug">{title}</p>
          <p className="text-xs text-foreground-secondary leading-relaxed">{body}</p>
        </div>
        <button
          onClick={onDismiss}
          aria-label={t.onboarding.chat.skip}
          className="shrink-0 self-start p-1 -mr-1 -mt-0.5 rounded-md text-foreground-muted hover:text-foreground hover:bg-background-alt transition-colors"
        >
          <HiX className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
