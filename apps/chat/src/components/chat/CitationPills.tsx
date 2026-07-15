import { useState, useRef, useEffect, useCallback, forwardRef } from 'react'
import type { Citation } from '@/types/chat'
import { t, interpolate } from '@/lib/i18n'

const DATA_SOURCE_LOGOS: Record<string, string> = {
  omgevingsloket: '/assets/images/logos/omgevingsloket-logo.png',
  ruimtelijke: '/assets/images/logos/omgevingsloket-logo.png',
  overheid: '/assets/images/logos/overheid-logo.png',
  pdok: '/assets/images/logos/pdok-logo.png',
  kadaster: '/assets/images/logos/kadaster-logo.png',
}

const DATA_SOURCE_LABELS: Record<string, string> = {
  omgevingsloket: 'Omgevingsloket',
  ruimtelijke: 'Ruimtelijkeplannen',
  overheid: 'Overheid.nl',
  pdok: 'PDOK',
  kadaster: 'Kadaster',
}

const MAX_VISIBLE_PILLS = 3

interface CitationPillsProps {
  citations?: Citation[]
}

export function CitationPills({ citations }: CitationPillsProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)

  if (!citations || citations.length === 0) return null

  const uniqueCitations = citations.filter(
    (citation, i, arr) => arr.findIndex(c => c.chunkId === citation.chunkId) === i
  )
  const visibleCitations = showAll ? uniqueCitations : uniqueCitations.slice(0, MAX_VISIBLE_PILLS)
  const remainingCount = uniqueCitations.length - MAX_VISIBLE_PILLS

  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {visibleCitations.map((citation, index) => (
        <CitationPill
          key={citation.chunkId}
          citation={citation}
          index={index}
          isExpanded={expandedIndex === index}
          onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
          onClose={() => setExpandedIndex(null)}
        />
      ))}
      {!showAll && remainingCount > 0 && (
        <MorePill count={remainingCount} onClick={() => setShowAll(true)} />
      )}
    </div>
  )
}

interface CitationPopoverProps {
  citation: Citation
  logo: string
  sourceLabel: string
  onMouseEnter: () => void
  onMouseLeave: () => void
}

const CitationPopover = forwardRef<HTMLDivElement, CitationPopoverProps>(
  function CitationPopover({ citation, logo, sourceLabel, onMouseEnter, onMouseLeave }, ref) {
    const innerRef = useRef<HTMLDivElement>(null)
    const [position, setPosition] = useState<'above' | 'below'>('above')

    useEffect(() => {
      const el = innerRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      if (rect.top < 10) {
        setPosition('below')
      }
    }, [])

    const positionClasses = position === 'above'
      ? 'bottom-full mb-2'
      : 'top-full mt-2'

    return (
      <div
        ref={(node) => {
          (innerRef as React.MutableRefObject<HTMLDivElement | null>).current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
        }}
        className={`absolute left-0 z-50 ${positionClasses} min-w-80 max-w-md p-4 rounded-xl border border-border bg-background-white shadow-lg citation-popover-open`}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {/* Document name as card title */}
        <div className="text-sm font-semibold text-foreground mb-2 leading-snug">
          {citation.documentName}
        </div>

        {/* Section name */}
        {citation.sectionName && (
          <div className="text-xs text-foreground-muted mb-2">
            {citation.sectionName}
          </div>
        )}

        {/* Full cited text */}
        {citation.citedText && (
          <div className="text-sm text-foreground-muted leading-relaxed mb-3">
            &ldquo;{citation.citedText}&rdquo;
          </div>
        )}

        {/* Footer: source logo + label and link */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5">
            <img
              src={logo}
              alt={sourceLabel}
              className="w-4 h-4 rounded-sm object-contain"
            />
            <span className="text-xs text-foreground-muted">{sourceLabel}</span>
          </div>

          {citation.documentUrl && (
            <a
              href={citation.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-accent-blue hover:underline"
            >
              {t.chat.citations.viewSource}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
      </div>
    )
  }
)

interface CitationPillProps {
  citation: Citation
  index: number
  isExpanded: boolean
  onToggle: () => void
  onClose: () => void
}

function CitationPill({ citation, isExpanded, onToggle, onClose }: CitationPillProps) {
  const pillRef = useRef<HTMLDivElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const logo = DATA_SOURCE_LOGOS[citation.dataSource] || DATA_SOURCE_LOGOS.overheid
  const sourceLabel = DATA_SOURCE_LABELS[citation.dataSource] || citation.dataSource

  const clearHideTimeout = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
      hideTimeoutRef.current = null
    }
  }, [])

  const scheduleHide = useCallback(() => {
    clearHideTimeout()
    hideTimeoutRef.current = setTimeout(() => {
      onClose()
    }, 150)
  }, [clearHideTimeout, onClose])

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div className="relative" ref={pillRef}>
      <button
        type="button"
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border bg-background-white hover:border-accent-blue hover:shadow-sm transition-all cursor-pointer"
        onMouseEnter={() => {
          clearHideTimeout()
          onToggle()
        }}
        onMouseLeave={scheduleHide}
        onClick={onToggle}
      >
        <img
          src={logo}
          alt={sourceLabel}
          className="w-4 h-4 rounded-sm object-contain flex-shrink-0"
        />
        <span className="text-xs text-foreground-muted max-w-[180px] truncate">
          {citation.documentName}
        </span>
      </button>

      {isExpanded && (
        <CitationPopover
          ref={popoverRef}
          citation={citation}
          logo={logo}
          sourceLabel={sourceLabel}
          onMouseEnter={clearHideTimeout}
          onMouseLeave={scheduleHide}
        />
      )}
    </div>
  )
}

interface MorePillProps {
  count: number
  onClick: () => void
}

function MorePill({ count, onClick }: MorePillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center px-2.5 py-1 rounded-full border border-border bg-background-white hover:border-accent-blue hover:shadow-sm transition-all cursor-pointer text-xs text-foreground-muted"
    >
      {interpolate(t.chat.citations.more, { count })}
    </button>
  )
}
