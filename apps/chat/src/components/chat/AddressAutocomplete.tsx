import { useState, useRef, useEffect, useCallback } from 'react'
import { HiSearch, HiX } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { suggestAddresses, lookupAddress, type AddressSuggestion, type AddressDetails } from '@/services/pdokService'

interface AddressAutocompleteProps {
  /** Display value to show on mount — used to restore previously selected addresses. */
  initialDisplay?: string
  disabled?: boolean
  /** Fires when the user picks a suggestion and PDOK lookup succeeds. */
  onSelect: (addr: AddressDetails) => void
  /** Fires when the user edits the input after a previous selection (clear stale state). */
  onClear: () => void
}

const DEBOUNCE_MS = 200
const MIN_QUERY_LENGTH = 3

/**
 * Single-field address input with PDOK Locatieserver autocomplete.
 *
 * Behavior:
 *   - Type ≥ 3 chars → debounced /suggest call with abort-on-keystroke.
 *   - Click / Enter on a suggestion → /lookup, then onSelect with normalized address.
 *   - Edit after selecting → onClear so callers don't keep stale postcode/huisnummer.
 *   - Keyboard: ArrowUp/Down to navigate, Enter to pick, Escape to close.
 */
export function AddressAutocomplete({
  initialDisplay = '',
  disabled = false,
  onSelect,
  onClear,
}: AddressAutocompleteProps) {
  const [query, setQuery] = useState(initialDisplay)
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const [isSelected, setIsSelected] = useState(initialDisplay.length > 0)

  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const suggestAbortRef = useRef<AbortController | null>(null)
  const lookupAbortRef = useRef<AbortController | null>(null)

  // Sync external initialDisplay changes (e.g., loadConversation switching the address)
  useEffect(() => {
    setQuery(initialDisplay)
    setIsSelected(initialDisplay.length > 0)
    setSuggestions([])
    setIsOpen(false)
  }, [initialDisplay])

  // Click outside closes the dropdown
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

  // Cleanup pending requests on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      suggestAbortRef.current?.abort()
      lookupAbortRef.current?.abort()
    }
  }, [])

  const fetchSuggestions = useCallback(async (q: string) => {
    suggestAbortRef.current?.abort()
    const controller = new AbortController()
    suggestAbortRef.current = controller

    setIsLoading(true)
    setError('')
    try {
      const results = await suggestAddresses(q, controller.signal)
      if (controller.signal.aborted) return
      setSuggestions(results)
      setActiveIndex(results.length > 0 ? 0 : -1)
      setIsOpen(true)
    } catch (e) {
      if (controller.signal.aborted) return
      // Suggest failures stay silent — the user can keep typing.
      setSuggestions([])
      setActiveIndex(-1)
      setIsOpen(false)
      console.error('PDOK suggest failed:', e)
    } finally {
      if (!controller.signal.aborted) setIsLoading(false)
    }
  }, [])

  const handleQueryChange = (value: string) => {
    setQuery(value)

    // First edit after a previous selection invalidates that selection.
    if (isSelected) {
      setIsSelected(false)
      onClear()
    }

    // Cancel any in-flight lookup so a slow response can't overwrite the new query.
    lookupAbortRef.current?.abort()

    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (value.trim().length < MIN_QUERY_LENGTH) {
      suggestAbortRef.current?.abort()
      setSuggestions([])
      setIsOpen(false)
      setIsLoading(false)
      setError('')
      return
    }

    debounceRef.current = setTimeout(() => {
      fetchSuggestions(value)
    }, DEBOUNCE_MS)
  }

  const handlePickSuggestion = useCallback(async (s: AddressSuggestion) => {
    lookupAbortRef.current?.abort()
    const controller = new AbortController()
    lookupAbortRef.current = controller

    setIsLoading(true)
    setError('')
    try {
      const details = await lookupAddress(s.id, controller.signal)
      if (controller.signal.aborted) return
      setQuery(details.weergavenaam)
      setIsSelected(true)
      setIsOpen(false)
      setSuggestions([])
      onSelect(details)
    } catch (e) {
      if (controller.signal.aborted) return
      setError(t.chat.reportSelector.addressError)
      console.error('PDOK lookup failed:', e)
    } finally {
      if (!controller.signal.aborted) setIsLoading(false)
    }
  }, [onSelect])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' && suggestions.length > 0) {
        setIsOpen(true)
        e.preventDefault()
      }
      return
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
        break
      case 'Enter':
        if (activeIndex >= 0 && activeIndex < suggestions.length) {
          e.preventDefault()
          handlePickSuggestion(suggestions[activeIndex])
        }
        break
      case 'Escape':
        e.preventDefault()
        setIsOpen(false)
        break
    }
  }

  const handleClear = () => {
    setQuery('')
    setSuggestions([])
    setIsOpen(false)
    setError('')
    if (isSelected) {
      setIsSelected(false)
      onClear()
    }
    inputRef.current?.focus()
  }

  const showDropdown = isOpen && !disabled

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor="address-autocomplete" className="block text-sm font-medium text-foreground mb-1">
        {t.chat.reportSelector.addressLabel}
      </label>

      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-foreground-muted pointer-events-none">
          <HiSearch className="w-4 h-4" />
        </span>

        <input
          ref={inputRef}
          id="address-autocomplete"
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true)
          }}
          disabled={disabled}
          autoComplete="off"
          placeholder={t.chat.reportSelector.addressPlaceholder}
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls="address-autocomplete-listbox"
          aria-activedescendant={activeIndex >= 0 ? `address-suggestion-${activeIndex}` : undefined}
          className={`
            w-full pl-9 pr-9 py-2.5 rounded-lg border bg-background-white
            text-foreground placeholder-foreground-muted
            outline-none transition-colors
            ${error ? 'border-red-500' : 'border-border focus:border-accent-blue'}
            ${disabled ? 'cursor-not-allowed opacity-60' : ''}
          `}
        />

        {query && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-foreground-muted hover:text-foreground cursor-pointer"
            aria-label={t.chat.reportSelector.addressClear}
          >
            <HiX className="w-4 h-4" />
          </button>
        )}
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}

      {showDropdown && (
        <ul
          id="address-autocomplete-listbox"
          role="listbox"
          className="absolute z-30 left-0 right-0 mt-1 max-h-72 overflow-y-auto rounded-lg border border-border bg-background-white shadow-lg"
        >
          {isLoading && suggestions.length === 0 && (
            <li className="px-4 py-2 text-sm text-foreground-muted">
              {t.chat.reportSelector.addressLoading}
            </li>
          )}

          {!isLoading && suggestions.length === 0 && !error && (
            <li className="px-4 py-2 text-sm text-foreground-muted">
              {t.chat.reportSelector.addressNoResults}
            </li>
          )}

          {suggestions.map((s, i) => (
            <li
              key={s.id}
              id={`address-suggestion-${i}`}
              role="option"
              aria-selected={i === activeIndex}
              onMouseDown={(e) => {
                // mousedown (not click) so the input doesn't blur first
                e.preventDefault()
                handlePickSuggestion(s)
              }}
              onMouseEnter={() => setActiveIndex(i)}
              className={`
                px-4 py-2 text-sm cursor-pointer
                ${i === activeIndex ? 'bg-background-alt text-foreground' : 'text-foreground hover:bg-background-alt'}
              `}
            >
              {s.weergavenaam}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
