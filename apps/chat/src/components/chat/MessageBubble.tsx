import { memo, useEffect, useState } from 'react'
import { HiUser, HiSparkles, HiDocumentText, HiExclamationCircle } from 'react-icons/hi'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { t, interpolate } from '@/lib/i18n'
import type { Message, Artifact, StreamError, StreamErrorCode } from '@/types/chat'
import { CitationPills } from './CitationPills'
import { MessageFeedbackBar } from './MessageFeedbackBar'

interface MessageBubbleProps {
  message: Message
  onArtifactClick?: (artifact: Artifact) => void
  hideAvatar?: boolean
  /** Called when the user clicks the action button on an error banner. */
  onErrorAction?: (code: StreamErrorCode) => void
}

/**
 * Single message bubble (user or assistant).
 * Streaming state is derived from message.status (single source of truth).
 * Memoized to prevent completed messages from re-rendering during
 * streaming updates (progress events trigger setMessages which would
 * otherwise re-render all messages including ReactMarkdown).
 */
export const MessageBubble = memo(function MessageBubble({
  message,
  onArtifactClick,
  hideAvatar = false,
  onErrorAction,
}: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const isAssistant = message.role === 'assistant'
  const isStreaming = message.status === 'streaming'

  return (
    <div
      className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'} animate-in`}
    >
      {/* Avatar - Assistant only (hidden when parent provides it) */}
      {isAssistant && !hideAvatar && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#ff9b20] flex items-center justify-center">
          <HiSparkles className="w-4 h-4 text-white" />
        </div>
      )}

      {/* Message content */}
      <div
        className={`
          ${isUser
            ? 'max-w-[80%] md:max-w-[70%] bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3'
            : 'flex-1 min-w-0'
          }
        `}
      >
        {/* Text content */}
        {isUser ? (
          <div className="text-sm leading-relaxed whitespace-pre-wrap text-white">
            {message.content}
          </div>
        ) : (
          <>
            <div className="text-sm leading-relaxed text-foreground prose-chat">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
              {isStreaming && (
                <span className="inline-block w-2 h-4 ml-1 bg-[#ff9b20] animate-pulse" />
              )}
            </div>
            <CitationPills citations={message.citations} />
            {message.error && (
              <ErrorBanner
                error={message.error}
                onAction={onErrorAction}
              />
            )}
            {!isStreaming && !message.error && (
              <MessageFeedbackBar message={message} />
            )}
          </>
        )}

        {/* Artifacts */}
        {message.artifacts && message.artifacts.length > 0 && (
          <div className="mt-3 space-y-2">
            {message.artifacts.map((artifact) => (
              <ArtifactCard
                key={artifact.id}
                artifact={artifact}
                onClick={() => onArtifactClick?.(artifact)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Avatar - User only */}
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
          <HiUser className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  )
})

/**
 * Clickable artifact card within a message
 */
interface ArtifactCardProps {
  artifact: Artifact
  onClick?: () => void
}

function ArtifactCard({ artifact, onClick }: ArtifactCardProps) {
  return (
    <button
      onClick={onClick}
      className="
        w-full flex items-center gap-3 p-3
        bg-background-white border border-border rounded-lg
        hover:border-[#ff9b20] hover:shadow-sm
        transition-all text-left
      "
    >
      {/* Icon */}
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#ff9b20]/10 flex items-center justify-center">
        <HiDocumentText className="w-5 h-5 text-[#ff9b20]" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-foreground truncate">
          {artifact.title}
        </div>
        <div className="text-xs text-foreground-muted">
          {artifact.status === 'streaming' ? (
            <span className="text-[#ff9b20]">{t.chat.artifact.generatingShort}</span>
          ) : (
            t.chat.artifact.clickToView
          )}
        </div>
      </div>

      {/* Arrow */}
      <div className="flex-shrink-0 text-foreground-muted">
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </button>
  )
}

interface ErrorBannerProps {
  error: StreamError
  onAction?: (code: StreamErrorCode) => void
}

interface ErrorAction {
  /** Action button label (rendered when present and the action is enabled). */
  label: string
}

function getErrorMessage(error: StreamError): string {
  // For codes where the backend's message carries useful specifics
  // (e.g., "Je hebt 89 credits nodig, maar je hebt er 12."), prefer it
  // over the static i18n string. Per BACKEND_STREAMING_ERROR_CONTRACT.md
  // §8 the backend always returns NL.
  const preferBackendMessage =
    error.code === 'INSUFFICIENT_CREDITS' ||
    error.code === 'INVALID_INPUT' ||
    error.code === 'RATE_LIMITED'
  if (preferBackendMessage && error.message) {
    return error.message
  }
  switch (error.code) {
    case 'UNAUTHORIZED': return t.chat.streamErrors.unauthorized
    case 'NOT_AUTHENTICATED': return t.chat.streamErrors.notAuthenticated
    case 'CHAT_REQUIRES_SUBSCRIPTION': return t.chat.streamErrors.chatRequiresSubscription
    case 'INSUFFICIENT_CREDITS': return t.chat.streamErrors.insufficientCredits
    case 'RATE_LIMITED': return t.chat.streamErrors.rateLimited
    case 'INVALID_INPUT': return t.chat.streamErrors.invalidInput
    case 'INTERNAL_ERROR': return t.chat.streamErrors.internalError
    case 'NETWORK_ERROR': return t.chat.streamErrors.networkError
    case 'STREAM_DISCONNECTED': return t.chat.streamErrors.streamDisconnected
    case 'EMPTY_RESPONSE': return t.chat.streamErrors.emptyResponse
    case 'REPORT_NOT_RECOVERED': return t.chat.streamErrors.reportNotRecovered
    default: return t.chat.streamErrors.generic
  }
}

function getActionLabel(code: StreamErrorCode): ErrorAction | null {
  switch (code) {
    case 'UNAUTHORIZED':
    case 'NOT_AUTHENTICATED':
      return { label: t.chat.errorActions.loginAgain }
    case 'CHAT_REQUIRES_SUBSCRIPTION':
      return { label: t.chat.errorActions.viewSubscriptions }
    case 'INSUFFICIENT_CREDITS':
      return { label: t.chat.errorActions.buyCredits }
    case 'RATE_LIMITED':
    case 'INTERNAL_ERROR':
    case 'NETWORK_ERROR':
    case 'STREAM_DISCONNECTED':
    case 'EMPTY_RESPONSE':
      return { label: t.chat.errorActions.retry }
    case 'INVALID_INPUT':
    case 'REPORT_NOT_RECOVERED':
      // No action button — user is told what to do (re-send) in the message.
      // Auto-retrying via this button would just re-trigger the same broken
      // path until backend implements §4a / §5 of the contract.
      return null
    default:
      return null
  }
}

function ErrorBanner({ error, onAction }: ErrorBannerProps) {
  const action = getActionLabel(error.code)
  const isRateLimited = error.code === 'RATE_LIMITED'
  const initialCountdown = isRateLimited && error.retryAfterSeconds && error.retryAfterSeconds > 0
    ? error.retryAfterSeconds
    : 0
  const [secondsRemaining, setSecondsRemaining] = useState(initialCountdown)

  useEffect(() => {
    if (secondsRemaining <= 0) return
    const id = setInterval(() => {
      setSecondsRemaining((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [secondsRemaining])

  const isCountingDown = secondsRemaining > 0
  const buttonLabel = action
    ? (isCountingDown
      ? interpolate(t.chat.errorActions.retryIn, { seconds: String(secondsRemaining) })
      : action.label)
    : null

  return (
    <div className="mt-3 flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-200">
      <HiExclamationCircle className="flex-shrink-0 w-5 h-5 text-red-600 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-red-900">{getErrorMessage(error)}</p>
        {buttonLabel && onAction && (
          <button
            type="button"
            onClick={() => onAction(error.code)}
            disabled={isCountingDown}
            className={`
              mt-2 px-3 py-1.5 text-sm font-medium rounded-full transition-colors
              ${isCountingDown
                ? 'bg-red-100 text-red-400 cursor-not-allowed'
                : 'bg-red-600 text-white hover:bg-red-700'}
            `}
          >
            {buttonLabel}
          </button>
        )}
      </div>
    </div>
  )
}
