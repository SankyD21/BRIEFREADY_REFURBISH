'use client'

import { CircleCheck, CircleHelp, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { MarkerCheck, MarkerNote } from '@/components/marker-annotations'
import { cn } from '@/lib/utils'

type PreviewKey = 'confirmed' | 'unclear' | 'missing'

export function HeroBriefPreview() {
  const [selected, setSelected] = useState<PreviewKey | null>(null)

  return (
    <div className="relative">
      <div className="mb-2 hidden items-center justify-end gap-2 pr-2 lg:flex" aria-hidden="true">
        <MarkerNote tone="teal" className="text-[18px]">
          live quote verification
        </MarkerNote>
        <MarkerCheck tone="teal" className="size-4" />
      </div>

      <article data-tilt="3.5" data-depth="0.035" className="glass-surface flex flex-col gap-4 rounded-2xl border border-dark-outline bg-dark-surface p-6 dark-card-shadow transition-transform duration-300 hover:-translate-y-1">
        <header className="flex items-center justify-between gap-4 border-b border-dark-outline pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="size-5 text-dark-accent" aria-hidden="true" />
            <h2 className="font-display text-title-md font-bold tracking-tight text-dark-heading">Brief preview</h2>
          </div>
          <span data-float="" style={{ ['--float-duration' as string]: '5.8s', ['--float-y' as string]: '-3px' }} className="rounded-full border border-dark-accent/25 bg-primary-container px-2.5 py-0.5 font-body text-label-sm font-bold text-primary">
            Sample classification
          </span>
        </header>

        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5 rounded-xl border border-dark-outline bg-dark-bg/85 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-sm font-bold uppercase tracking-wider text-on-dark-bg">
                Incoming client message
              </span>
              <span className="text-label-sm font-medium text-dark-accent">
                {selected ? `Showing: ${selected}` : 'Click a card below'}
              </span>
            </div>
            <p className="font-body text-body-sm leading-relaxed text-on-dark-bg">
              “Hi, build a{' '}
              <mark
                className={cn(
                  'rounded bg-dark-status-unclear-surface px-1.5 py-0.5 font-bold text-dark-status-unclear transition-all duration-200',
                  selected === 'unclear' && 'ring-2 ring-status-unclear shadow-sm',
                )}
              >
                modern website
              </mark>{' '}
              for my bakery. Need it ASAP.{' '}
              <mark
                className={cn(
                  'rounded bg-dark-status-confirmed-surface px-1.5 py-0.5 font-bold text-dark-status-confirmed transition-all duration-200',
                  selected === 'confirmed' && 'ring-2 ring-status-confirmed shadow-sm',
                )}
              >
                Logo is attached
              </mark>
              .”
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelected((cur) => (cur === 'confirmed' ? null : 'confirmed'))}
            aria-pressed={selected === 'confirmed'}
            className={cn(
              'flex flex-col gap-1.5 rounded-xl border bg-dark-bg/90 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-status-confirmed/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent',
              selected === 'confirmed'
                ? 'border-status-confirmed ring-1 ring-status-confirmed/40'
                : 'border-dark-outline',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-dark-status-confirmed-surface px-2.5 py-0.5 text-label-sm font-bold text-dark-status-confirmed">
                <CircleCheck className="size-4" aria-hidden="true" />
                Confirmed
              </span>
              <span className="font-body text-body-sm text-on-dark-bg">“Logo is attached”</span>
            </div>
            <p className="font-body text-body-md font-medium text-dark-heading">The client supplies their logo</p>
          </button>

          <button
            type="button"
            onClick={() => setSelected((cur) => (cur === 'unclear' ? null : 'unclear'))}
            aria-pressed={selected === 'unclear'}
            className={cn(
              'flex flex-col gap-1.5 rounded-xl border bg-dark-bg/90 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-status-unclear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent',
              selected === 'unclear'
                ? 'border-status-unclear ring-1 ring-status-unclear/40'
                : 'border-dark-status-unclear/45',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-dark-status-unclear-surface px-2.5 py-0.5 text-label-sm font-bold text-dark-status-unclear">
                <CircleHelp className="size-4" aria-hidden="true" />
                Unclear
              </span>
              <span className="font-body text-body-sm text-on-dark-bg">“modern website”</span>
            </div>
            <p className="font-body text-body-md font-medium text-dark-heading">Which style or reference site?</p>
          </button>

          <button
            type="button"
            onClick={() => setSelected((cur) => (cur === 'missing' ? null : 'missing'))}
            aria-pressed={selected === 'missing'}
            className={cn(
              'flex flex-col gap-1.5 rounded-xl border bg-dark-bg/90 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-status-missing/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent',
              selected === 'missing'
                ? 'border-status-missing ring-1 ring-status-missing/40'
                : 'border-dark-outline',
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-dark-status-missing-surface px-2.5 py-0.5 text-label-sm font-bold text-dark-status-missing">
                <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle
                    cx="8"
                    cy="8"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="2.5 2.5"
                    strokeLinecap="round"
                  />
                </svg>
                Missing
              </span>
              <span className="font-body text-body-sm text-on-dark-bg">Not mentioned anywhere</span>
            </div>
            <p className="font-body text-body-md font-medium text-dark-heading">Do customers need to pay online?</p>
          </button>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-dark-outline pt-4">
          <span className="text-label-sm text-on-dark-bg">1 Confirmed · 1 Unclear · 1 Missing</span>
          <span className="text-label-sm font-bold text-dark-accent">Quote verified in source</span>
        </footer>
      </article>
    </div>
  )
}
