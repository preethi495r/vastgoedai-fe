import { HiChat } from 'react-icons/hi'
import type { ChatHistoryItem as ChatHistoryItemType } from '@/types/chat'

interface ChatHistoryItemProps {
  chat: ChatHistoryItemType
  isActive?: boolean
  onClick?: () => void
}

/**
 * Single chat history item in the sidebar
 */
export function ChatHistoryItem({
  chat,
  isActive = false,
  onClick,
}: ChatHistoryItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full px-4 py-3 text-left transition-colors flex items-start gap-3
        hover:bg-background-white/50
        ${isActive ? 'bg-background-white/70' : ''}
      `}
    >
      {/* Icon */}
      <div className="flex-shrink-0 mt-0.5">
        <HiChat className="w-4 h-4 text-foreground-muted" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-foreground truncate">
          {chat.title}
        </div>
        {chat.preview && (
          <div className="text-xs text-foreground-muted truncate mt-0.5">
            {chat.preview}
          </div>
        )}
      </div>
    </button>
  )
}
