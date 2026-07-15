/**
 * Animated typing indicator (three bouncing dots)
 */
export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-2 py-1">
      <div
        className="w-2 h-2 bg-[#6a281d] rounded-full animate-typing-bounce"
        style={{ animationDelay: '0ms' }}
      />
      <div
        className="w-2 h-2 bg-[#6a281d] rounded-full animate-typing-bounce"
        style={{ animationDelay: '150ms' }}
      />
      <div
        className="w-2 h-2 bg-[#6a281d] rounded-full animate-typing-bounce"
        style={{ animationDelay: '300ms' }}
      />
    </div>
  )
}
