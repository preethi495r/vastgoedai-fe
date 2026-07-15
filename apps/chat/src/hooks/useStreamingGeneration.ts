import { useState, useCallback, useRef } from 'react'
import type {
  StreamingStatus,
  Message,
  Artifact,
  ContentBlock,
  ArtifactType,
  PropertyContext,
  Citation,
  CitationDataSource,
  ProgressStep,
  StreamError,
} from '@/types/chat'
import {
  createStream,
  type StreamController,
  type StreamingRequest,
  type BackendStreamEvent,
} from '@/services/streamingService'
import { t } from '@/lib/i18n'

// Re-export ProgressStep from types for backward compatibility
export type { ProgressStep } from '@/types/chat'

interface UseStreamingGenerationReturn {
  // State
  status: StreamingStatus
  textContent: string
  artifact: Artifact | null
  error: string | null
  /** Structured error (code + message + optional retry-after) when status === 'error'. */
  streamError: StreamError | null
  progressSteps: ProgressStep[]
  propertyContext: PropertyContext | null
  citations: Citation[]
  conversationId: string | null
  messageId: string | null

  // Actions
  generate: (request: StreamingRequest) => void
  reset: () => void

  // Computed
  isStreaming: boolean
  isComplete: boolean
  hasError: boolean
}

/**
 * Hook for managing streaming text generation with artifacts
 * Handles the SSE-like streaming from the mock service (or real API in V2)
 */
export function useStreamingGeneration(): UseStreamingGenerationReturn {
  const [status, setStatus] = useState<StreamingStatus>('idle')
  const [textContent, setTextContent] = useState('')
  const [artifact, setArtifact] = useState<Artifact | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [streamError, setStreamError] = useState<StreamError | null>(null)
  const [progressSteps, setProgressSteps] = useState<ProgressStep[]>([])
  const [propertyContext, setPropertyContext] = useState<PropertyContext | null>(null)
  const [citations, setCitations] = useState<Citation[]>([])
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [messageId, setMessageId] = useState<string | null>(null)

  const streamControllerRef = useRef<StreamController | null>(null)
  const textContentRef = useRef<string>('')
  const citationsRef = useRef<Citation[]>([])
  const currentArtifactRef = useRef<{
    id: string
    type: ArtifactType
    title: string
    content: string
  } | null>(null)

  // Heartbeat timeout — detect silent SSE connection drops
  const heartbeatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Backend sends `: heartbeat` every 15s. If 4 consecutive heartbeats are
  // missed (60s), the SSE connection is truly dead.
  const HEARTBEAT_TIMEOUT_MS = 60_000

  const resetHeartbeat = useCallback(() => {
    if (heartbeatTimeoutRef.current) {
      clearTimeout(heartbeatTimeoutRef.current)
    }
    heartbeatTimeoutRef.current = setTimeout(() => {
      // No event received in HEARTBEAT_TIMEOUT_MS — connection dropped silently.
      if (streamControllerRef.current) {
        streamControllerRef.current.abort()
        streamControllerRef.current = null
      }
      const msg = 'Verbinding verloren — probeer het opnieuw'
      setError(msg)
      setStreamError({ code: 'STREAM_DISCONNECTED', message: msg })
      setStatus('error')
    }, HEARTBEAT_TIMEOUT_MS)
  }, [])

  const clearHeartbeat = useCallback(() => {
    if (heartbeatTimeoutRef.current) {
      clearTimeout(heartbeatTimeoutRef.current)
      heartbeatTimeoutRef.current = null
    }
  }, [])

  /**
   * Handle incoming stream events from backend
   */
  const handleEvent = useCallback((event: BackendStreamEvent) => {
    // Reset heartbeat on every event — connection is alive
    resetHeartbeat()

    switch (event.type) {
      case 'message_start':
        // Capture conversation_id and the real message_id from backend so
        // operations like feedback can target the actual DB UUID instead of
        // the temporary client-side placeholder.
        if (event.conversation_id) {
          setConversationId(event.conversation_id)
        }
        if (event.message_id) {
          setMessageId(event.message_id)
        }
        break

      case 'property_context':
        // Property context received from backend (BAG API data)
        if (event.context) {
          setPropertyContext(event.context)
        }
        break

      case 'progress':
        // Update progress steps for pipeline visualization
        if (event.step !== undefined && event.title && event.status) {
          setProgressSteps((prev) => {
            const existing = prev.find((s) => s.step === event.step)
            if (existing) {
              return prev.map((s) =>
                s.step === event.step
                  ? { ...s, status: event.status!, summary: event.summary }
                  : s
              )
            } else {
              return [
                ...prev,
                {
                  step: event.step!,
                  title: event.title!,
                  status: event.status!,
                  summary: event.summary,
                },
              ]
            }
          })
        }
        break

      case 'citation':
        if (event.document_name && event.chunk_id) {
          const citation: Citation = {
            documentName: event.document_name,
            documentUrl: event.document_url || '',
            citedText: event.cited_text || '',
            chunkId: event.chunk_id,
            dataSource: (event.data_source || 'overheid') as CitationDataSource,
            sectionName: event.section_name,
          }
          // Deduplicate by chunkId
          if (!citationsRef.current.some(c => c.chunkId === citation.chunkId)) {
            citationsRef.current = [...citationsRef.current, citation]
            setCitations(citationsRef.current)
          }
        }
        break

      case 'text_delta':
        if (event.delta) {
          textContentRef.current += event.delta
          setTextContent((prev) => prev + event.delta)
        }
        break

      case 'artifact_start':
        // Store artifact metadata, content will come from textContent
        if (event.artifact_id && event.artifact_type && event.title) {
          currentArtifactRef.current = {
            id: event.artifact_id,
            type: event.artifact_type as ArtifactType,
            title: event.title,
            content: '', // Will be populated on artifact_end
          }
        }
        break

      case 'artifact_end':
        // Create artifact using accumulated textContent from ref
        if (currentArtifactRef.current) {
          setArtifact({
            id: currentArtifactRef.current.id,
            type: currentArtifactRef.current.type,
            title: currentArtifactRef.current.title,
            content: textContentRef.current, // Use ref for current value
            status: 'complete',
          })
        }
        break

      case 'message_end':
        // Message complete, will transition to complete status on 'done'
        break

      case 'done':
        clearHeartbeat()
        setStatus('complete')
        streamControllerRef.current = null
        break

      case 'error': {
        clearHeartbeat()
        const message = event.error || 'Unknown error'
        setError(message)
        setStreamError({
          code: event.code ?? 'INTERNAL_ERROR',
          message,
          retryAfterSeconds: event.retry_after_seconds,
        })
        setStatus('error')
        streamControllerRef.current = null
        break
      }
    }
  }, [resetHeartbeat, clearHeartbeat])

  /**
   * Start generating a response for the given request
   */
  const generate = useCallback(
    (request: StreamingRequest) => {
      // Abort any existing stream
      if (streamControllerRef.current) {
        streamControllerRef.current.abort()
      }

      // Reset state
      setStatus('streaming')
      setTextContent('')
      setArtifact(null)
      setError(null)
      setStreamError(null)
      setProgressSteps([])
      setPropertyContext(null)
      setCitations([])
      setConversationId(null)
      setMessageId(null)
      textContentRef.current = ''
      citationsRef.current = []
      currentArtifactRef.current = null

      // Start heartbeat and new stream to backend
      resetHeartbeat()
      streamControllerRef.current = createStream(request, handleEvent)
    },
    [handleEvent, resetHeartbeat]
  )

  /**
   * Reset to initial state
   */
  const reset = useCallback(() => {
    clearHeartbeat()
    if (streamControllerRef.current) {
      streamControllerRef.current.abort()
      streamControllerRef.current = null
    }
    setStatus('idle')
    setTextContent('')
    setArtifact(null)
    setError(null)
    setStreamError(null)
    setProgressSteps([])
    setPropertyContext(null)
    setCitations([])
    setConversationId(null)
    setMessageId(null)
    textContentRef.current = ''
    citationsRef.current = []
    currentArtifactRef.current = null
  }, [clearHeartbeat])

  return {
    // State
    status,
    textContent,
    artifact,
    error,
    streamError,
    progressSteps,
    propertyContext,
    citations,
    conversationId,
    messageId,

    // Actions
    generate,
    reset,

    // Computed
    isStreaming: status === 'streaming',
    isComplete: status === 'complete',
    hasError: status === 'error',
  }
}

/**
 * Build a markdown "Bronnen" section from citations
 */
export function buildCitationsMarkdown(citations: Citation[]): string {
  const lines = [`\n\n---\n\n## ${t.chat.citations.sourcesHeading}\n`]
  citations.forEach((c, i) => {
    const num = i + 1
    const link = c.documentUrl
      ? `[${c.documentName}](${c.documentUrl})`
      : c.documentName
    const section = c.sectionName ? ` — ${c.sectionName}` : ''
    lines.push(`${num}. ${link}${section}`)
  })
  return lines.join('\n')
}

/**
 * Build a complete Message object from streaming state
 */
export function buildMessageFromStreamState(
  messageId: string,
  textContent: string,
  artifact: Artifact | null,
  citations?: Citation[]
): Message {
  const blocks: ContentBlock[] = [{ type: 'text', content: textContent }]

  // If there's an artifact and citations, append sources to the report
  const finalArtifact = artifact && citations?.length
    ? { ...artifact, content: artifact.content + buildCitationsMarkdown(citations) }
    : artifact

  if (finalArtifact) {
    blocks.push({
      type: 'artifact',
      artifactId: finalArtifact.id,
      artifactType: finalArtifact.type,
      title: finalArtifact.title,
    })
  }

  return {
    id: messageId,
    role: 'assistant',
    content: textContent,
    blocks,
    artifacts: finalArtifact ? [finalArtifact] : [],
    citations: citations?.length ? citations : undefined,
    createdAt: new Date().toISOString(),
  }
}
