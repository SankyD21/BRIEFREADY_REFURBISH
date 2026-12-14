'use client'

import {
  ClipboardPaste,
  FileText,
  Layers,
  ScanSearch,
  SearchCheck,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { MarkerCheck, MarkerNote } from '@/components/marker-annotations'
import { cn } from '@/lib/utils'

export type WorkflowStep = {
  number: string
  title: string
  description: string
  note: string
  iconName: 'paste' | 'scan' | 'layers' | 'verify' | 'brief'
}

const ICONS: Record<WorkflowStep['iconName'], LucideIcon> = {
  paste: ClipboardPaste,
  scan: ScanSearch,
  layers: Layers,
  verify: SearchCheck,
  brief: FileText,
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Paste request',
    description: 'The original client message goes in as-is.',
    note: 'raw text',
    iconName: 'paste',
  },
  {
    number: '02',
    title: 'AI analysis',
    description: 'The model reads the request and extracts requirements.',
    note: 'extracts scope',
    iconName: 'scan',
  },
  {
    number: '03',
    title: 'Classify requirements',
    description: 'Each item is marked Confirmed, Unclear, or Missing.',
    note: '3 buckets',
    iconName: 'layers',
  },
  {
    number: '04',
    title: 'Verify quotes',
    description: 'Code checks every supporting phrase against the request.',
    note: 'zero guesswork',
    iconName: 'verify',
  },
  {
    number: '05',
    title: 'Generate brief',
    description: 'A draft brief, questions, and checklist for review.',
    note: 'ready to send!',
    iconName: 'brief',
  },
]

function StepIllustration({ stepIndex, active }: { stepIndex: number; active: boolean }) {
  const visualClass = cn('workflow-step-visual h-10 w-20', active && 'is-active')

  if (stepIndex === 0) {
    return (
      <svg viewBox="0 0 96 44" fill="none" className={visualClass} aria-hidden="true">
        <ellipse cx="48" cy="38" rx="34" ry="3" fill="currentColor" opacity="0.08" />
        <g className="workflow-paper-back">
          <rect x="27" y="7" width="44" height="30" rx="4" className="fill-surface stroke-outline-strong" strokeWidth="1" transform="rotate(5 49 22)" />
        </g>
        <g className="workflow-paper-front">
          <rect x="25" y="5" width="44" height="32" rx="4" className="fill-primary-container/80 stroke-dark-accent/55" strokeWidth="1.2" />
          <path d="M 58 5 L 69 16 L 58 16 Z" className="fill-dark-accent/12 stroke-dark-accent/30" />
          <path className="workflow-text-line workflow-text-line-one" d="M 33 15 H 55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path className="workflow-text-line workflow-text-line-two" d="M 33 21 H 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
          <path className="workflow-text-line workflow-text-line-three" d="M 33 27 H 51" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.48" />
        </g>
      </svg>
    )
  }

  if (stepIndex === 1) {
    return (
      <svg viewBox="0 0 96 44" fill="none" className={visualClass} aria-hidden="true">
        <ellipse cx="48" cy="38" rx="34" ry="3" fill="currentColor" opacity="0.08" />
        <rect x="20" y="8" width="56" height="28" rx="5" className="fill-surface stroke-primary/35" strokeWidth="1.2" />
        <path d="M 28 17 H 45 M 28 23 H 57 M 28 29 H 39" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.48" />
        <rect className="workflow-scan-beam" x="48" y="10" width="8" height="24" rx="3" fill="#14B8A6" opacity="0.28" />
        <circle cx="68" cy="16" r="2.5" fill="#14B8A6" className="workflow-node workflow-node-one" />
        <circle cx="72" cy="28" r="2.5" fill="#14B8A6" className="workflow-node workflow-node-two" />
        <path d="M 68 16 C 64 20, 62 24, 72 28" stroke="#14B8A6" strokeWidth="1" strokeDasharray="2 3" opacity="0.7" />
      </svg>
    )
  }

  if (stepIndex === 2) {
    return (
      <svg viewBox="0 0 96 44" fill="none" className={visualClass} aria-hidden="true">
        <ellipse cx="48" cy="38" rx="36" ry="3" fill="currentColor" opacity="0.08" />
        <g className="workflow-category workflow-category-confirmed">
          <rect x="12" y="11" width="21" height="22" rx="5" className="fill-status-confirmed-surface stroke-status-confirmed" strokeWidth="1.2" />
          <path d="M 18 22 L 21.5 25.5 L 27 19.5" stroke="#15803D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g className="workflow-category workflow-category-unclear">
          <rect x="38" y="7" width="21" height="26" rx="5" className="fill-status-unclear-surface stroke-status-unclear" strokeWidth="1.2" />
          <path d="M 48.5 15 C 52 15, 53 19, 48.5 21.5 C 47 22.5, 47 24, 47 24.5 M 47 27.5 H 47.01" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        <g className="workflow-category workflow-category-missing">
          <rect x="64" y="11" width="21" height="22" rx="5" className="fill-status-missing-surface stroke-status-missing" strokeWidth="1.2" />
          <circle cx="74.5" cy="22" r="5.5" stroke="#DC2626" strokeWidth="1.2" strokeDasharray="2 2" />
        </g>
      </svg>
    )
  }

  if (stepIndex === 3) {
    return (
      <svg viewBox="0 0 96 44" fill="none" className={visualClass} aria-hidden="true">
        <ellipse cx="48" cy="38" rx="34" ry="3" fill="currentColor" opacity="0.08" />
        <g className="workflow-verify-document">
          <rect x="17" y="7" width="49" height="31" rx="5" className="fill-surface stroke-primary/30" strokeWidth="1.2" />
          <path d="M 25 16 H 57 M 25 22 H 49 M 25 28 H 54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.46" />
          <rect className="workflow-verify-highlight" x="24" y="19" width="28" height="6" rx="3" fill="#FDE68A" opacity="0.72" />
          <rect className="workflow-scan-beam workflow-verify-beam" x="34" y="9" width="5" height="27" rx="2" fill="#14B8A6" opacity="0.35" />
        </g>
        <g className="workflow-verify-check">
          <circle cx="73" cy="23" r="11" className="fill-status-confirmed-surface stroke-status-confirmed" strokeWidth="1.4" />
          <path d="M 68 23 L 71.5 26.5 L 78.5 18.5" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 96 44" fill="none" className={visualClass} aria-hidden="true">
      <ellipse cx="48" cy="38" rx="34" ry="3" fill="currentColor" opacity="0.08" />
      <g className="workflow-final-document">
        <rect x="25" y="5" width="48" height="34" rx="5" className="fill-surface stroke-status-confirmed/45" strokeWidth="1.2" />
        <path d="M 33 14 H 56 M 33 19 H 64 M 33 24 H 58" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.42" />
        <rect x="33" y="29" width="5" height="5" rx="1.5" className="fill-status-confirmed-surface stroke-status-confirmed" />
        <rect x="33" y="29" width="5" height="5" rx="1.5" className="workflow-checklist-fill" fill="#22C55E" />
        <path d="M 43 31.5 H 61" stroke="#15803D" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g className="workflow-final-check">
        <circle cx="73" cy="11" r="8" className="fill-status-confirmed-surface stroke-status-confirmed" strokeWidth="1.2" />
        <path d="M 69 11 L 72 14 L 77.5 7.5" stroke="#15803D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export function WorkflowTimeline({
  steps = WORKFLOW_STEPS,
  compact = false,
}: {
  steps?: WorkflowStep[]
  compact?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const [revealedCount, setRevealedCount] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setRevealedCount(steps.length)
      setScrollProgress(1)
      return
    }

    const container = containerRef.current
    if (!container) return
    let isNearViewport = false
    let frame = 0

    const updateProgress = () => {
      frame = 0
      if (!isNearViewport) return
      const rect = container.getBoundingClientRect()
      const viewportH = window.innerHeight
      // Progress reaches 0 when container enters bottom, 1 when container reaches upper half
      const raw = (viewportH * 0.85 - rect.top) / (rect.height + viewportH * 0.1)
      const clamped = Math.max(0, Math.min(1, raw))
      setScrollProgress(clamped)

      if (rect.top < viewportH * 0.9 && rect.bottom > 0) {
        setRevealedCount(steps.length)
      }

      const activeIdx = Math.min(steps.length - 1, Math.max(0, Math.floor(clamped * steps.length)))
      setActiveStep(activeIdx)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isNearViewport = entry.isIntersecting
          if (entry.isIntersecting) {
            setRevealedCount(steps.length)
            updateProgress()
          }
        })
      },
      { threshold: 0, rootMargin: '18% 0px 18% 0px' },
    )

    observer.observe(container)
    const requestUpdate = () => {
      if (frame || !isNearViewport) return
      frame = window.requestAnimationFrame(updateProgress)
    }
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate, { passive: true })

    return () => {
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [steps.length])

  const pathTotal = 1000
  const dashOffset = pathTotal * (1 - Math.max(0.08, scrollProgress))

  return (
    <div ref={containerRef} className="relative flex flex-col gap-6" data-workflow-timeline>
      {/* Top interactive progress bar & step readout */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dark-outline bg-dark-surface px-5 py-3.5 shadow-sm backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 font-label text-label-sm font-bold text-primary">
            <span className="size-2 rounded-full bg-dark-accent animate-pulse" aria-hidden="true" />
            Step {activeStep + 1} of {steps.length}
          </span>
          <span className="font-body text-body-sm font-bold text-dark-heading">
            {steps[activeStep]?.title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-2 w-32 overflow-hidden rounded-full bg-outline sm:w-44" aria-hidden="true">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-dark-accent transition-all duration-300 ease-out"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>
          <MarkerNote tone="teal" className="hidden text-[17px] sm:inline-flex">
            guided flow
          </MarkerNote>
        </div>
      </div>

      {/* Connecting SVG line on desktop */}
      <div className="relative">
        <svg
          viewBox="0 0 1000 40"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[8%] right-[8%] top-[50px] z-0 hidden h-10 w-[84%] lg:block"
        >
          <path
            d="M 0 20 C 120 4, 200 36, 320 20 C 440 4, 560 36, 680 20 C 800 4, 900 30, 1000 20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            className="text-outline-strong"
          />
          <path
            d="M 0 20 C 120 4, 200 36, 320 20 C 440 4, 560 36, 680 20 C 800 4, 900 30, 1000 20"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={pathTotal}
            strokeDashoffset={dashOffset}
            className="text-dark-accent transition-[stroke-dashoffset] duration-300 ease-out"
          />
        </svg>

        {/* Vertical connecting line on mobile/tablet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 left-7 top-8 w-0.5 bg-outline lg:hidden"
        >
          <div
            className="w-full bg-gradient-to-b from-primary to-dark-accent transition-all duration-300"
            style={{ height: `${Math.max(12, scrollProgress * 100)}%` }}
          />
        </div>

        <ol className="relative z-10 grid grid-cols-1 items-stretch gap-4 pl-10 sm:gap-5 lg:grid-cols-5 lg:pl-0">
          {steps.map((step, index) => {
            const Icon = ICONS[step.iconName]
            const isRevealed = index < revealedCount
            const isActive = index === activeStep
            const isCompleteStep = index === steps.length - 1

            // Step-specific entrance personality:
            // Step 1: subtle scale & fade
            // Step 2: slide & line starts drawing
            // Step 3: animated illustration
            // Step 4: subtle 3D card tilt-settle
            // Step 5: completion celebration pulse
            const stepTransform = !isRevealed
              ? index === 0
                ? 'scale(0.91) translateY(14px)'
                : index === 3
                  ? 'perspective(700px) rotateX(8deg) translateY(18px)'
                  : 'translateY(18px) scale(0.96)'
              : isActive
                ? 'translateY(-4px) scale(1.015)'
                : 'translateY(0) scale(1)'

            return (
              <li
                key={step.title}
                data-workflow-step
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Step ${step.number}: ${step.title}`}
                ref={(el) => {
                  stepRefs.current[index] = el
                }}
                onMouseEnter={() => setActiveStep(index)}
                onMouseMove={(event) => {
                  if (!window.matchMedia('(pointer: fine)').matches) return
                  const rect = event.currentTarget.getBoundingClientRect()
                  const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
                  const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
                  event.currentTarget.style.transform = `perspective(700px) translateY(-4px) scale(1.015) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = stepTransform
                }}
                onFocus={() => setActiveStep(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveStep(index)
                  }
                }}
                onClick={() => setActiveStep(index)}
                className={cn(
                  'workflow-step-card group relative flex cursor-pointer flex-col justify-between gap-4 rounded-2xl border p-5 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isActive
                    ? 'border-dark-accent/60 bg-surface shadow-[0_18px_40px_-20px_rgba(20,184,166,0.38)] ring-1 ring-dark-accent/25'
                    : 'border-outline bg-surface/95 card-shadow hover:border-dark-accent/40',
                  isCompleteStep && isRevealed && isActive && 'ring-2 ring-status-confirmed/35',
                  index < activeStep && 'workflow-step-complete',
                )}
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transform: stepTransform,
                  transitionDelay: `${index * 65}ms`,
                }}
              >
                {/* Mobile timeline dot */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-[2.15rem] top-7 size-3.5 rounded-full border-2 transition-all duration-300 lg:hidden',
                    isActive
                      ? 'scale-125 border-dark-accent bg-dark-accent shadow-[0_0_0_4px_rgba(20,184,166,0.2)]'
                      : isRevealed
                        ? 'border-dark-accent bg-surface'
                        : 'border-outline-strong bg-surface',
                  )}
                />

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-display text-label-sm font-bold tabular-nums transition-colors duration-300',
                        isActive
                          ? 'border-dark-accent/40 bg-dark-accent text-on-dark-accent'
                          : 'border-primary/25 bg-primary-container text-primary',
                      )}
                    >
                      <span className="sr-only">Step </span>
                      {step.number}
                    </span>

                    <span
                      className={cn(
                        'flex size-10 items-center justify-center rounded-xl border transition-all duration-300',
                        isActive
                          ? 'border-dark-accent/40 bg-primary-container text-dark-accent scale-105'
                          : 'border-outline bg-background text-primary group-hover:border-dark-accent/30',
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-title-md font-bold tracking-tight text-on-surface-strong">
                      {step.title}
                    </h3>
                    {!compact && (
                      <p className="font-body text-body-sm leading-relaxed text-on-surface">
                        {step.description}
                      </p>
                    )}
                    {compact && (
                      <p className="font-body text-[14px] leading-snug text-on-surface-muted">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-outline/80 pt-3">
                  <StepIllustration stepIndex={index} active={isActive || isRevealed} />
                  <MarkerNote
                    tone={isCompleteStep ? 'green' : 'charcoal'}
                    className="text-[16px] opacity-85"
                  >
                    {step.note}
                  </MarkerNote>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
