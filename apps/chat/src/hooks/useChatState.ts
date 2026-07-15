import { useState, useCallback, useEffect, useRef } from 'react'
import type { Message, Artifact, ChatHistoryGroup, ChatHistoryItem, ArtifactType, PropertyContext, CitationDataSource, StreamingStatus, StreamError } from '@/types/chat'
import { groupChatHistory } from '@/data/mockChatHistory'
import { chatService } from '@/services/chatService'
import { ApiError } from '@/services'
import { useAuth } from './useAuth'
import type { StreamingRequest } from '@/services/streamingService'
import {
  useStreamingGeneration,
  buildCitationsMarkdown,
} from './useStreamingGeneration'

// Report selection type
export interface ReportSelection {
  categories: string[]
  postcode: string
  huisnummer: string
  /** Human-readable address from PDOK; used to restore the input on conversation reload. */
  weergavenaam?: string
}

interface UseChatStateReturn {
  // Messages
  messages: Message[]
  addUserMessage: (content: string) => void

  // Streaming
  isStreaming: boolean
  streamingArtifact: Artifact | null
  generateResponse: (request: StreamingRequest) => void



  // Artifact panel
  activeArtifact: Artifact | null
  setActiveArtifact: (artifact: Artifact | null) => void
  isArtifactPanelOpen: boolean
  openArtifactPanel: (artifact: Artifact) => void
  closeArtifactPanel: () => void

  // Sidebar
  isSidebarOpen: boolean
  isSidebarMinimized: boolean
  toggleSidebar: () => void
  closeSidebar: () => void
  openSidebar: () => void
  toggleMinimized: () => void
  chatHistory: ChatHistoryGroup[]

  // Report selection
  reportSelection: ReportSelection
  setReportSelection: (selection: ReportSelection) => void
  hasSubmittedReport: boolean
  submitReport: (additionalMessage?: string, categories?: string[]) => void

  // Conversation
  currentConversationId: string | null
  isLoadingConversations: boolean
  conversationsError: string | null
  loadConversation: (conversationId: string) => Promise<void>
  startNewChat: () => void

  // Retry the last failed streaming request (re-runs the same payload).
  retryLastMessage: () => void

  // Property context
  propertyContext: PropertyContext | null

  // Data sources
  selectedDataSources: string[]
  setSelectedDataSources: (sources: string[]) => void

  // Global streaming guard (true when any stream is active, regardless of viewed conversation)
  isAnyStreamActive: boolean
}

const initialReportSelection: ReportSelection = {
  categories: [],
  postcode: '',
  huisnummer: '',
  weergavenaam: '',
}

/**
 * Main hook for managing chat state
 * Combines streaming generation with UI state management
 */
export function useChatState(onConversationChange?: (conversationId: string | null) => void): UseChatStateReturn {
  // Messages in current conversation (start empty, no welcome message)
  const [messages, setMessages] = useState<Message[]>([])

  // Conversation ID for backend persistence
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null)

  // Conversations loading state. Starts `true` because a load is kicked off
  // unconditionally on mount (see the mount effect below) — this keeps the very
  // first render from reporting an empty history as "loaded", which would let
  // first-run UI (e.g. onboarding gated on an empty history) flash for one frame.
  const [conversationItems, setConversationItems] = useState<ChatHistoryItem[]>([])
  const [isLoadingConversations, setIsLoadingConversations] = useState(true)
  const [conversationsError, setConversationsError] = useState<string | null>(null)

  // UI State
  const [activeArtifact, setActiveArtifact] = useState<Artifact | null>(null)
  const [isArtifactPanelOpen, setIsArtifactPanelOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false)

  // Report selection state
  const [reportSelection, setReportSelection] = useState<ReportSelection>(initialReportSelection)
  const [hasSubmittedReport, setHasSubmittedReport] = useState(false)

  // Data sources selection
  const [selectedDataSources, setSelectedDataSources] = useState<string[]>([])

  // Property context for loaded conversations (when loading from history)
  // For new conversations, propertyContext comes from streaming hook
  const [loadedPropertyContext, setLoadedPropertyContext] = useState<PropertyContext | null>(null)

  // Track which conversation the current stream belongs to.
  // Used to scope streaming UI to the correct conversation.
  const streamingForConversationIdRef = useRef<string | null>(null)

  // Track the ID of the assistant message currently being streamed
  const streamingMessageIdRef = useRef<string | null>(null)

  // Per-conversation message cache — preserves messages (including in-progress streaming)
  // when switching between conversations
  const messagesCacheRef = useRef<Map<string, Message[]>>(new Map())

  // Refs for values needed in loadConversation without causing re-creation
  const currentConversationIdRef = useRef<string | null>(null)
  currentConversationIdRef.current = currentConversationId
  const messagesRef = useRef<Message[]>([])
  messagesRef.current = messages

  // Mirrors reportSelection state so async callbacks (e.g., the autoSubmit
  // setTimeout from PaymentSuccess) read the latest values rather than the
  // empty initial state captured by their closure.
  const reportSelectionRef = useRef<ReportSelection>(initialReportSelection)
  reportSelectionRef.current = reportSelection

  // Streaming hook
  const {
    textContent,
    artifact,
    progressSteps,
    propertyContext: streamingPropertyContext,
    citations: streamingCitations,
    conversationId: streamingConversationId,
    messageId: streamingMessageId,
    generate,
    reset,
    isStreaming,
    isComplete,
    hasError,
    error: streamingError,
    streamError,
  } = useStreamingGeneration()

  // Track the last streaming request so retryLastMessage can re-run it.
  const lastStreamRequestRef = useRef<StreamingRequest | null>(null)

  // Used by retryLastMessage on polling-timeout to surface refunded credits
  // in the UI (per BACKEND_STREAMING_ERROR_CONTRACT.md §5).
  const { refreshUser } = useAuth()

  // Keep a ref of the latest citations so effects can read them after reset
  const streamingCitationsRef = useRef(streamingCitations)
  streamingCitationsRef.current = streamingCitations

  // Keep a stable ref to the callback to avoid re-triggering effects
  const onConversationChangeRef = useRef(onConversationChange)
  onConversationChangeRef.current = onConversationChange

  /**
   * Load conversations from backend
   */
  const loadConversations = useCallback(async () => {
    setIsLoadingConversations(true)
    setConversationsError(null)

    try {
      const response = await chatService.listConversations()
      if (response.success && response.data.conversations) {
        const items: ChatHistoryItem[] = response.data.conversations.map(conv => ({
          id: conv.id,
          title: conv.title || 'Untitled',
          preview: '',
          createdAt: conv.created_at,
          updatedAt: conv.updated_at,
        }))
        setConversationItems(items)
      }
    } catch (error) {
      console.error('Failed to load conversations:', error)
      setConversationsError('Kon gesprekken niet laden')
    } finally {
      setIsLoadingConversations(false)
    }
  }, [])

  // Sync conversation ID from streaming to state and notify via callback
  useEffect(() => {
    if (streamingConversationId && streamingConversationId !== currentConversationId) {
      streamingForConversationIdRef.current = streamingConversationId
      loadConversations()

      // Only auto-navigate if user is still on the new chat page (hasn't clicked away)
      if (currentConversationId === null) {
        setCurrentConversationId(streamingConversationId)
        onConversationChangeRef.current?.(streamingConversationId)
      }
    }
  }, [streamingConversationId, currentConversationId, loadConversations])

  // Replace the temporary client-side message id with the real DB UUID as
  // soon as the backend sends it via message_start. Without this swap,
  // operations that target the message by id (feedback, etc.) hit a 400
  // because the temp id isn't a UUID. Runs while the message bubble is still
  // empty so the React-key change is visually invisible.
  useEffect(() => {
    if (!streamingMessageId) return
    const tempId = streamingMessageIdRef.current
    if (!tempId || tempId === streamingMessageId) return

    const swap = (msgs: Message[]): Message[] =>
      msgs.map((m) => (m.id === tempId ? { ...m, id: streamingMessageId } : m))

    setMessages(swap)
    const streamConvId = streamingForConversationIdRef.current
    if (streamConvId) {
      const cached = messagesCacheRef.current.get(streamConvId)
      if (cached) messagesCacheRef.current.set(streamConvId, swap(cached))
    }
    streamingMessageIdRef.current = streamingMessageId
  }, [streamingMessageId])

  /**
   * Load a specific conversation's messages
   */
  const loadConversation = useCallback(async (conversationId: string) => {
    try {
      // Save current messages to cache before switching
      if (currentConversationIdRef.current && messagesRef.current.length > 0) {
        messagesCacheRef.current.set(currentConversationIdRef.current, messagesRef.current)
      }

      // Check cache first — preserves in-progress streaming messages
      const cached = messagesCacheRef.current.get(conversationId)
      if (cached) {
        setMessages(cached)
        setCurrentConversationId(conversationId)
      }

      const response = await chatService.getConversation(conversationId)
      if (response.success && response.data.conversation) {
        const conv = response.data.conversation

        // Convert messages to our format
        const loadedMessages: Message[] = conv.messages.map(msg => ({
          id: msg.id,
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
          blocks: [{ type: 'text' as const, content: msg.content }],
          citations: msg.citations?.map(c => ({
            documentName: c.document_name,
            documentUrl: c.document_url,
            citedText: c.cited_text,
            chunkId: c.chunk_id,
            dataSource: c.data_source as CitationDataSource,
            sectionName: c.section_name,
          })),
          artifacts: msg.artifacts?.map(a => ({
            id: a.id,
            type: a.type as ArtifactType,
            title: a.title,
            content: a.content,
            status: 'complete' as const,
          })) || [],
          createdAt: msg.created_at,
          feedback_helpful: msg.feedback_helpful ?? null,
          feedback_text: msg.feedback_text ?? null,
        }))

        // If this conversation has a streaming message in cache, merge it
        // ONLY if the stream is still genuinely active (matching the current streaming ref).
        // Otherwise the cached streaming message is stale (e.g., heartbeat timeout fired).
        const streamingMsgInCache = cached?.find(m => m.status === 'streaming')
        const hasStreamingInCache = streamingMsgInCache && streamingMsgInCache.id === streamingMessageIdRef.current
        if (hasStreamingInCache) {
          const streamingMsg = streamingMsgInCache!
          // Use backend messages + append only the streaming assistant message.
          // The user message is already saved in the backend (it's saved before
          // streaming starts), so loadedMessages already contains it.
          const backendHasIt = loadedMessages.some(m => m.id === streamingMsg.id)
          if (!backendHasIt) {
            setMessages([...loadedMessages, streamingMsg])
            setCurrentConversationId(conversationId)
            // Skip the rest of the state setup below since we already set messages
            // But still need to set other state
            setHasSubmittedReport(true)
            if (conv.standalone_context) {
              setReportSelection({
                postcode: conv.standalone_context.postcode || '',
                huisnummer: conv.standalone_context.huisnummer || '',
                categories: [],
                weergavenaam: conv.standalone_context.weergavenaam || '',
              })
            }
            setLoadedPropertyContext(conv.property_context || null)
            return
          }
        }

        setMessages(loadedMessages)
        setCurrentConversationId(conversationId)
        setHasSubmittedReport(loadedMessages.length > 0)

        // Restore address context from standalone_context (not categories - follow-ups use detection)
        if (conv.standalone_context) {
          setReportSelection({
            postcode: conv.standalone_context.postcode || '',
            huisnummer: conv.standalone_context.huisnummer || '',
            categories: [],
            weergavenaam: conv.standalone_context.weergavenaam || '',
          })
        }

        // Set property context if available
        setLoadedPropertyContext(conv.property_context || null)

        // Pre-load artifact so it's ready when user clicks, but don't auto-open the panel
        const assistantMessages = loadedMessages.filter((m: Message) => m.role === 'assistant')
        const lastAssistant = assistantMessages.length > 0 ? assistantMessages[assistantMessages.length - 1] : undefined
        if (lastAssistant?.artifacts?.length) {
          setActiveArtifact(lastAssistant.artifacts[0])
        }
      }
    } catch (error) {
      console.error('Failed to load conversation:', error)
      // 404 means the conversation doesn't exist for the current user — either
      // it was deleted, or the URL was inherited across a logout/login boundary
      // (e.g., user A logs out from /chat/<id>, user B logs in on the same tab
      // and is bounced back to /chat/<id> via the `from` redirect state).
      // Reset to a clean /chat URL and clear stale state so the user lands on
      // a fresh chat instead of a broken page.
      if (error instanceof ApiError && error.statusCode === 404) {
        setMessages([])
        setHasSubmittedReport(false)
        setLoadedPropertyContext(null)
        setReportSelection(initialReportSelection)
        setCurrentConversationId(null)
        onConversationChangeRef.current?.(null)
      }
    }
  }, [])

  // Fetch conversations on mount
  useEffect(() => {
    loadConversations()
  }, [loadConversations])

  /**
   * Add a user message and trigger response generation
   */
  const addUserMessage = useCallback(
    (content: string) => {
      const userMessage: Message = {
        id: `msg_user_${Date.now()}`,
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      }

      // If there's a previous streaming message still in progress, complete it
      if (streamingMessageIdRef.current) {
        const prevId = streamingMessageIdRef.current
        setMessages((prev) =>
          prev.map((m) =>
            m.id === prevId ? { ...m, status: 'complete' as StreamingStatus } : m
          )
        )
      }

      // Create assistant placeholder immediately (single source of truth)
      const assistantId = `msg_assistant_${Date.now()}`
      const assistantMessage: Message = {
        id: assistantId,
        role: 'assistant',
        content: '',
        status: 'streaming',
        progressSteps: [],
        artifacts: [],
        citations: [],
        createdAt: new Date().toISOString(),
      }

      streamingMessageIdRef.current = assistantId
      setMessages((prev) => [...prev, userMessage, assistantMessage])

      // Track which conversation this stream belongs to
      streamingForConversationIdRef.current = currentConversationId

      // Generate response - send empty activities so backend detects from message text.
      // Persona is no longer sent: the backend reads it from g.current_user.persona.
      const request: StreamingRequest = {
        message: content,
        postcode: reportSelection.postcode,
        huisnummer: reportSelection.huisnummer,
        activities: [],
        conversationId: currentConversationId || undefined,
        mode: 'chat',
        weergavenaam: reportSelection.weergavenaam || undefined,
      }
      lastStreamRequestRef.current = request
      generate(request)
    },
    [generate, reportSelection, currentConversationId]
  )

  /**
   * Submit the report request with selections
   */
  const submitReport = useCallback(
    (additionalMessage?: string, categories?: string[]) => {
      // Read selection + conversation via refs so this works correctly when
      // called from async callbacks where closure-captured state is stale
      // (e.g., the autoSubmit setTimeout in Chat.tsx after Stripe redirect).
      const selection = reportSelectionRef.current
      const conversationId = currentConversationIdRef.current

      const activeCategories = categories ?? selection.categories

      const categoryNames = activeCategories.join(', ')
      const address = `${selection.postcode} ${selection.huisnummer}`.trim()

      let content = `Rapport aanvraag:\n`
      content += `Adres: ${address}\n`
      content += `Categorieën: ${categoryNames}`

      if (additionalMessage?.trim()) {
        content += `\n\nExtra informatie: ${additionalMessage}`
      }

      const userMessage: Message = {
        id: `msg_user_${Date.now()}`,
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      }

      // Create assistant placeholder immediately (single source of truth)
      const assistantId = `msg_assistant_${Date.now()}`
      const assistantMessage: Message = {
        id: assistantId,
        role: 'assistant',
        content: '',
        status: 'streaming',
        progressSteps: [],
        artifacts: [],
        citations: [],
        createdAt: new Date().toISOString(),
      }

      streamingMessageIdRef.current = assistantId
      setMessages((prev) => [...prev, userMessage, assistantMessage])
      setHasSubmittedReport(true)

      // Track which conversation this stream belongs to
      streamingForConversationIdRef.current = conversationId

      // Generate response with full context via StreamingRequest.
      // Persona is no longer sent: the backend reads it from g.current_user.persona.
      const request: StreamingRequest = {
        message: additionalMessage || address,
        postcode: selection.postcode,
        huisnummer: selection.huisnummer,
        activities: activeCategories,
        conversationId: conversationId || undefined,
        mode: activeCategories.length > 0 ? 'report' : 'chat',
        weergavenaam: selection.weergavenaam || undefined,
      }
      lastStreamRequestRef.current = request
      generate(request)
    },
    [generate]
  )

  /**
   * Generate response for a request (used internally)
   */
  const generateResponse = useCallback(
    (request: StreamingRequest) => {
      generate(request)
    },
    [generate]
  )

  // Sync streaming state into the assistant message in messages[] (single source of truth).
  // Every time streaming state changes, update the placeholder message in-place.
  // If the user is viewing a different conversation, update the cache instead.
  useEffect(() => {
    const msgId = streamingMessageIdRef.current
    if (!msgId) return

    // When complete, append citations to artifact content for the report view
    let finalArtifact = artifact
    if (isComplete && artifact && streamingCitationsRef.current.length > 0) {
      finalArtifact = {
        ...artifact,
        content: artifact.content + buildCitationsMarkdown(streamingCitationsRef.current),
      }
    }

    // Map error to 'complete' so the progress card stops spinning.
    // The structured error (if any) is attached to the message — MessageBubble
    // renders it as a banner with code-driven action buttons. We deliberately
    // do NOT overwrite content with the error message: a partial response
    // remains visible alongside the failure banner.
    const isDone = isComplete || hasError
    const newStatus: StreamingStatus = isDone ? 'complete' : 'streaming'
    const messageError: StreamError | undefined = hasError
      ? (streamError ?? { code: 'INTERNAL_ERROR', message: streamingError || 'Unknown error' })
      : undefined

    const updateMessage = (msgs: Message[]): Message[] =>
      msgs.map((m) =>
        m.id === msgId
          ? {
              ...m,
              content: textContent,
              artifacts: finalArtifact ? [finalArtifact] : [],
              citations: streamingCitations.length > 0 ? streamingCitations : m.citations,
              progressSteps,
              status: newStatus,
              error: messageError,
            }
          : m
      )

    const streamConvId = streamingForConversationIdRef.current
    const viewingStreamConv = streamConvId === null || streamConvId === currentConversationId

    if (viewingStreamConv) {
      // Update visible messages directly
      setMessages(updateMessage)
    } else if (streamConvId) {
      // Update cache for the streaming conversation while viewing another
      const cached = messagesCacheRef.current.get(streamConvId)
      if (cached) {
        messagesCacheRef.current.set(streamConvId, updateMessage(cached))
      }
    }

    if (isDone) {
      streamingMessageIdRef.current = null
      // Clear cache entry on completion/error so next load fetches fresh from backend
      if (streamConvId) {
        messagesCacheRef.current.delete(streamConvId)
      }
    }
  }, [textContent, artifact, streamingCitations, progressSteps, isStreaming, isComplete, hasError, streamingError, streamError, currentConversationId])

  // Combine property context: use streaming context only when viewing the
  // conversation the stream belongs to, otherwise fall back to the loaded
  // context for the currently viewed conversation.
  const propertyContext =
    streamingForConversationIdRef.current === currentConversationId && streamingPropertyContext
      ? streamingPropertyContext
      : loadedPropertyContext

  /**
   * Open artifact panel with specific artifact
   */
  const openArtifactPanel = useCallback((art: Artifact) => {
    setActiveArtifact(art)
    setIsArtifactPanelOpen(true)
  }, [])

  /**
   * Close artifact panel
   */
  const closeArtifactPanel = useCallback(() => {
    setIsArtifactPanelOpen(false)
    // Keep activeArtifact for animation purposes, clear after transition
    setTimeout(() => {
      setActiveArtifact(null)
    }, 300)
  }, [])

  /**
   * Toggle sidebar visibility
   */
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev)
  }, [])

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false)
  }, [])

  const openSidebar = useCallback(() => {
    setIsSidebarOpen(true)
  }, [])

  const toggleMinimized = useCallback(() => {
    setIsSidebarMinimized((prev) => !prev)
  }, [])

  /**
   * Start a new chat conversation
   */
  const startNewChat = useCallback(() => {
    // Reset everything
    reset()
    streamingMessageIdRef.current = null
    streamingForConversationIdRef.current = null
    lastStreamRequestRef.current = null
    setMessages([])
    setCurrentConversationId(null)
    setActiveArtifact(null)
    setIsArtifactPanelOpen(false)
    setReportSelection(initialReportSelection)
    setHasSubmittedReport(false)
    setLoadedPropertyContext(null)
    setSelectedDataSources([])
  }, [reset])

  /**
   * Retry the last failed streaming request.
   *
   * Two paths:
   *   1. A conversation id WAS assigned during the failed attempt — the
   *      backend received `message_start` and likely is still generating
   *      (or just finished) server-side after the network blip. We replace
   *      the errored bubble with a streaming placeholder and POLL the
   *      conversation endpoint until the assistant message lands. A
   *      duplicate `POST /chat` would either waste work or be rejected
   *      (e.g. INVALID_INPUT for report_buyers whose one-shot payment was
   *      already consumed by attempt 1).
   *   2. No conversation id yet — the stream failed before the backend
   *      created a row. Safe to retry from scratch. Backend is expected to
   *      refund credits for the failed attempt — see
   *      BACKEND_STREAMING_ERROR_CONTRACT.md §5.
   */
  const retryLastMessage = useCallback(() => {
    const request = lastStreamRequestRef.current
    if (!request) return

    const existingConversationId = currentConversationIdRef.current

    // Drop the errored assistant message from the visible list.
    setMessages((prev) => {
      for (let i = prev.length - 1; i >= 0; i--) {
        if (prev[i].role === 'assistant' && prev[i].error) {
          return [...prev.slice(0, i), ...prev.slice(i + 1)]
        }
      }
      return prev
    })

    // Path 1: poll the existing conversation until the assistant message lands.
    // Backend implements §4a Option A (background completion): once
    // message_start has fired, generation continues server-side independently
    // of the SSE client, so we just poll the conversation row until the
    // assistant message is persisted.
    if (existingConversationId) {
      // Add a streaming-status placeholder so the chat doesn't appear empty
      // while we poll. It will be replaced when the assistant message arrives.
      const placeholderId = `msg_retry_${Date.now()}`
      setMessages((prev) => [
        ...prev,
        {
          id: placeholderId,
          role: 'assistant',
          content: '',
          status: 'streaming',
          progressSteps: [],
          artifacts: [],
          citations: [],
          createdAt: new Date().toISOString(),
        },
      ])

      // 30 attempts × 3s = 90s. Long enough to outlast the slowest expected
      // report; if it still hasn't landed, surface REPORT_NOT_RECOVERED so the
      // user isn't left staring at a spinner forever.
      const MAX_ATTEMPTS = 30
      const INTERVAL_MS = 3000
      let attempts = 0
      let cancelled = false

      const finish = (errorCode?: 'REPORT_NOT_RECOVERED') => {
        if (cancelled) return
        cancelled = true
        if (errorCode) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === placeholderId
                ? {
                    ...m,
                    status: 'complete' as StreamingStatus,
                    error: {
                      code: errorCode,
                      // Message is i18n-keyed by code in MessageBubble;
                      // this string is just a non-empty fallback.
                      message: 'Report not recovered',
                    },
                  }
                : m,
            ),
          )
          // Pull the latest /auth/me so any refunded credits surface in the
          // UI immediately. Without this the user reads "credits refunded"
          // but their balance still shows the consumed amount until next
          // navigation.
          refreshUser().catch(() => {
            // ignore — non-critical
          })
        }
      }

      const tick = async () => {
        if (cancelled) return
        attempts++
        try {
          const response = await chatService.getConversation(existingConversationId)
          if (response.success && response.data?.conversation) {
            const msgs = response.data.conversation.messages
            // Look for an assistant message after the latest user message
            // with non-empty content. If present, the report is ready.
            let lastUserIdx = -1
            for (let i = msgs.length - 1; i >= 0; i--) {
              if (msgs[i].role === 'user') {
                lastUserIdx = i
                break
              }
            }
            const completed = lastUserIdx >= 0 && msgs.slice(lastUserIdx + 1).some(
              (m) => m.role === 'assistant' && m.content.length > 0,
            )
            if (completed) {
              if (cancelled) return
              cancelled = true
              messagesCacheRef.current.delete(existingConversationId)
              await loadConversation(existingConversationId)
              return
            }
          }
        } catch {
          // Ignore — keep polling.
        }
        if (attempts < MAX_ATTEMPTS) {
          setTimeout(tick, INTERVAL_MS)
        } else {
          finish('REPORT_NOT_RECOVERED')
        }
      }

      // Kick off immediately, then on interval.
      tick()
      return
    }

    // Path 2: retry from scratch.
    const assistantId = `msg_assistant_${Date.now()}`
    const assistantMessage: Message = {
      id: assistantId,
      role: 'assistant',
      content: '',
      status: 'streaming',
      progressSteps: [],
      artifacts: [],
      citations: [],
      createdAt: new Date().toISOString(),
    }
    streamingMessageIdRef.current = assistantId
    streamingForConversationIdRef.current = currentConversationIdRef.current
    setMessages((prev) => [...prev, assistantMessage])
    generate(request)
  }, [generate, loadConversation, refreshUser])

  // Only expose streaming state when viewing the conversation the stream belongs to
  const viewingStreamingConv =
    streamingForConversationIdRef.current === currentConversationId

  // Derive streaming artifact from the current streaming message in messages[]
  const streamingMessage = messages.find((m) => m.status === 'streaming')
  const currentStreamingArtifact = streamingMessage?.artifacts?.[0] || null

  return {
    // Messages
    messages,
    addUserMessage,

    // Streaming (scoped to the conversation the stream belongs to)
    isStreaming: isStreaming && viewingStreamingConv,
    streamingArtifact: viewingStreamingConv ? currentStreamingArtifact : null,
    generateResponse,

    // Artifact panel
    activeArtifact,
    setActiveArtifact,
    isArtifactPanelOpen,
    openArtifactPanel,
    closeArtifactPanel,

    // Sidebar
    isSidebarOpen,
    isSidebarMinimized,
    toggleSidebar,
    closeSidebar,
    openSidebar,
    toggleMinimized,
    chatHistory: groupChatHistory(conversationItems),

    // Report selection
    reportSelection,
    setReportSelection,
    hasSubmittedReport,
    submitReport,

    // Conversation
    currentConversationId,
    isLoadingConversations,
    conversationsError,
    loadConversation,
    startNewChat,
    retryLastMessage,

    // Property context
    propertyContext,

    // Data sources
    selectedDataSources,
    setSelectedDataSources,

    // Global streaming guard
    isAnyStreamActive: isStreaming,
  }
}
