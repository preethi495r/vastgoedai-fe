// Chat-related TypeScript types

// Property context from BAG API (building data for display)
export interface PropertyContext {
  address: string
  postcode: string
  municipality: string
  gemeente_code?: string

  // Address components (needed for filename generation)
  street_name?: string
  house_number?: string
  house_number_addition?: string | null
  house_letter?: string | null

  living_area_m2?: number | null
  footprint_area_m2?: number | null
  build_year?: number | null
  building_age?: number | null
  usage_purpose?: string | null
  woningtype?: string | null
  coordinates_rd?: { x: number; y: number } | null
  pdok_viewer_link?: string | null
  bag_3d_link?: string | null

  // Building information
  aantal_verblijfsobjecten_in_pand?: number | null
  building_count?: number | null
  building_status?: string | null
  estimated_floors?: number | null

  // Parcel
  parcel_area_m2?: number | null
  perceel_oppervlakte_m2?: number | null
  parcel_id?: number | null

  // Monument flags and details
  is_beschermd_gezicht?: boolean | null
  is_gemeentelijk_monument?: boolean | null
  is_rijksmonument?: boolean | null
  is_unesco?: boolean | null
  monument_number?: string | null
  monument_protection_date?: string | null
  monument_register_url?: string | null
  monument_type?: string | null

  // Valuation
  geschatte_prijs_per_m2?: number | null
  geschatte_waarde?: number | null
  woz_peildatum?: string | null
  woz_waarde?: number | null
}

// Citation data sources
export type CitationDataSource = 'omgevingsloket' | 'overheid' | 'ruimtelijke' | 'pdok' | 'kadaster'

// Citation from backend
export interface Citation {
  documentName: string
  documentUrl: string
  citedText: string
  chunkId: string
  dataSource: CitationDataSource
  sectionName?: string
}

// Message roles
export type MessageRole = 'user' | 'assistant' | 'system'

// Artifact types
export type ArtifactType = 'html' | 'code' | 'svg' | 'markdown'

// Streaming status
export type StreamingStatus = 'idle' | 'streaming' | 'complete' | 'error'

// Streaming error codes — see BACKEND_STREAMING_ERROR_CONTRACT.md
export type StreamErrorCode =
  // Backend-emitted (HTTP or SSE error event)
  | 'UNAUTHORIZED'
  | 'CHAT_REQUIRES_SUBSCRIPTION'
  | 'INSUFFICIENT_CREDITS'
  | 'INVALID_INPUT'
  | 'RATE_LIMITED'
  | 'INTERNAL_ERROR'
  // Frontend-synthesised (network, auth, transport)
  | 'NOT_AUTHENTICATED'
  | 'NETWORK_ERROR'
  | 'STREAM_DISCONNECTED'
  | 'EMPTY_RESPONSE'
  | 'REPORT_NOT_RECOVERED'

export interface StreamError {
  code: StreamErrorCode
  message: string
  retryAfterSeconds?: number
}

// Progress step for pipeline visualization
export interface ProgressStep {
  step: number
  title: string
  status: 'pending' | 'in_progress' | 'complete' | 'error'
  summary?: string
}

// Block types for structured content
export type BlockType = 'text' | 'sources' | 'map' | 'artifact' | 'chart' | 'image' | 'table' | 'file'

// Base block interface
export interface BaseBlock {
  id?: string
  type: BlockType
}

// Text block
export interface TextBlock extends BaseBlock {
  type: 'text'
  content: string
}

// Source item for sources block
export interface SourceItem {
  url: string
  title: string
  favicon?: string
  domain?: string
  snippet?: string
}

// Sources block
export interface SourcesBlock extends BaseBlock {
  type: 'sources'
  sources: SourceItem[]
}

// Map marker
export interface MapMarker {
  lat: number
  lng: number
  label?: string
}

// Map block
export interface MapBlock extends BaseBlock {
  type: 'map'
  center: { lat: number; lng: number }
  zoom?: number
  markers: MapMarker[]
  imageUrl?: string
}

// Artifact reference block (displayed in message)
export interface ArtifactBlock extends BaseBlock {
  type: 'artifact'
  artifactId: string
  artifactType: ArtifactType
  title: string
}

// Chart block
export interface ChartBlock extends BaseBlock {
  type: 'chart'
  chartType: 'bar' | 'line' | 'pie' | 'area'
  title?: string
  data: Array<{ label: string; value: number }>
  options?: Record<string, unknown>
}

// Union type for all blocks
export type ContentBlock = TextBlock | SourcesBlock | MapBlock | ArtifactBlock | ChartBlock

// Artifact (full content)
export interface Artifact {
  id: string
  messageId?: string
  type: ArtifactType
  title: string
  content: string
  version?: number
  createdAt?: string
  status?: 'streaming' | 'complete'
}

// Message
export interface Message {
  id: string
  conversationId?: string
  role: MessageRole
  content: string
  blocks?: ContentBlock[]
  artifacts?: Artifact[]
  citations?: Citation[]
  createdAt?: string
  metadata?: Record<string, unknown>
  status?: StreamingStatus
  progressSteps?: ProgressStep[]
  feedback_helpful?: boolean | null
  feedback_text?: string | null
  /** Set when streaming this assistant message terminated with an error. */
  error?: StreamError
}

// Message feedback
export interface MessageFeedback {
  messageId: string
  feedback_helpful: boolean | null
  feedback_text: string | null
}

// Conversation
export interface Conversation {
  id: string
  userId?: string
  title: string
  createdAt: string
  updatedAt: string
  messages?: Message[]
}

// Chat history item (for sidebar display)
export interface ChatHistoryItem {
  id: string
  title: string
  preview?: string
  createdAt: string
  updatedAt: string
}

// Chat history grouped by date
export interface ChatHistoryGroup {
  label: string // e.g., "Today", "Yesterday", "Previous 7 Days"
  items: ChatHistoryItem[]
}

// Chat state
export interface ChatState {
  // Current conversation
  currentConversationId: string | null

  // Messages in current conversation
  messages: Message[]

  // Streaming state
  status: StreamingStatus
  streamingMessageId: string | null

  // Active artifact (displayed in right panel)
  activeArtifact: Artifact | null

  // UI state
  sidebarOpen: boolean
  artifactPanelOpen: boolean
}

// SSE Event types
export interface MessageStartEvent {
  type: 'message_start'
  messageId: string
}

export interface TextDeltaEvent {
  type: 'text_delta'
  delta: string
}

export interface ArtifactStartEvent {
  type: 'artifact_start'
  artifactId: string
  artifactType: ArtifactType
  title: string
}

export interface ArtifactDeltaEvent {
  type: 'artifact_delta'
  artifactId: string
  delta: string
}

export interface ArtifactEndEvent {
  type: 'artifact_end'
  artifactId: string
}

export interface MessageEndEvent {
  type: 'message_end'
  messageId: string
  usage?: { tokens: number }
}

export interface DoneEvent {
  type: 'done'
}

export interface ErrorEvent {
  type: 'error'
  error: string
}

// Citation event from backend
export interface CitationStreamEvent {
  type: 'citation'
  documentName: string
  documentUrl: string
  citedText: string
  chunkId: string
  dataSource: CitationDataSource
  sectionName?: string
}

// Progress event from backend (pipeline steps 1-5)
export interface ProgressStreamEvent {
  type: 'progress'
  step: number
  title: string
  status: 'in_progress' | 'complete' | 'error'
  summary?: string
}

// Union type for all SSE events
export type StreamEvent =
  | MessageStartEvent
  | TextDeltaEvent
  | ArtifactStartEvent
  | ArtifactDeltaEvent
  | ArtifactEndEvent
  | MessageEndEvent
  | DoneEvent
  | ErrorEvent
  | CitationStreamEvent
  | ProgressStreamEvent

// Pipeline progress state for UI
export interface PipelineProgress {
  currentStep: number
  steps: ProgressStep[]
}
