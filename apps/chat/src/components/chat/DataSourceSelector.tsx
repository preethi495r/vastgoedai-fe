import { useState, useRef, useEffect } from 'react'
import { HiPlus, HiChevronRight, HiDatabase } from 'react-icons/hi'
import { t } from '@/lib/i18n'

const DATA_SOURCES = [
  { id: 'omgevingsloket', label: 'Omgevingsloket' },
  { id: 'bbl', label: 'BBL' },
  { id: 'lokale_regelgeving', label: 'Lokale Regelgeving' },
  { id: 'ruimtelijkeplannen', label: 'Ruimtelijkeplannen' },
] as const

interface DataSourceSelectorProps {
  selectedSources: string[]
  onSourcesChange: (sources: string[]) => void
}

/**
 * Plus icon button with popup menu for selecting data sources.
 * Main popup shows "Databronnen" item; sub-popup shows checkboxes.
 */
export function DataSourceSelector({
  selectedSources,
  onSourcesChange,
}: DataSourceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubOpen, setIsSubOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
        setIsSubOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setIsSubOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  function toggleSource(sourceId: string) {
    if (selectedSources.includes(sourceId)) {
      onSourcesChange(selectedSources.filter((s) => s !== sourceId))
    } else {
      onSourcesChange([...selectedSources, sourceId])
    }
  }

  function handlePlusClick() {
    setIsOpen((prev) => !prev)
    if (isOpen) setIsSubOpen(false)
  }

  function handleDataSourcesClick() {
    setIsSubOpen((prev) => !prev)
  }

  const selectedCount = selectedSources.length

  return (
    <div ref={containerRef} className="relative">
      {/* Plus icon button */}
      <button
        onClick={handlePlusClick}
        className="w-8 h-8 rounded-full border border-border flex items-center justify-center
                   text-foreground-muted hover:text-foreground hover:bg-background-white transition-colors"
        aria-label={t.chat.dataSources.options}
      >
        <HiPlus className="w-4 h-4" />
      </button>

      {/* Main popup - positioned above the button */}
      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-52 bg-background-white border border-border rounded-xl shadow-lg z-50">
          <button
            onClick={handleDataSourcesClick}
            onMouseEnter={() => setIsSubOpen(true)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-accent-light-gray transition-colors rounded-xl
              ${isSubOpen ? 'bg-accent-light-gray' : ''}`}
          >
            <HiDatabase className="w-4 h-4 text-foreground-muted" />
            <span className="flex-1 text-left">{t.chat.dataSources.label}</span>
            {selectedCount > 0 && (
              <span className="text-xs bg-[#ff9b20] text-white rounded-full w-5 h-5 flex items-center justify-center">
                {selectedCount}
              </span>
            )}
            <HiChevronRight className="w-4 h-4 text-foreground-muted" />
          </button>
        </div>
      )}

      {/* Sub-popup - data sources with checkboxes */}
      {isOpen && isSubOpen && (
        <div className="absolute bottom-full left-52 mb-2 ml-1 w-56 bg-background-white border border-border rounded-xl shadow-lg z-50">
          <div className="py-1">
            {DATA_SOURCES.map((source) => {
              const isChecked = selectedSources.includes(source.id)
              return (
                <button
                  key={source.id}
                  onClick={() => toggleSource(source.id)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-accent-light-gray transition-colors"
                >
                  <span>{source.label}</span>
                  <div
                    className={`w-4 h-4 rounded border-[1.5px] flex items-center justify-center flex-shrink-0 transition-colors
                      ${isChecked ? 'bg-[#ff9b20] border-[#ff9b20]' : 'border-foreground-muted/40'}`}
                  >
                    {isChecked && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
