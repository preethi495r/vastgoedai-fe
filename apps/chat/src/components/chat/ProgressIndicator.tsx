import { useState } from 'react'
import type { ProgressStep } from '@/types/chat'

interface ProgressIndicatorProps {
  steps: ProgressStep[]
  collapsed?: boolean
}

/**
 * Pipeline progress indicator with collapse behavior.
 *
 * Uses stable DOM rendering for status icons (all 4 states always mounted,
 * toggled via CSS opacity) to prevent React removeChild errors during
 * rapid SSE updates.
 *
 * When `collapsed` is true, shows a compact summary bar. Users can click
 * to expand/collapse the full step list. Accepts any extra fields on
 * ProgressStep without breaking.
 */
export function ProgressIndicator({ steps, collapsed = false }: ProgressIndicatorProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (steps.length === 0) return null

  const completedCount = steps.filter(s => s.status === 'complete').length
  const totalCount = steps.length
  const allComplete = completedCount === totalCount && totalCount > 0
  const activeStep = steps.find(s => s.status === 'in_progress')
  const showSteps = !collapsed || isExpanded

  return (
    <div className={collapsed ? 'mb-2' : ''}>
      <div className="overflow-hidden">
          {/* Collapsed summary bar */}
          {collapsed && (
            <button
              onClick={() => setIsExpanded(prev => !prev)}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-left hover:bg-taupe-100 rounded-lg transition-colors duration-150"
            >
              <CollapsedStatusIcon allComplete={allComplete} />

              <span className="text-xs text-foreground-muted flex-1 truncate">
                {allComplete
                  ? `${completedCount} stappen voltooid`
                  : activeStep
                    ? activeStep.title
                    : `${completedCount}/${totalCount} stappen`}
              </span>

              {!allComplete && (
                <div className="w-12 h-1 bg-border rounded-full overflow-hidden flex-shrink-0">
                  <div
                    className="h-full bg-[#6a281d] rounded-full transition-all duration-500"
                    style={{ width: `${(completedCount / totalCount) * 100}%` }}
                  />
                </div>
              )}

              <svg
                className={`w-3.5 h-3.5 text-foreground-muted flex-shrink-0 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}

          {/* Expandable steps list — uses CSS grid for smooth height animation */}
          <div
            className={`progress-steps-container ${
              showSteps ? 'progress-steps-expanded' : 'progress-steps-collapsed'
            }`}
          >
            <div>
              <div className={`px-4 py-3 ${collapsed && isExpanded ? 'border-t border-border' : ''}`}>
                {!collapsed && (
                  <div className="text-xs font-medium text-foreground-muted uppercase tracking-wide mb-3">
                    Uw vraag beantwoorden...
                  </div>
                )}

                <div className="space-y-2">
                  {steps.map((step, index) => (
                    <ProgressStepRow key={step.step} step={step} index={index} />
                  ))}
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  )
}

/**
 * Stable DOM status icon for the collapsed summary bar.
 * Both spinner and checkmark are always mounted; visibility toggled via opacity.
 */
function CollapsedStatusIcon({ allComplete }: { allComplete: boolean }) {
  return (
    <div className="w-4 h-4 flex-shrink-0 relative">
      <svg
        className={`absolute inset-0 text-[#6a281d] transition-opacity duration-200 ${
          allComplete ? 'opacity-0' : 'opacity-100 animate-spin'
        }`}
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity="0.15" />
        <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <svg
        className={`absolute inset-0 text-green-500 transition-opacity duration-200 ${
          allComplete ? 'opacity-100' : 'opacity-0'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
  )
}

function ProgressStepRow({ step, index }: { step: ProgressStep; index: number }) {
  return (
    <div
      className="flex items-center gap-3 animate-step-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <StepStatusIcon status={step.status} />

      <div className="flex-1 min-w-0">
        <div
          className={`text-sm font-medium transition-colors duration-200 ${
            step.status === 'complete'
              ? 'text-foreground'
              : step.status === 'in_progress'
                ? 'animate-shimmer'
                : step.status === 'error'
                  ? 'text-red-500'
                  : 'text-foreground-muted'
          }`}
        >
          {step.title}
        </div>

        {step.summary && (
          <div className="text-xs text-foreground-muted truncate">{step.summary}</div>
        )}
      </div>
    </div>
  )
}

/**
 * Stable DOM status icon — all 4 states are always rendered in the DOM,
 * visibility toggled via CSS opacity transitions.
 *
 * This prevents React removeChild reconciliation errors that occurred when
 * switching between different SVG structures (e.g., spinner with circle+path
 * vs checkmark with just path) during rapid SSE progress events.
 */
function StepStatusIcon({ status }: { status: ProgressStep['status'] }) {
  return (
    <div className="w-5 h-5 flex-shrink-0 relative">
      {/* Pending — dashed circle */}
      <svg
        className={`absolute inset-0 text-foreground-muted transition-opacity duration-200 ${
          status === 'pending' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <circle cx="12" cy="12" r="8" strokeDasharray="4 4" />
      </svg>

      {/* In progress — thin arc spinner */}
      <svg
        className={`absolute inset-0 text-[#6a281d] transition-opacity duration-200 ${
          status === 'in_progress' ? 'opacity-100 animate-spin' : 'opacity-0 pointer-events-none'
        }`}
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity="0.15" />
        <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Complete — checkmark */}
      <svg
        className={`absolute inset-0 text-green-500 transition-opacity duration-200 ${
          status === 'complete' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>

      {/* Error — X mark */}
      <svg
        className={`absolute inset-0 text-red-500 transition-opacity duration-200 ${
          status === 'error' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </div>
  )
}
