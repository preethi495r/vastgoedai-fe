import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { HiX, HiDownload, HiClipboard } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import type { Artifact, PropertyContext } from '@/types/chat'
import { markdownToStyledHtml } from '@/utils/markdownToHtml'
import { chatService } from '@/services/chatService'

interface ArtifactPanelProps {
  artifact: Artifact | null
  isOpen: boolean
  onClose: () => void
  panelWidth?: number
  onWidthChange?: (width: number) => void
  conversationId?: string | null
  propertyContext?: PropertyContext | null
}

/**
 * Right panel / overlay for displaying artifacts (HTML reports)
 * Full screen overlay on mobile, side panel on desktop
 */
// Min and max width constraints
const MIN_WIDTH = 350
const MAX_WIDTH = 1200
const DEFAULT_WIDTH = 500

export function ArtifactPanel({
  artifact,
  isOpen,
  onClose,
  panelWidth = DEFAULT_WIDTH,
  onWidthChange,
  conversationId,
  propertyContext,
}: ArtifactPanelProps) {
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const startWidthRef = useRef(panelWidth)
  const [isDownloading, setIsDownloading] = useState(false)

  // Convert markdown to styled HTML for display
  const displayContent = useMemo(() => {
    if (!artifact?.content) return ''

    if (artifact.type === 'markdown') {
      return markdownToStyledHtml(artifact.content, artifact.title)
    }

    // For HTML or other types, return as-is
    return artifact.content
  }, [artifact?.content, artifact?.type, artifact?.title])

  // Handle mouse move during drag
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current || !onWidthChange) return

    // Calculate new width (dragging left increases width, right decreases)
    const deltaX = startXRef.current - e.clientX
    const newWidth = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startWidthRef.current + deltaX))

    onWidthChange(newWidth)
  }, [onWidthChange])

  // Handle mouse up to stop dragging
  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
  }, [])

  // Add/remove global mouse listeners
  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [handleMouseMove, handleMouseUp])

  // Handle drag start
  const handleDragStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    isDraggingRef.current = true
    startXRef.current = e.clientX
    startWidthRef.current = panelWidth
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }, [panelWidth])

  if (!isOpen || !artifact) {
    return null
  }

  /**
   * Build descriptive filename like: RenovationType_1181MJ_43-2.pdf
   * Matches backend format: title + postcode + house number (with additions/letters)
   */
  const buildFilename = (title: string): string => {
    // Extract renovation type from title (e.g., "Kelder - Warmelo 5, Amsterdam" -> "Kelder")
    // Fallback to full title if no dash found
    const dashIndex = title.indexOf(' - ')
    const renovationType = dashIndex > 0 ? title.substring(0, dashIndex).trim() : title.trim()
    const safeTitle = renovationType.replace(/\s+/g, '_') || 'Rapport'

    // Get postcode from property context (remove spaces)
    const postcode = propertyContext?.postcode?.replace(/\s+/g, '') || ''

    // Build full house number: "43" or "43A" or "43-2" or "43A-2"
    let fullHouseNumber = propertyContext?.house_number || ''
    if (fullHouseNumber) {
      // Add house letter if present (e.g., "43A")
      if (propertyContext?.house_letter) {
        fullHouseNumber += propertyContext.house_letter
      }
      // Add house number addition if present (e.g., "43-2" or "43A-2")
      if (propertyContext?.house_number_addition) {
        fullHouseNumber += `-${propertyContext.house_number_addition}`
      }
    }

    // Build filename: Title_Postcode_HouseNumber.pdf
    if (postcode && fullHouseNumber) {
      return `${safeTitle}_${postcode}_${fullHouseNumber}.pdf`
    }
    if (postcode) {
      return `${safeTitle}_${postcode}.pdf`
    }
    return `${safeTitle}.pdf`
  }

  const handleDownload = async () => {
    if (!artifact) return

    // If we have a conversationId and artifact.id, download PDF from backend
    if (conversationId && artifact.id) {
      setIsDownloading(true)
      try {
        const filename = buildFilename(artifact.title)
        await chatService.downloadReport(conversationId, artifact.id, filename)
      } catch (err) {
        console.error('PDF download failed, falling back to markdown:', err)
        // Fallback to client-side markdown download
        downloadAsMarkdown()
      } finally {
        setIsDownloading(false)
      }
      return
    }

    // Fallback: client-side markdown download (e.g., still streaming, no conversationId yet)
    downloadAsMarkdown()
  }

  const downloadAsMarkdown = () => {
    if (!artifact) return
    const blob = new Blob([artifact.content], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${artifact.title.replace(/\s+/g, '_')}.md`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleCopy = async () => {
    if (!artifact) return

    try {
      await navigator.clipboard.writeText(artifact.content)
      // Could add toast notification here
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="flex flex-col h-full bg-background relative">
      {/* Resize handle - only visible on desktop */}
      {onWidthChange && (
        <div
          onMouseDown={handleDragStart}
          className="hidden md:block absolute -left-3 top-0 bottom-0 w-6 cursor-col-resize z-50 group"
        >
          {/* Visual indicator line - centered in handle */}
          <div className="absolute left-[11px] top-0 bottom-0 w-[2px] bg-transparent group-hover:bg-accent-blue group-active:bg-accent-blue transition-colors" />
        </div>
      )}
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background-alt">
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-medium text-foreground truncate">
            {artifact.title}
          </h2>
          <p className="text-xs text-foreground-muted mt-0.5">
            {artifact.type === 'markdown' ? t.chat.artifact.report : artifact.type.toUpperCase()}
            {artifact.status === 'streaming' && (
              <span className="ml-2 text-accent-blue">{t.chat.artifact.loading}</span>
            )}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 ml-4">
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-white transition-colors"
            aria-label={t.chat.artifact.copy}
            title={artifact.type === 'markdown' ? t.chat.artifact.copyMarkdown : t.chat.artifact.copyHtml}
          >
            <HiClipboard className="w-5 h-5" />
          </button>
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-white transition-colors disabled:opacity-50"
            aria-label={t.chat.artifact.download}
            title={t.chat.artifact.downloadPdf}
          >
            <HiDownload className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-white transition-colors"
            aria-label={t.chat.artifact.close}
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Artifact content - iframe */}
      <div className="flex-1 overflow-hidden bg-white">
        {displayContent ? (
          <iframe
            srcDoc={displayContent}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            className="w-full h-full border-0"
            title={artifact.title}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-foreground-muted">{t.chat.artifact.loading}</div>
          </div>
        )}
      </div>

      {/* Footer with streaming indicator */}
      {artifact.status === 'streaming' && (
        <div className="px-4 py-2 border-t border-border bg-background-alt">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent-blue rounded-full animate-pulse" />
            <span className="text-xs text-foreground-muted">
              {t.chat.artifact.generating}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
