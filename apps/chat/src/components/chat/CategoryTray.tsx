import { useState, useRef, useEffect } from 'react'
import { HiChevronUp, HiChevronDown } from 'react-icons/hi'
import { t, interpolate } from '@/lib/i18n'
import { categories } from './ReportSelector'
import { useAuth } from '@/hooks'
import type { ReportCostsMap } from '@/types'

interface CategoryTrayProps {
  selectedCategories: string[]
  onCategoryToggle: (categoryId: string) => void
  reportCosts: ReportCostsMap
}

/**
 * Collapsible category selector that appears to the left of the chat input
 * after the first report. Opens upward as a compact checklist.
 */
export function CategoryTray({
  selectedCategories,
  onCategoryToggle,
  reportCosts,
}: CategoryTrayProps) {
  const { user } = useAuth()
  const showEur = user ? !user.can_chat : false
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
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
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const selectedCount = selectedCategories.length

  const getCost = (categoryId: string) => reportCosts[categoryId]?.credit_cost

  const totalCost = selectedCategories.reduce(
    (sum, id) => sum + (getCost(id) || 0), 0
  )

  return (
    <div ref={containerRef} className="relative flex-shrink-0">
      {/* Toggle button with header text */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
          isOpen || selectedCount > 0
            ? 'bg-[#ff9b20]/10 text-[#ff9b20] border border-[#ff9b20]/30'
            : 'bg-background-white border border-border text-foreground-secondary hover:text-foreground hover:border-foreground-muted'
        }`}
      >
        <span>{t.chat.categoryTray.header}</span>
        {selectedCount > 0 && (
          <span className="text-[10px] font-medium bg-[#ff9b20] text-white rounded-full w-4 h-4 flex items-center justify-center">
            {selectedCount}
          </span>
        )}
        {isOpen ? <HiChevronDown className="w-3.5 h-3.5" /> : <HiChevronUp className="w-3.5 h-3.5" />}
      </button>

      {/* Popup - opens upward */}
      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 w-56 bg-background-white border border-border rounded-xl shadow-lg z-50 py-1 max-h-[360px] overflow-y-auto">
          {categories.map((category) => {
            const isSelected = selectedCategories.includes(category.id)
            const cost = getCost(category.id)
            const isComingSoon = category.comingSoon
            return (
              <button
                key={category.id}
                onClick={() => !isComingSoon && onCategoryToggle(category.id)}
                disabled={isComingSoon}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                  isComingSoon
                    ? 'cursor-not-allowed opacity-60 text-foreground-muted'
                    : 'text-foreground hover:bg-accent-light-gray'
                }`}
              >
                {/* Checkbox */}
                <div
                  className={`w-4 h-4 rounded border-[1.5px] flex items-center justify-center flex-shrink-0 transition-colors ${
                    isSelected && !isComingSoon ? 'bg-[#ff9b20] border-[#ff9b20]' : 'border-foreground-muted/40'
                  }`}
                >
                  {isSelected && !isComingSoon && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>

                {/* Category name */}
                <span className="flex-1 text-left">{category.title}</span>

                {/* Coming-soon label OR credit cost */}
                {isComingSoon ? (
                  <span className="text-xs italic text-foreground-muted">Binnenkort</span>
                ) : (
                  cost && (
                    <span className="text-xs text-foreground-muted">
                      {showEur ? `€${cost}` : `${cost} ${t.payment.cr}`}
                    </span>
                  )
                )}
              </button>
            )
          })}
          {selectedCount > 0 && totalCost > 0 && (
            <div className="px-3 py-2 border-t border-border text-xs text-foreground-secondary text-center">
              {interpolate(t.payment.reportCost, {
                amount: showEur ? `€${totalCost}` : String(totalCost),
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
