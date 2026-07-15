import { useState, useEffect, useRef } from 'react'
import { HiClipboard, HiClipboardCheck, HiThumbUp, HiThumbDown, HiAnnotation } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { submitFeedback } from '@/services'
import type { Message } from '@/types/chat'

interface MessageFeedbackBarProps {
  message: Message
}

export function MessageFeedbackBar({ message }: MessageFeedbackBarProps) {
  const [rating, setRating] = useState<boolean | null>(message.feedback_helpful ?? null)
  const [showComment, setShowComment] = useState(false)
  const [comment, setComment] = useState(message.feedback_text ?? '')
  const [savedComment, setSavedComment] = useState(message.feedback_text ?? '')
  const [hasComment, setHasComment] = useState(!!message.feedback_text)
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)
  const commentRef = useRef<HTMLInputElement>(null)
  const feedbackBarRef = useRef<HTMLDivElement>(null)

  // Sync state when message props change (e.g. conversation reload)
  useEffect(() => {
    setRating(message.feedback_helpful ?? null)
    setComment(message.feedback_text ?? '')
    setSavedComment(message.feedback_text ?? '')
    setHasComment(!!message.feedback_text)
  }, [message.id, message.feedback_helpful, message.feedback_text])

  // Close comment on click outside
  useEffect(() => {
    if (!showComment) return

    const handleClickOutside = (e: MouseEvent) => {
      if (feedbackBarRef.current && !feedbackBarRef.current.contains(e.target as Node)) {
        setShowComment(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showComment])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRate = (value: boolean) => {
    const prevRating = rating
    const newRating = rating === value ? null : value
    setRating(newRating)
    setError(false)

    submitFeedback(message.id, {
      feedback_helpful: newRating,
      feedback_text: comment || null,
    }).catch(() => {
      setRating(prevRating)
      setError(true)
      setTimeout(() => setError(false), 2000)
    })
  }

  const handleToggleComment = () => {
    if (hasComment) {
      setShowComment(!showComment)
      return
    }
    setShowComment(!showComment)
    setSubmitted(false)
    setError(false)
    if (!showComment) {
      setTimeout(() => commentRef.current?.focus(), 50)
    }
  }

  const handleSubmitComment = () => {
    const trimmed = comment.trim()
    setError(false)

    submitFeedback(message.id, {
      feedback_helpful: rating,
      feedback_text: trimmed || null,
    })
      .then(() => {
        setHasComment(!!trimmed)
        setSavedComment(trimmed)
        setShowComment(false)
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 2000)
      })
      .catch(() => {
        setError(true)
        setTimeout(() => setError(false), 3000)
      })
  }

  const iconBase = 'w-4 h-4'
  const btnBase = 'p-1.5 rounded-md transition-colors'

  return (
    <div className="mt-2" ref={feedbackBarRef}>
      <div className="flex items-center gap-1">
        {/* Copy */}
        <button
          onClick={handleCopy}
          className={`${btnBase} text-foreground-muted hover:text-foreground-secondary hover:bg-background-alt`}
          title={copied ? t.chat.feedback.copied : t.chat.feedback.copy}
        >
          {copied ? (
            <HiClipboardCheck className={`${iconBase} text-green-500`} />
          ) : (
            <HiClipboard className={iconBase} />
          )}
        </button>

        {/* Thumbs up */}
        <button
          onClick={() => handleRate(true)}
          disabled={rating !== null}
          className={`${btnBase} ${
            rating === true
              ? 'text-green-600 bg-green-50'
              : rating !== null
                ? 'text-foreground-muted/30 cursor-not-allowed'
                : 'text-foreground-muted hover:text-foreground-secondary hover:bg-background-alt'
          }`}
          title={t.chat.feedback.helpful}
        >
          <HiThumbUp className={iconBase} />
        </button>

        {/* Thumbs down */}
        <button
          onClick={() => handleRate(false)}
          disabled={rating !== null}
          className={`${btnBase} ${
            rating === false
              ? 'text-red-600 bg-red-50'
              : rating !== null
                ? 'text-foreground-muted/30 cursor-not-allowed'
                : 'text-foreground-muted hover:text-foreground-secondary hover:bg-background-alt'
          }`}
          title={t.chat.feedback.notHelpful}
        >
          <HiThumbDown className={iconBase} />
        </button>

        {/* Comment */}
        <button
          onClick={handleToggleComment}
          className={`${btnBase} ${
            hasComment
              ? 'text-accent-blue bg-accent-blue/10'
              : 'text-foreground-muted hover:text-foreground-secondary hover:bg-background-alt'
          }`}
          title={t.chat.feedback.addComment}
        >
          <HiAnnotation className={iconBase} />
        </button>

        {/* Submitted comment displayed inline on click */}
        {showComment && hasComment && (
          <span className="text-xs text-foreground-secondary ml-1 truncate max-w-[200px]" title={savedComment}>
            {savedComment}
          </span>
        )}

        {/* Submitted confirmation */}
        {submitted && (
          <span className="text-xs text-green-600 ml-1">{t.chat.feedback.submitted}</span>
        )}

        {/* Error indicator */}
        {error && (
          <span className="text-xs text-red-600 ml-1">{t.chat.feedback.error}</span>
        )}
      </div>

      {/* Comment input — only before submission */}
      {showComment && !hasComment && (
        <div className="mt-2 flex items-center gap-2">
          <input
            ref={commentRef}
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmitComment() }}
            placeholder={t.chat.feedback.commentPlaceholder}
            className="flex-1 text-xs px-3 py-1.5 border border-border rounded-lg bg-background-white text-foreground placeholder-foreground-muted outline-none focus:border-accent-blue transition-colors"
          />
          <button
            onClick={handleSubmitComment}
            disabled={!comment.trim()}
            className="text-xs px-3 py-1.5 rounded-lg font-medium bg-primary text-primary-foreground disabled:opacity-40 transition-all"
          >
            {t.chat.feedback.submit}
          </button>
        </div>
      )}
    </div>
  )
}
