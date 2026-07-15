/**
 * Chat Service
 *
 * Handles chat and conversation API calls.
 */

import { apiClient, tokenStorage } from './apiClient'
import { API_BASE_URL, ENDPOINTS } from '@/config'
import type { PropertyContext } from '@/types/chat'

// Types for chat service
export interface ConversationListItem {
  id: string
  title: string
  created_at: string
  updated_at: string
  message_count: number
}

export interface ConversationMessage {
  id: string
  role: string
  content: string
  created_at: string
  citations?: Array<{
    document_name: string
    document_url: string
    cited_text: string
    chunk_id: string
    data_source: string
    section_name: string
  }>
  artifacts?: Array<{
    id: string
    type: string
    title: string
    content: string
  }>
  feedback_helpful?: boolean | null
  feedback_text?: string | null
  feedback_at?: string | null
}

export interface ConversationDetail {
  id: string
  title: string
  mode: string
  messages: ConversationMessage[]
  standalone_context?: {
    postcode?: string
    huisnummer?: string
    categories?: string[]
    weergavenaam?: string
  }
  property_context?: PropertyContext
}

export interface ChatMessageResponse {
  message: {
    id: string
    role: string
    content: string
    artifacts: Array<{
      id: string
      type: string
      title: string
      content: string
    }>
  }
  conversation: {
    id: string
    title: string
  }
}

/**
 * Send a chat message
 */
export async function sendMessage(
  message: string,
  conversationId?: string,
  context?: {
    categories?: string[]
    postcode?: string
    huisnummer?: string
  }
): Promise<{ success: boolean; data: ChatMessageResponse }> {
  return apiClient.post(ENDPOINTS.CHAT.SEND, {
    message,
    conversation_id: conversationId,
    ...context,
  })
}

/**
 * List user's conversations
 */
export async function listConversations(): Promise<{
  success: boolean
  data: { conversations: ConversationListItem[] }
}> {
  return apiClient.get(ENDPOINTS.CHAT.CONVERSATIONS)
}

/**
 * Get a single conversation with messages
 */
export async function getConversation(
  conversationId: string
): Promise<{
  success: boolean
  data: { conversation: ConversationDetail }
}> {
  return apiClient.get(ENDPOINTS.CHAT.CONVERSATION(conversationId))
}

/**
 * Create a new conversation
 */
export async function createConversation(
  title?: string,
  propertyContext?: Record<string, unknown>
): Promise<{
  success: boolean
  data: { conversation: { id: string; title: string } }
}> {
  return apiClient.post(ENDPOINTS.CHAT.CONVERSATIONS, {
    title,
    property_context: propertyContext,
  })
}

/**
 * Update conversation title
 */
export async function updateConversation(
  conversationId: string,
  title: string
): Promise<{
  success: boolean
  data: { conversation: { id: string; title: string } }
}> {
  return apiClient.patch(ENDPOINTS.CHAT.CONVERSATION(conversationId), { title })
}

/**
 * Delete a conversation
 */
export async function deleteConversation(
  conversationId: string
): Promise<{ success: boolean }> {
  return apiClient.delete(ENDPOINTS.CHAT.CONVERSATION(conversationId))
}

/**
 * Download a conversation report as PDF.
 *
 * Uses raw fetch (not apiClient) because the response is binary, not JSON.
 * Auth token is attached manually from tokenStorage.
 * Filename is provided by the caller (built from property context).
 */
export async function downloadReport(
  conversationId: string,
  artifactId: string,
  filename: string,
): Promise<void> {
  const token = tokenStorage.getAccessToken()
  const url = `${API_BASE_URL}${ENDPOINTS.CHAT.REPORT_DOWNLOAD(conversationId, artifactId)}`

  const response = await fetch(url, {
    method: 'GET',
    headers: token ? { 'Authorization': `Bearer ${token}` } : {},
  })

  if (!response.ok) {
    throw new Error('Download failed')
  }

  // Trigger browser download from blob
  const blob = await response.blob()
  const blobUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = blobUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(blobUrl)
}

/**
 * Submit feedback for an assistant message
 */
export async function submitFeedback(
  messageId: string,
  feedback: { feedback_helpful?: boolean | null; feedback_text?: string | null }
): Promise<{
  success: boolean
  data: { feedback_helpful: boolean | null; feedback_text: string | null; feedback_at: string }
}> {
  return apiClient.patch(ENDPOINTS.CHAT.FEEDBACK(messageId), feedback)
}

// Export as object for convenient importing
export const chatService = {
  sendMessage,
  listConversations,
  getConversation,
  createConversation,
  updateConversation,
  deleteConversation,
  downloadReport,
  submitFeedback,
}
