import type { ChatHistoryGroup } from '@/types/chat'
import { ChatHistoryItem } from './ChatHistoryItem'

interface ChatHistoryListProps {
  groups: ChatHistoryGroup[]
  currentChatId?: string | null
  onSelectChat?: (chatId: string) => void
}

/**
 * Grouped list of chat history items
 */
export function ChatHistoryList({
  groups,
  currentChatId,
  onSelectChat,
}: ChatHistoryListProps) {
  if (groups.length === 0) {
    return (
      <div className="px-4 py-8 text-center text-foreground-muted text-sm">
        Geen eerdere chats
      </div>
    )
  }

  return (
    <div className="py-2">
      {groups.map((group) => (
        <div key={group.label} className="mb-4">
          {/* Group label */}
          <div className="px-4 py-2 text-xs font-medium text-foreground-muted uppercase tracking-wider">
            {group.label}
          </div>

          {/* Chat items */}
          <div className="space-y-0.5">
            {group.items.map((chat) => (
              <ChatHistoryItem
                key={chat.id}
                chat={chat}
                isActive={currentChatId === chat.id}
                onClick={() => onSelectChat?.(chat.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
