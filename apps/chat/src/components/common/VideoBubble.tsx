import { useState, useRef, useEffect } from 'react'
import { HiPlay, HiX } from 'react-icons/hi'
import { t } from '@/lib/i18n'

export function VideoBubble() {
  const [isOpen, setIsOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Do not autoplay — the video appears paused and the user starts it with
  // the native play button. Reset to the start when the popup is closed.
  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [isOpen])

  return (
    <>
      {/* Bubble — bottom-left of the chat section */}
      <div className="absolute bottom-6 left-6 z-50 w-64">
        <button
          onClick={() => setIsOpen(true)}
          aria-label={t.home.videoBubble.label}
          className="animate-bubble-pulse flex w-full items-center gap-2 rounded-full bg-accent-orange px-3 py-2 text-sm font-medium text-white shadow-lg transition-opacity hover:opacity-90"
        >
          <HiPlay className="h-4 w-4 shrink-0" />
          <span>{t.home.videoBubble.label}</span>
        </button>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div className="absolute inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}

      {/* Video popup */}
      {isOpen && (
        <div className="absolute bottom-20 left-6 z-50 w-64 overflow-hidden rounded-xl shadow-2xl ring-1 ring-border">
          <div className="relative">
            <button
              onClick={() => setIsOpen(false)}
              aria-label={t.home.videoBubble.closeLabel}
              className="absolute right-2 top-2 z-10 rounded-full bg-black/50 p-1 text-white transition-colors hover:bg-black/70"
            >
              <HiX className="h-5 w-5" />
            </button>
            <video
              ref={videoRef}
              controls
              playsInline
              className="w-full"
              src="/assets/videos/app-demo.mp4"
            />
          </div>
        </div>
      )}
    </>
  )
}
