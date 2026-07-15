import type {
  StreamEvent,
  Message,
  Artifact,
  ArtifactType,
} from '@/types/chat'
import { sampleTextResponse } from '@/data/mockResponses'
import sampleReportMarkdown from '@/data/sampleReport.md?raw'

// Configuration for streaming simulation
const STREAMING_CONFIG = {
  // Delay between text chunks (ms)
  textChunkDelay: 30,
  // Delay between artifact chunks (ms)
  artifactChunkDelay: 5,
  // Size of text chunks (characters)
  textChunkSize: 15,
  // Size of artifact chunks (characters)
  artifactChunkSize: 200,
  // Delay before starting response (ms)
  initialDelay: 500,
  // Delay after text before artifact (ms)
  artifactStartDelay: 300,
}

// Event callback type
type EventCallback = (event: StreamEvent) => void

// Stream controller for cancellation
export interface StreamController {
  abort: () => void
  isAborted: boolean
}

/**
 * Creates a mock streaming service that simulates SSE behavior
 * Returns a controller that can be used to abort the stream
 */
export function createMockStream(
  prompt: string,
  onEvent: EventCallback
): StreamController {
  let aborted = false
  const controller: StreamController = {
    abort: () => {
      aborted = true
    },
    get isAborted() {
      return aborted
    },
  }

  // Start streaming in background
  streamResponse(prompt, onEvent, controller)

  return controller
}

/**
 * Main streaming function - simulates SSE events with realistic delays
 */
async function streamResponse(
  prompt: string,
  onEvent: EventCallback,
  controller: StreamController
): Promise<void> {
  const messageId = `msg_${Date.now()}`
  const artifactId = `art_${Date.now()}`

  // Helper to check if aborted
  const checkAborted = () => controller.isAborted

  // Helper for delays
  const delay = (ms: number) =>
    new Promise<void>((resolve) => {
      const timeout = setTimeout(resolve, ms)
      // Check for abort during delay
      const checkInterval = setInterval(() => {
        if (checkAborted()) {
          clearTimeout(timeout)
          clearInterval(checkInterval)
          resolve()
        }
      }, 50)
    })

  try {
    // Initial delay
    await delay(STREAMING_CONFIG.initialDelay)
    if (checkAborted()) return

    // Message start
    onEvent({ type: 'message_start', messageId })

    // Generate contextual response based on prompt
    const textResponse = generateTextResponse(prompt)

    // Stream text in chunks
    const textChunks = chunkString(textResponse, STREAMING_CONFIG.textChunkSize)
    for (const chunk of textChunks) {
      if (checkAborted()) return
      onEvent({ type: 'text_delta', delta: chunk })
      await delay(STREAMING_CONFIG.textChunkDelay)
    }

    // Delay before artifact
    await delay(STREAMING_CONFIG.artifactStartDelay)
    if (checkAborted()) return

    // Artifact start
    const artifactTitle = generateArtifactTitle(prompt)
    onEvent({
      type: 'artifact_start',
      artifactId,
      artifactType: 'markdown',
      title: artifactTitle,
    })

    // Stream artifact markdown in chunks
    const markdownContent = generateReportMarkdown(prompt)
    const htmlChunks = chunkString(markdownContent, STREAMING_CONFIG.artifactChunkSize)
    for (const chunk of htmlChunks) {
      if (checkAborted()) return
      onEvent({ type: 'artifact_delta', artifactId, delta: chunk })
      await delay(STREAMING_CONFIG.artifactChunkDelay)
    }

    // Artifact end
    if (checkAborted()) return
    onEvent({ type: 'artifact_end', artifactId })

    // Message end
    onEvent({
      type: 'message_end',
      messageId,
      usage: { tokens: Math.floor(Math.random() * 1000) + 500 },
    })

    // Done
    onEvent({ type: 'done' })
  } catch (error) {
    if (!checkAborted()) {
      onEvent({
        type: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }
}

/**
 * Split string into chunks of specified size
 */
function chunkString(str: string, size: number): string[] {
  const chunks: string[] = []
  for (let i = 0; i < str.length; i += size) {
    chunks.push(str.slice(i, i + size))
  }
  return chunks
}

/**
 * Generate contextual text response based on prompt
 */
function generateTextResponse(_prompt: string): string {
  // Always return the default technical report response
  return sampleTextResponse
}

/**
 * Generate artifact title based on prompt
 */
function generateArtifactTitle(_prompt: string): string {
  return 'Woninganalyse Rapport'
}

/**
 * Generate markdown report (uses sample for now, could be customized per prompt)
 */
function generateReportMarkdown(_prompt: string): string {
  // For now, return the sample markdown
  // In a real implementation, this could generate different reports based on prompt
  return sampleReportMarkdown
}

/**
 * Utility: Create a complete message object from stream events
 * Useful for reconstructing the final message after streaming completes
 */
export function buildMessageFromEvents(
  events: StreamEvent[],
  role: 'assistant' = 'assistant'
): { message: Message; artifact: Artifact | null } {
  let messageId = ''
  let content = ''
  let artifactId = ''
  let artifactType: ArtifactType = 'html'
  let artifactTitle = ''
  let artifactContent = ''

  for (const event of events) {
    switch (event.type) {
      case 'message_start':
        messageId = event.messageId
        break
      case 'text_delta':
        content += event.delta
        break
      case 'artifact_start':
        artifactId = event.artifactId
        artifactType = event.artifactType
        artifactTitle = event.title
        break
      case 'artifact_delta':
        artifactContent += event.delta
        break
    }
  }

  const artifact: Artifact | null = artifactId
    ? {
        id: artifactId,
        messageId,
        type: artifactType,
        title: artifactTitle,
        content: artifactContent,
        status: 'complete',
      }
    : null

  const message: Message = {
    id: messageId,
    role,
    content,
    blocks: [
      { type: 'text', content },
      ...(artifact
        ? [
            {
              type: 'artifact' as const,
              artifactId: artifact.id,
              artifactType: artifact.type,
              title: artifact.title,
            },
          ]
        : []),
    ],
    artifacts: artifact ? [artifact] : [],
    createdAt: new Date().toISOString(),
  }

  return { message, artifact }
}
