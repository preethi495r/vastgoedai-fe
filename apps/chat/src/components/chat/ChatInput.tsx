import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import { HiPaperAirplane } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { DataSourceSelector } from './DataSourceSelector'

interface ChatInputProps {
  onSend: (message: string) => void
  isStreaming?: boolean
  placeholder?: string
  disabled?: boolean
  /** When true, allows sending even with empty text */
  allowEmptySend?: boolean
  /** Change this to clear the input (e.g., increment on new chat) */
  resetKey?: number
  /** Currently selected data sources */
  selectedSources?: string[]
  /** Callback when data source selection changes */
  onSourcesChange?: (sources: string[]) => void
  /** Optional category tray rendered to the left of the input box */
  categoryTray?: React.ReactNode
  /** Onboarding callout rendered next to the input box */
  sendCallout?: React.ReactNode
}

/**
 * Chat input textarea with send button
 * Supports Enter to send, Shift+Enter for new line
 */
export function ChatInput({
  onSend,
  isStreaming = false,
  placeholder = t.chat.input.placeholderDefault,
  disabled = false,
  allowEmptySend = false,
  resetKey = 0,
  selectedSources = [],
  onSourcesChange,
  categoryTray,
  sendCallout,
}: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`
    }
  }, [value])

  // Clear input when resetKey changes
  useEffect(() => {
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }, [resetKey])

  // Focus on mount
  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  const handleSubmit = () => {
    const trimmed = value.trim()
    const canSubmitNow = !isStreaming && !disabled && (trimmed.length > 0 || allowEmptySend)

    if (canSubmitNow) {
      onSend(trimmed)
      setValue('')
      // Reset height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  // Can send if: not streaming, not disabled, and (has text OR allowEmptySend)
  const canSend = !isStreaming && !disabled && (value.trim().length > 0 || allowEmptySend)

  return (
    <div className="border-t border-border bg-background px-4 py-4">
      <div className="max-w-3xl mx-auto">
        {/* Category tray - inline above input on small screens, left of input on xl+ */}
        {categoryTray && (
          <div className="xl:hidden mb-2">
            {categoryTray}
          </div>
        )}
        {/* Send callout - above input on mobile */}
        {sendCallout && (
          <div className="sm:hidden mb-2">
            {sendCallout}
          </div>
        )}
        <div className="relative flex items-end gap-2 bg-background-white border border-border rounded-2xl px-4 py-3 focus-within:border-accent-blue focus-within:ring-1 focus-within:ring-accent-blue">
          {categoryTray && (
            <div className="hidden xl:block absolute right-full top-1/2 -translate-y-1/2 mr-3">
              {categoryTray}
            </div>
          )}
          {sendCallout && (
            <div className="hidden sm:block absolute left-full top-1/2 -translate-y-1/2 ml-3">
              {sendCallout}
            </div>
          )}
          {/* Plus icon - data source selector */}
          {onSourcesChange && (
            <DataSourceSelector
              selectedSources={selectedSources}
              onSourcesChange={onSourcesChange}
            />
          )}

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled || isStreaming}
            rows={1}
            className="
              flex-1 resize-none bg-transparent text-foreground placeholder-foreground-muted
              outline-none text-sm leading-relaxed
              disabled:opacity-50 disabled:cursor-not-allowed
              max-h-[200px]
            "
          />

          {/* Send button */}
          <button
            onClick={handleSubmit}
            disabled={!canSend}
            className={`
              flex-shrink-0 w-9 h-9 rounded-full
              flex items-center justify-center
              transition-all duration-200
              ${canSend
                ? 'bg-[#ff9b20] hover:bg-[#ff9b20]/90 hover:scale-105'
                : 'bg-foreground-muted/30 cursor-not-allowed'
              }
            `}
            aria-label={t.chat.input.sendMessage}
          >
            <HiPaperAirplane
              className={`w-4 h-4 rotate-90 ${canSend ? 'text-white' : 'text-foreground-muted'}`}
            />
          </button>
        </div>

        {/* Helper text */}
        <div className="mt-2 text-xs text-center text-foreground-muted">
          <span className="hidden sm:inline">{t.chat.input.helperDesktop}</span>
          <span className="sm:hidden">{t.chat.input.helperMobile}</span>
        </div>
      </div>
    </div>
  )
}
