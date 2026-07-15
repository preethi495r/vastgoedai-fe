import { useState, useEffect } from 'react'
import {
  MdAddHome,
  MdOtherHouses,
  MdRoofing,
  MdPool,
  MdStairs,
  MdEnergySavingsLeaf,
  MdElderly,
  MdYard,
  MdCallSplit,
} from 'react-icons/md'
import { t, interpolate } from '@/lib/i18n'
import { getReportCosts } from '@/services'
import { useAuth } from '@/hooks'
import type { ReportCostsMap } from '@/types'
import { AddressAutocomplete } from './AddressAutocomplete'
import type { AddressDetails } from '@/services/pdokService'

interface ReportCategory {
  id: string
  title: string
  icon: React.ReactNode
  comingSoon?: boolean
}

const categories: ReportCategory[] = [
  { id: 'woning-splitsen', title: 'Woning Splitsen', icon: <MdCallSplit className="w-7 h-7" /> },
  { id: 'kelder', title: 'Kelder', icon: <MdStairs className="w-7 h-7" /> },
  { id: 'zwembad', title: 'Zwembad', icon: <MdPool className="w-7 h-7" /> },
  { id: 'uitbouw', title: 'Uitbouw', icon: <MdAddHome className="w-7 h-7" /> },
  { id: 'bijgebouw', title: 'Bijgebouw', icon: <MdOtherHouses className="w-7 h-7" /> },
  { id: 'dakkapel', title: 'Dakkapel', icon: <MdRoofing className="w-7 h-7" /> },
  { id: 'verzorginghuis', title: 'Verzorginghuis', icon: <MdElderly className="w-7 h-7" />, comingSoon: true },
  { id: 'serre', title: 'Serre', icon: <MdYard className="w-7 h-7" />, comingSoon: true },
  { id: 'energiesubsidie', title: 'Energiesubsidie', icon: <MdEnergySavingsLeaf className="w-7 h-7" />, comingSoon: true },
]

interface ReportSelectorProps {
  onSelectionChange: (selection: {
    categories: string[]
    postcode: string
    huisnummer: string
    weergavenaam?: string
  }) => void
  /** When true, disables only the address field */
  addressDisabled?: boolean
  /** When true, dims the category grid (use bottom tray instead) */
  categoriesDisabled?: boolean
  initialSelection?: {
    categories: string[]
    postcode: string
    huisnummer: string
    weergavenaam?: string
  }
  onReportCostsLoaded?: (costs: ReportCostsMap) => void
  /** Onboarding callout rendered next to the address input */
  addressCallout?: React.ReactNode
  /** Onboarding callout rendered next to the category grid */
  categoryCallout?: React.ReactNode
}

export function ReportSelector({
  onSelectionChange,
  addressDisabled = false,
  categoriesDisabled = false,
  initialSelection,
  onReportCostsLoaded,
  addressCallout,
  categoryCallout,
}: ReportSelectorProps) {
  const { user } = useAuth()
  const showEur = user ? !user.can_chat : false
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialSelection?.categories || []
  )
  const [postcode, setPostcode] = useState(initialSelection?.postcode || '')
  const [huisnummer, setHuisnummer] = useState(initialSelection?.huisnummer || '')
  const [weergavenaam, setWeergavenaam] = useState(initialSelection?.weergavenaam || '')
  const [reportCosts, setReportCosts] = useState<ReportCostsMap>({})

  // Fetch report costs on mount
  useEffect(() => {
    let cancelled = false

    getReportCosts()
      .then((response) => {
        if (!cancelled && response.success && response.data) {
          setReportCosts(response.data)
          onReportCostsLoaded?.(response.data)
        }
      })
      .catch(() => {})

    return () => { cancelled = true }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const getCost = (categoryId: string) => reportCosts[categoryId]?.credit_cost

  const totalCost = selectedCategories.reduce(
    (sum, id) => sum + (getCost(id) || 0), 0
  )

  // Sync with initialSelection when it changes (e.g., on new chat)
  useEffect(() => {
    setSelectedCategories(initialSelection?.categories || [])
    setPostcode(initialSelection?.postcode || '')
    setHuisnummer(initialSelection?.huisnummer || '')
    setWeergavenaam(initialSelection?.weergavenaam || '')
  }, [initialSelection])

  const toggleCategory = (categoryId: string) => {

    const newSelection = selectedCategories.includes(categoryId)
      ? selectedCategories.filter((id) => id !== categoryId)
      : [...selectedCategories, categoryId]

    setSelectedCategories(newSelection)
    onSelectionChange({
      categories: newSelection,
      postcode,
      huisnummer,
      weergavenaam: weergavenaam || undefined,
    })
  }

  const handleAddressSelect = (addr: AddressDetails) => {
    setPostcode(addr.postcode)
    setHuisnummer(addr.huisnummer)
    setWeergavenaam(addr.weergavenaam)
    onSelectionChange({
      categories: selectedCategories,
      postcode: addr.postcode,
      huisnummer: addr.huisnummer,
      weergavenaam: addr.weergavenaam,
    })
  }

  const handleAddressClear = () => {
    setPostcode('')
    setHuisnummer('')
    setWeergavenaam('')
    onSelectionChange({
      categories: selectedCategories,
      postcode: '',
      huisnummer: '',
    })
  }

  // Restore display: prefer the canonical PDOK weergavenaam; fall back to
  // "<postcode> <huisnummer>" for legacy conversations created before PDOK.
  const initialDisplay = weergavenaam || (postcode && huisnummer ? `${postcode} ${huisnummer}` : '')

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Heading */}
      <h2 className="text-2xl font-heading font-medium text-foreground text-center mb-8">
        {t.chat.reportSelector.heading}
      </h2>

      {/* Address Input */}
      <div className="relative mb-8">
        <AddressAutocomplete
          initialDisplay={initialDisplay}
          disabled={addressDisabled}
          onSelect={handleAddressSelect}
          onClear={handleAddressClear}
        />
        {addressCallout && (
          <>
            <div className="hidden sm:block absolute left-full top-1/2 -translate-y-1/2 ml-4">
              {addressCallout}
            </div>
            <div className="sm:hidden mt-3">
              {addressCallout}
            </div>
          </>
        )}
      </div>

      {/* Category Grid */}
      <div className="relative mb-8">
        <div className={`grid grid-cols-3 gap-3 sm:gap-4 ${categoriesDisabled ? 'opacity-40 pointer-events-none' : ''}`}>
          {categories.map((category) => {
            const isSelected = selectedCategories.includes(category.id)
            const isComingSoon = category.comingSoon
            return (
              <button
                key={category.id}
                onClick={() => !isComingSoon && toggleCategory(category.id)}
                disabled={isComingSoon}
                className={`
                  relative flex flex-col items-center justify-center gap-3 p-5 rounded-2xl
                  border transition-all duration-200
                  ${isComingSoon
                    ? 'cursor-not-allowed opacity-50 border-border bg-background-white'
                    : isSelected
                    ? 'cursor-pointer border-[#ff9b20]/30 bg-[#ff9b20]/5 shadow-md'
                    : 'cursor-pointer border-border bg-background-white shadow-sm hover:shadow-md hover:-translate-y-0.5'
                  }
                `}
              >
                {/* Coming-soon badge OR credit cost badge */}
                {isComingSoon ? (
                  <span className="absolute top-2 right-2 text-[10px] font-medium text-foreground-muted bg-background-alt rounded-full px-1.5 py-0.5">
                    Binnenkort
                  </span>
                ) : (
                  getCost(category.id) && (
                    <span className="absolute top-2 right-2 text-[10px] font-medium text-foreground-muted bg-background-alt rounded-full px-1.5 py-0.5">
                      {showEur ? `€${getCost(category.id)}` : `${getCost(category.id)} ${t.payment.cr}`}
                    </span>
                  )
                )}

                {/* Icon with circular background */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  isSelected && !isComingSoon
                    ? 'bg-[#ff9b20]/15 text-[#ff9b20]'
                    : 'bg-background-alt text-foreground-secondary'
                }`}>
                  {category.icon}
                </div>

                {/* Title */}
                <span className="text-xs font-medium text-center leading-tight text-foreground">
                  {category.title}
                </span>
              </button>
            )
          })}
        </div>
        {categoryCallout && (
          <>
            <div className="hidden sm:block absolute left-full top-1/2 -translate-y-1/2 ml-4">
              {categoryCallout}
            </div>
            <div className="sm:hidden mt-3">
              {categoryCallout}
            </div>
          </>
        )}
      </div>

      {/* Total cost display */}
      {selectedCategories.length > 0 && totalCost > 0 && (
        <p className="text-sm text-foreground-secondary text-center mt-2 mb-4">
          {showEur
            ? interpolate(t.payment.reportCost, { amount: `€${totalCost}` })
            : interpolate(t.payment.reportCost, { amount: String(totalCost) })
          }
        </p>
      )}

      {/* Helper text */}
      <p className="text-xs text-foreground-muted text-center">
        {t.chat.reportSelector.helperText}
      </p>
    </div>
  )
}

// Export categories for use in messages
export { categories }
export type { ReportCategory }
