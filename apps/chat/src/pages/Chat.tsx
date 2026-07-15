import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import {
  ChatContainer,
  ChatSidebar,
  ChatArea,
  ArtifactPanel,
  MessageList,
  ChatInput,
  ReportSelector,
  CategoryTray,
  PropertyContextCard,
  InsufficientCreditsBanner,
} from '@/components/chat'
import { StepCallout, VideoBubble } from '@/components/common'
import { BuyCreditsModal, ReportCheckoutModal } from '@/components/payment'
import { t, interpolate } from '@/lib/i18n'
import { useChatState, useAuth, usePayment, useCallout } from '@/hooks'
import { reportCheckoutPreview, createReportCheckout, ApiError } from '@/services'
import type { ReportCostsMap, ReportCheckoutPreview } from '@/types'
import type { StreamErrorCode } from '@/types/chat'

const DEFAULT_ARTIFACT_WIDTH = 500

export function Chat() {
  const { conversationId: urlConversationId } = useParams<{ conversationId: string }>()
  const navigate = useNavigate()
  const location = useLocation()

  const handleConversationChange = useCallback((id: string | null) => {
    if (id) {
      navigate(`/chat/${id}`, { replace: true })
    } else {
      navigate('/chat', { replace: true })
    }
  }, [navigate])

  const {
    // Messages
    messages,
    addUserMessage,

    // Streaming
    isStreaming,
    streamingArtifact,

    // Artifact panel
    activeArtifact,
    isArtifactPanelOpen,
    openArtifactPanel,
    closeArtifactPanel,

    // Sidebar
    isSidebarOpen,
    isSidebarMinimized,
    closeSidebar,
    openSidebar,
    toggleMinimized,
    chatHistory,

    // Report selection
    reportSelection,
    setReportSelection,
    hasSubmittedReport,
    submitReport,

    // Conversation
    currentConversationId,
    isLoadingConversations,
    loadConversation,
    startNewChat,
    retryLastMessage,

    // Property context
    propertyContext,

    // Data sources
    selectedDataSources,
    setSelectedDataSources,

    // Global streaming guard
    isAnyStreamActive,
  } = useChatState(handleConversationChange)

  // First-time-user audience gate for onboarding coachmarks: a user who has no
  // conversations yet. `isLoadingConversations` keeps the answer "unknown" (and
  // thus the cards hidden) until the history has loaded, so nothing flashes at
  // returning users. Client-side proxy for now — swap for a server-side activity
  // flag on the user when one exists, without touching the call sites below.
  const isFirstTimeUser = !isLoadingConversations && chatHistory.length === 0

  // Chat onboarding — three independent coachmarks, shown only to first-time users
  const { visible: addressCalloutVisible, dismiss: dismissAddressCallout } = useCallout('chat-address', { when: isFirstTimeUser })
  const { visible: categoryCalloutVisible, dismiss: dismissCategoryCallout } = useCallout('chat-category', { when: isFirstTimeUser })
  const { visible: sendCalloutVisible, dismiss: dismissSendCallout } = useCallout('chat-send', { when: isFirstTimeUser })
  const { visible: videoBubbleVisible, dismiss: dismissVideoBubble } = useCallout('video-bubble')

  // Keep a ref of currentConversationId for the URL effect to read without depending on it
  const currentConversationIdRef = useRef(currentConversationId)
  useEffect(() => {
    currentConversationIdRef.current = currentConversationId
  }, [currentConversationId])

  // Load conversation from URL param on mount / when URL changes.
  // Skipped when location.state has autoSubmit — in that case the auto-submit
  // effect below sequences the load and submit itself to avoid a race where
  // the loaded messages clobber the just-added streaming placeholder.
  useEffect(() => {
    const hasAutoSubmit = !!(location.state as { autoSubmit?: unknown } | null)?.autoSubmit
    if (hasAutoSubmit) return
    if (urlConversationId && urlConversationId !== currentConversationIdRef.current) {
      loadConversation(urlConversationId)
    }
  }, [urlConversationId, loadConversation, location.state])

  // Auto-submit from payment success redirect
  const autoSubmitHandled = useRef(false)
  useEffect(() => {
    const autoSubmit = (location.state as { autoSubmit?: { postcode?: string; huisnummer?: string; activities?: string[]; message?: string } } | null)?.autoSubmit
    if (!autoSubmit || autoSubmitHandled.current) return
    autoSubmitHandled.current = true

    void (async () => {
      // Pre-fill address and categories
      const newSelection = {
        categories: autoSubmit.activities || [],
        postcode: autoSubmit.postcode || '',
        huisnummer: autoSubmit.huisnummer || '',
      }
      setReportSelection(newSelection)

      // For an existing conversation, fully load it BEFORE submitReport adds
      // the new user + streaming-assistant messages. Without this, a parallel
      // loadConversation from the URL effect could land after submitReport
      // and overwrite the streaming placeholder, leaving the SSE stream's
      // text_delta updates with no message to update.
      if (urlConversationId) {
        await loadConversation(urlConversationId)
      }

      // Clear the navigation state so refresh doesn't re-trigger
      window.history.replaceState({}, document.title)

      // Short settle to let setReportSelection + loadConversation's setState
      // commits flush before submitReport reads them via refs.
      setTimeout(() => {
        submitReport(autoSubmit.message || '', autoSubmit.activities)
      }, 100)
    })()
  }, [location.state, setReportSelection, submitReport, urlConversationId, loadConversation])

  // Key to reset input field when starting new chat
  const [inputResetKey, setInputResetKey] = useState(0)

  // Artifact panel width state (in pixels)
  const [artifactPanelWidth, setArtifactPanelWidth] = useState(DEFAULT_ARTIFACT_WIDTH)

  // Tray categories — separate from top pictogram selection, ephemeral per submission
  const [trayCategories, setTrayCategories] = useState<string[]>([])

  // Check if address is valid (required for all first submissions)
  const hasValidAddress =
    reportSelection.postcode.trim().length >= 6 &&
    reportSelection.huisnummer.trim().length > 0

  // Check if categories are selected (top pictograms OR tray)
  const hasCategories = reportSelection.categories.length > 0 || trayCategories.length > 0
  const hasTrayCategories = trayCategories.length > 0

  // Auto-dismiss each coachmark when its action is completed
  useEffect(() => {
    if (hasValidAddress && addressCalloutVisible) dismissAddressCallout()
  }, [hasValidAddress, addressCalloutVisible, dismissAddressCallout])

  useEffect(() => {
    if (hasCategories && categoryCalloutVisible) dismissCategoryCallout()
  }, [hasCategories, categoryCalloutVisible, dismissCategoryCallout])

  useEffect(() => {
    if (hasSubmittedReport && sendCalloutVisible) dismissSendCallout()
  }, [hasSubmittedReport, sendCalloutVisible, dismissSendCallout])

  // Video bubble: shown only to first-time users (no conversations yet), on the
  // pristine new-chat page, until they ask their first question or create a
  // report — then dismissed forever (persisted per user). Gating on
  // `isFirstTimeUser` keeps it away from existing users who already have chats;
  // `!urlConversationId` keeps it off existing conversations (incl. the window
  // while one is still loading and `messages` is briefly empty).
  const hasAskedQuestion = messages.some((m) => m.role === 'user')
  const showVideoBubble =
    videoBubbleVisible && isFirstTimeUser && !urlConversationId && !hasAskedQuestion && !hasSubmittedReport
  useEffect(() => {
    if ((hasAskedQuestion || hasSubmittedReport) && videoBubbleVisible) dismissVideoBubble()
  }, [hasAskedQuestion, hasSubmittedReport, videoBubbleVisible, dismissVideoBubble])

  // Credit check & buy credits modal
  const { user, credits, refreshUser, logout } = useAuth()
  const { buyCreditsModal, closeBuyCredits } = usePayment()

  // Report checkout modal state
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [checkoutPreview, setCheckoutPreview] = useState<ReportCheckoutPreview | null>(null)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [pendingMessage, setPendingMessage] = useState('')
  const [chatGateMessage, setChatGateMessage] = useState(false)

  // Refresh credits after a *successful* stream completes (picks up
  // auto-replenish top-ups). Skip on error: the backend refunds credits on
  // failure, so there's nothing new to fetch — and on UNAUTHORIZED this
  // refresh would surprise-redirect the user away from the error banner
  // before they can click "Opnieuw inloggen".
  const prevStreamingRef = useRef(false)
  useEffect(() => {
    const justFinished = prevStreamingRef.current && !isStreaming
    prevStreamingRef.current = isStreaming
    if (!justFinished) return

    const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant')
    if (lastAssistant?.error) return

    const timer = setTimeout(() => refreshUser(), 5000)
    return () => clearTimeout(timer)
  }, [isStreaming, refreshUser, messages])
  const [showInsufficientCredits, setShowInsufficientCredits] = useState(false)
  const [isBuyCreditsOpen, setIsBuyCreditsOpen] = useState(false)
  const [reportCosts, setReportCosts] = useState<ReportCostsMap>({})
  const CHAT_COST = 2

  // Sync with global payment context (e.g. triggered from ProfileMenu)
  const modalOpen = isBuyCreditsOpen || buyCreditsModal.isOpen

  // Calculate total cost for selected report categories
  // Use tray categories for follow-ups, top pictogram categories for first submission
  const activeCategories = hasSubmittedReport ? trayCategories : reportSelection.categories
  const totalReportCost = activeCategories.reduce(
    (sum, id) => sum + (reportCosts[id]?.credit_cost || 0), 0
  )

  // Check if user can afford the action
  const requiredCredits = activeCategories.length > 0 ? totalReportCost : CHAT_COST
  const hasEnoughCredits = requiredCredits === 0 || (credits?.total ?? 0) >= requiredCredits

  const handleSend = async (message: string) => {
    setChatGateMessage(false)

    // Gate chat-without-categories for report buyers
    if (activeCategories.length === 0 && user && !user.can_chat) {
      setChatGateMessage(true)
      return
    }

    // Insufficient credits check
    if (!hasEnoughCredits && activeCategories.length > 0) {
      if (user?.user_type === 'subscriber') {
        // Subscriber: open existing BuyCreditsModal
        setShowInsufficientCredits(true)
        return
      } else {
        // Report buyer: show report checkout modal with pricing.
        try {
          const response = await reportCheckoutPreview(activeCategories)
          if (response.success && response.data) {
            setPendingMessage(message)
            setCheckoutPreview(response.data)
            setShowCheckoutModal(true)
          }
        } catch (err) {
          // If preview failed because of an expired session (401), the
          // centralized unauthorized handler in ProtectedRoute is already
          // logging the user out and redirecting to /login. Don't fall back
          // to the misleading "insufficient credits" banner.
          if (err instanceof ApiError && err.statusCode === 401) return
          setShowInsufficientCredits(true)
        }
        return
      }
    }

    if (!hasEnoughCredits) {
      setShowInsufficientCredits(true)
      return
    }

    setShowInsufficientCredits(false)
    if (!hasSubmittedReport && hasValidAddress) {
      // First submission: requires address + (message or categories)
      if (message.trim() || hasCategories) {
        submitReport(message)
      }
    } else if (hasSubmittedReport && hasTrayCategories) {
      // Follow-up with tray categories: generate new report
      submitReport(message, trayCategories)
      setTrayCategories([])
    } else if (hasSubmittedReport && message.trim()) {
      // Follow-up chat message (no categories)
      addUserMessage(message)
    }
  }

  // Handle report checkout payment
  const handleCheckoutPay = useCallback(async () => {
    setCheckoutLoading(true)
    try {
      const response = await createReportCheckout(
        activeCategories,
        reportSelection.postcode,
        reportSelection.huisnummer,
        pendingMessage || undefined,
        currentConversationId || undefined,
      )
      if (response.success && response.data) {
        window.location.href = response.data.checkout_url
      } else {
        setCheckoutLoading(false)
      }
    } catch {
      setCheckoutLoading(false)
      setShowCheckoutModal(false)
    }
  }, [activeCategories, reportSelection.postcode, reportSelection.huisnummer, pendingMessage, currentConversationId])

  const handleNewChat = () => {
    startNewChat()
    navigate('/chat', { replace: true })
    setInputResetKey((prev) => prev + 1) // Clear the input field
    setArtifactPanelWidth(DEFAULT_ARTIFACT_WIDTH) // Reset panel width
  }

  // Handle the action button on a message error banner.
  // Routing is driven by the structured error code from the backend
  // (see BACKEND_STREAMING_ERROR_CONTRACT.md §4).
  const handleErrorAction = useCallback(async (code: StreamErrorCode) => {
    switch (code) {
      case 'UNAUTHORIZED':
      case 'NOT_AUTHENTICATED':
        // Stash the current path in sessionStorage. We can't rely on React
        // Router state alone because ProtectedRoute fires its own redirect to
        // /login (without our errorDriven flag) the moment logout() clears
        // the user — that redirect can win the race and clobber our state.
        // sessionStorage sidesteps that timing entirely.
        sessionStorage.setItem(
          'errorDrivenLogoutPath',
          `${location.pathname}${location.search}`
        )
        await logout()
        navigate('/login', { replace: true })
        return

      case 'CHAT_REQUIRES_SUBSCRIPTION':
        // Open BuyCreditsModal — the Credit Packs tab is auto-hidden for
        // report_buyer users, so they only see Abonnementen.
        setIsBuyCreditsOpen(true)
        return

      case 'INSUFFICIENT_CREDITS':
        if (user?.user_type === 'subscriber') {
          setIsBuyCreditsOpen(true)
        } else if (activeCategories.length > 0) {
          // Report buyer with a category selected: open the EUR checkout modal.
          try {
            const response = await reportCheckoutPreview(activeCategories)
            if (response.success && response.data) {
              setCheckoutPreview(response.data)
              setShowCheckoutModal(true)
            }
          } catch {
            setIsBuyCreditsOpen(true)
          }
        } else {
          setIsBuyCreditsOpen(true)
        }
        return

      case 'RATE_LIMITED':
      case 'INTERNAL_ERROR':
      case 'NETWORK_ERROR':
      case 'STREAM_DISCONNECTED':
      case 'EMPTY_RESPONSE':
        retryLastMessage()
        return

      case 'INVALID_INPUT':
        // No automatic action — user has to correct the input themselves.
        return
    }
  }, [navigate, location, user, activeCategories, retryLastMessage, logout])

  return (
  <>
    <ChatContainer
      isSidebarOpen={isSidebarOpen}
      isSidebarMinimized={isSidebarMinimized}
      isArtifactPanelOpen={isArtifactPanelOpen}
      artifactPanelWidth={artifactPanelWidth}
      onCloseSidebar={closeSidebar}
      onOpenSidebar={openSidebar}
      sidebar={
        <ChatSidebar
          chatHistory={chatHistory}
          onNewChat={handleNewChat}
          onClose={closeSidebar}
          onSelectConversation={(id) => navigate(`/chat/${id}`)}
          activeConversationId={urlConversationId || currentConversationId}
          isMinimized={isSidebarMinimized}
          onToggleMinimized={toggleMinimized}
        />
      }
      chatArea={
        <ChatArea>
          <div className="relative flex flex-col h-full">
            {/* Scrollable content area - ReportSelector and Messages together */}
            <div className="flex-1 overflow-y-auto">
              {/* Report Selector */}
              <ReportSelector
                onSelectionChange={setReportSelection}
                addressDisabled={hasSubmittedReport}
                categoriesDisabled={hasSubmittedReport}
                initialSelection={reportSelection}
                onReportCostsLoaded={setReportCosts}
                addressCallout={!hasSubmittedReport && addressCalloutVisible ? (
                  <StepCallout
                    title={t.onboarding.chat.step1.title}
                    body={t.onboarding.chat.step1.body}
                    onDismiss={dismissAddressCallout}
                  />
                ) : undefined}
                categoryCallout={!hasSubmittedReport && categoryCalloutVisible ? (
                  <StepCallout
                    title={t.onboarding.chat.step2.title}
                    body={t.onboarding.chat.step2.body}
                    onDismiss={dismissCategoryCallout}
                  />
                ) : undefined}
              />

              {/* Property Context - show after submission when data is available */}
              {hasSubmittedReport && propertyContext && (
                <PropertyContextCard context={propertyContext} />
              )}

              {/* Messages - only show after submission */}
              {hasSubmittedReport && (
                <MessageList
                  messages={messages}
                  onArtifactClick={openArtifactPanel}
                  onErrorAction={handleErrorAction}
                />
              )}
            </div>

            {/* Report cost message - shown when categories selected via tray */}
            {hasSubmittedReport && hasTrayCategories && totalReportCost > 0 && (
              <p className="text-sm text-foreground-secondary text-center py-2">
                {interpolate(t.payment.reportCost, { amount: String(totalReportCost) })}
              </p>
            )}

            {/* Chat requires subscription banner */}
            {chatGateMessage && (
              <div className="mx-4 mb-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800 text-center">
                {t.payment.chatRequiresSubscription}
              </div>
            )}

            {/* Insufficient credits banner — only shown after Send is clicked */}
            {showInsufficientCredits && (
              <InsufficientCreditsBanner
                creditsNeeded={requiredCredits}
                creditsAvailable={credits?.total ?? 0}
                onBuyCredits={() => {
                  setShowInsufficientCredits(false)
                  setIsBuyCreditsOpen(true)
                }}
                onDismiss={() => setShowInsufficientCredits(false)}
              />
            )}

            {/* Chat Input area - fixed at bottom */}
            <ChatInput
              onSend={handleSend}
              isStreaming={isStreaming}
              disabled={isAnyStreamActive || (!hasSubmittedReport && !hasValidAddress)}
              allowEmptySend={hasValidAddress && (hasSubmittedReport ? hasTrayCategories : hasCategories)}
              resetKey={inputResetKey}
              selectedSources={selectedDataSources}
              onSourcesChange={setSelectedDataSources}
              sendCallout={!hasSubmittedReport && sendCalloutVisible ? (
                <StepCallout
                  title={t.onboarding.chat.step3.title}
                  body={t.onboarding.chat.step3.body}
                  onDismiss={dismissSendCallout}
                />
              ) : undefined}
              placeholder={
                hasSubmittedReport
                  ? t.chat.input.placeholderFollowUp
                  : hasValidAddress
                    ? hasCategories
                      ? t.chat.input.placeholderWithCategories
                      : t.chat.input.placeholderDefault
                    : t.chat.input.placeholderNoAddress
              }
              categoryTray={
                hasSubmittedReport && !isStreaming ? (
                  <CategoryTray
                    selectedCategories={trayCategories}
                    onCategoryToggle={(id) => {
                      setTrayCategories(prev =>
                        prev.includes(id)
                          ? prev.filter(c => c !== id)
                          : [...prev, id]
                      )
                    }}
                    reportCosts={reportCosts}
                  />
                ) : undefined
              }
            />

            {/* Demo video bubble — anchored to the chat section's bottom-left */}
            {showVideoBubble && <VideoBubble />}
          </div>
        </ChatArea>
      }
      artifactPanel={
        <ArtifactPanel
          artifact={activeArtifact || streamingArtifact}
          isOpen={isArtifactPanelOpen}
          onClose={closeArtifactPanel}
          panelWidth={artifactPanelWidth}
          onWidthChange={setArtifactPanelWidth}
          conversationId={currentConversationId}
          propertyContext={propertyContext}
        />
      }
    />
    <BuyCreditsModal
      isOpen={modalOpen}
      onClose={() => {
        setIsBuyCreditsOpen(false)
        closeBuyCredits()
      }}
      returnTo={buyCreditsModal.returnTo || (currentConversationId ? `/chat/${currentConversationId}` : '/chat')}
    />
    <ReportCheckoutModal
      isOpen={showCheckoutModal}
      onClose={() => setShowCheckoutModal(false)}
      preview={checkoutPreview}
      onPay={handleCheckoutPay}
      isLoading={checkoutLoading}
    />
  </>
  )
}
