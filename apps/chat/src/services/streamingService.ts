/**
 * Streaming Service
 *
 * Handles real SSE connections to the backend chat endpoint.
 * Replaces mockStreamingService.ts for production use.
 */

import { API_BASE_URL, STORAGE_KEYS } from '@/config'
import type { PropertyContext, StreamErrorCode } from '@/types/chat'

// Backend stream event types (aligned with industry standard - Anthropic convention)
export interface BackendStreamEvent {
  type: 'message_start' | 'progress' | 'text_delta' | 'artifact_start' | 'artifact_end' | 'message_end' | 'done' | 'error' | 'property_context' | 'citation' | 'heartbeat'
  // message_start
  message_id?: string
  conversation_id?: string
  // progress
  step?: number
  title?: string
  status?: 'in_progress' | 'complete' | 'error'
  summary?: string
  // text_delta
  delta?: string
  // artifact_start
  artifact_id?: string
  artifact_type?: string
  // artifact_end uses artifact_id
  // message_end
  tokens_used?: number
  // error — see BACKEND_STREAMING_ERROR_CONTRACT.md
  error?: string
  code?: StreamErrorCode
  retry_after_seconds?: number
  // property_context
  context?: PropertyContext
  // citation
  document_name?: string
  document_url?: string
  cited_text?: string
  chunk_id?: string
  data_source?: string
  section_name?: string
}

const KNOWN_ERROR_CODES: ReadonlySet<StreamErrorCode> = new Set<StreamErrorCode>([
  'UNAUTHORIZED',
  'CHAT_REQUIRES_SUBSCRIPTION',
  'INSUFFICIENT_CREDITS',
  'INVALID_INPUT',
  'RATE_LIMITED',
  'INTERNAL_ERROR',
  'NOT_AUTHENTICATED',
  'NETWORK_ERROR',
  'STREAM_DISCONNECTED',
  'EMPTY_RESPONSE',
  'REPORT_NOT_RECOVERED',
])

function normalizeCode(raw: unknown): StreamErrorCode {
  if (typeof raw === 'string' && KNOWN_ERROR_CODES.has(raw as StreamErrorCode)) {
    return raw as StreamErrorCode
  }
  return 'INTERNAL_ERROR'
}

function codeFromHttpStatus(status: number): StreamErrorCode {
  if (status === 401) return 'UNAUTHORIZED'
  if (status === 403) return 'CHAT_REQUIRES_SUBSCRIPTION'
  if (status === 429) return 'RATE_LIMITED'
  if (status === 400) return 'INVALID_INPUT'
  if (status >= 500) return 'INTERNAL_ERROR'
  return 'INTERNAL_ERROR'
}

export interface StreamingRequest {
  message: string
  postcode: string
  huisnummer: string
  activities?: string[]
  conversationId?: string
  mode?: 'report' | 'chat'
  /** Optional human-readable address from PDOK; persisted in the conversation row. */
  weergavenaam?: string
}

export interface StreamController {
  abort: () => void
  isAborted: boolean
}

type EventCallback = (event: BackendStreamEvent) => void

/**
 * Create a streaming connection to the backend
 */
export function createStream(
  request: StreamingRequest,
  onEvent: EventCallback
): StreamController {
  let aborted = false
  const abortController = new AbortController()

  const controller: StreamController = {
    abort: () => {
      aborted = true
      abortController.abort()
    },
    get isAborted() {
      return aborted
    },
  }

  // Start streaming in background
  streamFromBackend(request, onEvent, abortController.signal, controller)

  return controller
}

/**
 * Connect to backend SSE endpoint and parse events
 */
async function streamFromBackend(
  request: StreamingRequest,
  onEvent: EventCallback,
  signal: AbortSignal,
  controller: StreamController
): Promise<void> {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)

  if (!token) {
    onEvent({ type: 'error', code: 'NOT_AUTHENTICATED', error: 'Niet ingelogd' })
    return
  }

  const url = `${API_BASE_URL}/chat?stream=true`

  const body: Record<string, unknown> = {
    message: request.message,
    postcode: request.postcode,
    huisnummer: request.huisnummer,
    activities: request.activities || [],
    conversation_id: request.conversationId,
    mode: request.mode || 'report',
  }
  // Forward weergavenaam through property_context so the backend persists it
  // into Conversation.standalone_context (only consumed on conversation creation).
  if (request.weergavenaam) {
    body.property_context = { weergavenaam: request.weergavenaam }
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
      signal,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({})) as {
        error?: { code?: string; message?: string; retry_after_seconds?: number } | string
      }
      // Backend may return either:
      //   { success: false, error: { code, message, retry_after_seconds? } }   ← new contract
      //   { error: 'string' }                                                  ← legacy
      const errObj = typeof errorData.error === 'object' && errorData.error !== null
        ? errorData.error
        : null
      const code: StreamErrorCode = errObj?.code
        ? normalizeCode(errObj.code)
        : codeFromHttpStatus(response.status)
      const message = errObj?.message
        ?? (typeof errorData.error === 'string' ? errorData.error : `HTTP ${response.status}`)
      onEvent({
        type: 'error',
        code,
        error: message,
        retry_after_seconds: errObj?.retry_after_seconds,
      })
      return
    }

    if (!response.body) {
      onEvent({ type: 'error', code: 'EMPTY_RESPONSE', error: 'Geen response body' })
      return
    }

    // Parse SSE stream
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (!controller.isAborted) {
      const { done, value } = await reader.read()

      if (done) break

      buffer += decoder.decode(value, { stream: true })

      // Process complete events (end with \n\n)
      while (buffer.includes('\n\n')) {
        const eventEnd = buffer.indexOf('\n\n')
        const eventStr = buffer.slice(0, eventEnd)
        buffer = buffer.slice(eventEnd + 2)

        // SSE comments (lines starting with ':') are keepalive heartbeats
        // from the backend. Forward them so the frontend heartbeat timer resets.
        if (eventStr.trimStart().startsWith(':')) {
          onEvent({ type: 'heartbeat' })
          continue
        }

        const event = parseSSEEvent(eventStr)
        if (event) {
          onEvent(event)

          // Stop on done or error
          if (event.type === 'done' || event.type === 'error') {
            return
          }
        }
      }
    }
  } catch (error) {
    if (!controller.isAborted) {
      onEvent({
        type: 'error',
        code: 'NETWORK_ERROR',
        error: error instanceof Error ? error.message : 'Stream error',
      })
    }
  }
}

/**
 * Parse a single SSE event string into an event object
 */
function parseSSEEvent(eventStr: string): BackendStreamEvent | null {
  let data: Record<string, unknown> | null = null

  for (const line of eventStr.split('\n')) {
    if (line.startsWith('data:')) {
      const dataStr = line.slice(5).trim()
      try {
        data = JSON.parse(dataStr)
      } catch {
        // Non-JSON data, ignore
      }
    }
  }

  if (!data || typeof data.type !== 'string') {
    return null
  }

  // Normalize the error code — clamp unknown / missing values to INTERNAL_ERROR
  // so the UI always has a renderable code (see BACKEND_STREAMING_ERROR_CONTRACT.md §4).
  if (data.type === 'error') {
    data.code = normalizeCode(data.code)
  }

  return data as unknown as BackendStreamEvent
}
