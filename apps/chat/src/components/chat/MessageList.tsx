import { Component, useEffect, useRef, useCallback } from 'react'
import { HiSparkles } from 'react-icons/hi'
import type { Message, Artifact, StreamErrorCode } from '@/types/chat'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'
import { ProgressIndicator } from './ProgressIndicator'

/**
 * Error boundary to capture the exact component stack when removeChild errors occur.
 * Logs the full component stack to the browser console, then re-throws so the
 * app-level error boundary can show the error page.
 *
 * DIAGNOSTIC — remove once the root cause is identified and fixed.
 */
interface MessageErrorBoundaryProps {
  children: React.ReactNode
  messageId: string
}

interface MessageErrorBoundaryState {
  hasError: boolean
}

class MessageErrorBoundary extends Component<MessageErrorBoundaryProps, MessageErrorBoundaryState> {
  constructor(props: MessageErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): MessageErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(
      `[MessageErrorBoundary] Crash in message "${this.props.messageId}"`,
      '\n\nError:', error.message,
      '\n\nComponent stack:', errorInfo.componentStack,
      '\n\nFull error:', error,
    )
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 border border-red-300 bg-red-50 rounded-lg text-sm text-red-700">
          <strong>Render error in message {this.props.messageId}</strong>
          <p className="mt-1">Check browser console for the component stack trace.</p>
        </div>
      )
    }
    return this.props.children
  }
}

interface MessageListProps {
  messages: Message[]
  onArtifactClick?: (artifact: Artifact) => void
  /** Forwarded to MessageBubble for the error banner action button. */
  onErrorAction?: (code: StreamErrorCode) => void
}

/**
 * Scrollable list of chat messages.
 * All streaming state is embedded in the messages themselves (single source of truth).
 * A message with status === 'streaming' renders its progress/typing/text inline.
 */
export function MessageList({
  messages,
  onArtifactClick,
  onErrorAction,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Debounced smooth scroll to prevent animation conflicts during rapid updates
  const scrollToBottom = useCallback((immediate = false) => {
    if (!bottomRef.current) return

    // Clear any pending scroll
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }

    if (immediate) {
      // Immediate scroll (no animation) - used during text streaming
      bottomRef.current.scrollIntoView({ behavior: 'auto' })
    } else {
      // Debounced smooth scroll - wait for updates to settle
      scrollTimeoutRef.current = setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    }
  }, [])

  // Auto-scroll when messages change (new messages, streaming content updates)
  useEffect(() => {
    const lastMessage = messages[messages.length - 1]
    const isTextStreaming =
      lastMessage?.status === 'streaming' && lastMessage.content.length > 0
    // Use immediate scroll during text streaming for responsiveness,
    // debounced smooth scroll for new messages and progress updates
    scrollToBottom(isTextStreaming)
  }, [messages, scrollToBottom])

  // Cleanup: clear timeout on unmount
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="px-4 py-6"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => {
          const isStreamingMsg = message.status === 'streaming'
          const hasText = message.content.length > 0
          const hasProgress =
            message.progressSteps && message.progressSteps.length > 0

          // Streaming assistant messages: wrap in a stable <div> so the key
          // always maps to the same element type. Without this, swapping
          // between ProgressIndicator/TypingIndicator/MessageBubble for the
          // same key causes React removeChild errors during rapid updates.
          if (isStreamingMsg && message.role === 'assistant') {
            return (
              <MessageErrorBoundary key={message.id} messageId={message.id}>
                <div className="flex gap-4 justify-start">
                  {/* Single avatar for all phases */}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#ff9b20] flex items-center justify-center">
                    <HiSparkles className="w-4 h-4 text-white" />
                  </div>

                  <div className="flex-1">
                    {/* Phase 1: no text, no progress — typing dots */}
                    {!hasText && !hasProgress && <TypingIndicator />}

                    {/* Phase 2: progress — always rendered when steps exist, collapses when text arrives */}
                    {hasProgress && (
                      <ProgressIndicator steps={message.progressSteps!} collapsed={hasText} />
                    )}

                    {/* Phase 3: text arrived — message content (no avatar, parent provides it) */}
                    {hasText && (
                      <MessageBubble
                        message={message}
                        onArtifactClick={onArtifactClick}
                        onErrorAction={onErrorAction}
                        hideAvatar
                      />
                    )}
                  </div>
                </div>
              </MessageErrorBoundary>
            )
          }

          // Non-streaming assistant messages with progress: single avatar at parent level
          if (message.role === 'assistant' && hasProgress) {
            return (
              <MessageErrorBoundary key={message.id} messageId={message.id}>
                <div className="flex gap-4 justify-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#ff9b20] flex items-center justify-center">
                    <HiSparkles className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <ProgressIndicator steps={message.progressSteps!} collapsed />
                    <MessageBubble
                      message={message}
                      onArtifactClick={onArtifactClick}
                      onErrorAction={onErrorAction}
                      hideAvatar
                    />
                  </div>
                </div>
              </MessageErrorBoundary>
            )
          }

          // All other messages (user, assistant without progress)
          return (
            <MessageErrorBoundary key={message.id} messageId={message.id}>
              <MessageBubble
                message={message}
                onArtifactClick={onArtifactClick}
                onErrorAction={onErrorAction}
              />
            </MessageErrorBoundary>
          )
        })}

        {/* Scroll anchor */}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
