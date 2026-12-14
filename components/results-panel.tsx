'use client'

import { RotateCcw, ScanSearch, TriangleAlert } from 'lucide-react'
import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { BriefEditor } from '@/components/brief-editor'
import { ChecklistEditor } from '@/components/checklist-editor'
import { QuestionList } from '@/components/question-list'
import { RequirementCard } from '@/components/requirement-card'
import { Button } from '@/components/ui/button'
import {
  buildChecklist,
  buildDraftBrief,
  decisionToRequirement,
  isQuoteVerified,
} from '@/lib/analysis'
import type { AnalysisResult, RequirementStatus } from '@/lib/schema'
import { STATUS_META } from '@/lib/status'
import { cn } from '@/lib/utils'

export type AnalysisStatus = 'idle' | 'loading' | 'success' | 'error'
type Filter = 'all' | RequirementStatus

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'unclear', label: 'Unclear' },
  { value: 'missing', label: 'Missing' },
]

type ResultsPanelProps = {
  status: AnalysisStatus
  result: AnalysisResult | null
  error: string | null
  onRetry: () => void
  requestText: string
  analysisId: number
  onActiveQuoteChange: (quote: string | null) => void
}

export function ResultsPanel(props: ResultsPanelProps) {
  const { status, result, error, onRetry } = props

  return (
    <section aria-labelledby="results-heading" aria-busy={status === 'loading'} className="flex min-w-0 flex-col gap-6 lg:col-span-7">
      {status === 'error' && error && (
        <div
          role="alert"
          className="flex flex-col gap-4 rounded-2xl border border-error/40 bg-surface p-6 card-shadow sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex gap-4">
            <TriangleAlert className="mt-0.5 size-6 shrink-0 text-error" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h2 id="results-heading" className="font-title text-title-md font-bold text-error">Analysis failed</h2>
              <p className="font-body text-body-sm text-on-surface">{error}</p>
            </div>
          </div>
          <Button variant="outline" onClick={onRetry} className="h-9 shrink-0 self-start border-error/40 bg-surface px-6 text-error hover:bg-error hover:text-on-error sm:self-center">
            <RotateCcw aria-hidden="true" />
            Retry
          </Button>
        </div>
      )}

      {status === 'loading' ? (
        <ResultsSkeleton />
      ) : result ? (
        <ResultsContent {...props} result={result} />
      ) : (
        status !== 'error' && <EmptyState />
      )}
    </section>
  )
}

function ResultsContent({
  result,
  requestText,
  analysisId,
  onActiveQuoteChange,
}: ResultsPanelProps & { result: AnalysisResult }) {
  const [filter, setFilter] = useState<Filter>('all')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const items = useMemo(
    () => [...result.requirements, ...result.missingDecisions.map(decisionToRequirement)],
    [result],
  )
  const counts = useMemo(
    () => ({
      all: items.length,
      confirmed: items.filter((i) => i.status === 'confirmed').length,
      unclear: items.filter((i) => i.status === 'unclear').length,
      missing: items.filter((i) => i.status === 'missing').length,
    }),
    [items],
  )
  const flaggedCount = items.filter((i) => i.flagged).length
  const visible = filter === 'all' ? items : items.filter((i) => i.status === filter)

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % FILTERS.length,
      ArrowLeft: (index - 1 + FILTERS.length) % FILTERS.length,
      Home: 0,
      End: FILTERS.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = keys[event.key]
    setFilter(FILTERS[next].value)
    tabRefs.current[next]?.focus()
  }

  return (
    <>
      <article className="glass-surface flex flex-col gap-6 rounded-2xl p-6">
        <header className="border-b border-dark-outline pb-4">
          <div className="flex flex-col gap-1">
            <h2 id="results-heading" className="font-headline text-title-lg font-bold text-dark-heading">
              Analysis
            </h2>
            <p className="font-body text-body-sm text-on-dark-bg">
              {items.length} items extracted from the request and verified against the source text.
            </p>
          </div>
        </header>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Summary counts">
            {(['confirmed', 'unclear', 'missing'] as const).map((key) => {
              const Icon = STATUS_META[key].icon
              return (
                <div
                  key={key}
                  className={cn(
                    'flex flex-col gap-1 rounded-xl p-4',
                    key === 'confirmed' && 'border border-dark-status-confirmed/30 bg-dark-status-confirmed-surface',
                    key === 'unclear' && 'border border-dark-status-unclear/30 bg-dark-status-unclear-surface',
                    key === 'missing' && 'border border-dark-status-missing/30 bg-dark-status-missing-surface',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <dt
                      className={cn(
                        'inline-flex items-center gap-1.5 text-label-sm',
                        key === 'confirmed' && 'text-dark-status-confirmed',
                        key === 'unclear' && 'text-dark-status-unclear',
                        key === 'missing' && 'text-dark-status-missing',
                      )}
                    >
                      {key === 'missing' ? (
                        <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
                        </svg>
                      ) : (
                        <Icon className="size-4" aria-hidden="true" />
                      )}
                      {STATUS_META[key].label}
                    </dt>
                    <dd
                      className={cn(
                        'font-headline text-headline-md tabular-nums',
                        key === 'confirmed' && 'text-dark-status-confirmed',
                        key === 'unclear' && 'text-dark-status-unclear',
                        key === 'missing' && 'text-dark-status-missing',
                      )}
                    >
                      {counts[key]}
                    </dd>
                  </div>
                  <p className="font-body text-body-sm text-dark-heading">
                    {key === 'confirmed'
                      ? 'Backed by exact client quotes'
                      : key === 'unclear'
                        ? 'Vague terms needing follow-up'
                        : 'Not mentioned anywhere yet'}
                  </p>
                </div>
              )
            })}
        </dl>

      {flaggedCount > 0 && (
        <p className="-mt-2 flex items-center gap-1.5 text-xs text-error">
          <TriangleAlert className="size-3.5" aria-hidden="true" />
          {flaggedCount} {flaggedCount === 1 ? 'item has a quote' : 'items have quotes'} that could not be verified in
          the request.
        </p>
      )}

      <div className="flex flex-col gap-4">
        <div
          role="tablist"
          aria-label="Filter requirements by status"
          className="flex flex-wrap items-center gap-2 border-b border-dark-outline pb-4"
        >
          {FILTERS.map((option, index) => {
            const selected = filter === option.value
            return (
              <button
                key={option.value}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`tab-${option.value}`}
                aria-selected={selected}
                aria-controls="requirements-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setFilter(option.value)}
                onKeyDown={(e) => handleTabKeys(e, index)}
                className={cn(
                  'flex items-center justify-center whitespace-nowrap rounded-md px-4 py-1 text-label-lg font-label outline-none transition-colors focus-visible:ring-2 focus-visible:ring-dark-accent',
                  selected ? 'border border-dark-accent/40 bg-dark-bg text-dark-accent' : 'text-on-dark-bg hover:text-dark-heading',
                )}
              >
                {option.label} ({counts[option.value]})
              </button>
            )
          })}
        </div>

        <div id="requirements-tabpanel" role="tabpanel" aria-labelledby={`tab-${filter}`} className="flex flex-col gap-4">
          {visible.map((item) => (
            <RequirementCard
              key={item.id}
              requirement={item}
              quoteVerified={isQuoteVerified(item, requestText)}
              onActivate={onActiveQuoteChange}
            />
          ))}
          {visible.length === 0 && (
            <p className="rounded-xl border border-dashed border-outline p-6 text-center font-body text-body-sm text-on-surface-muted">
              No items with this status.
            </p>
          )}
        </div>
      </div>
      </article>

      <QuestionList decisions={result.missingDecisions} />
      <BriefEditor key={`brief-${analysisId}`} initialBrief={buildDraftBrief(result)} />
      <ChecklistEditor key={`checklist-${analysisId}`} initialItems={buildChecklist(result)} />
    </>
  )
}

function EmptyState() {
  return (
    <article className="flex flex-col items-center gap-6 rounded-2xl border border-outline bg-surface px-6 py-14 text-center card-shadow">
      <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary-container text-primary">
        <ScanSearch className="size-7" aria-hidden="true" />
      </span>
      <div className="flex max-w-prose flex-col gap-2">
        <h2 id="results-heading" className="text-balance font-headline text-headline-md font-bold text-on-surface-strong">
          Analysis
        </h2>
        <p className="text-pretty font-body text-body-md text-on-surface">
          Nothing analysed yet.{' '}
          {"Paste a client's request and press Analyse. Every requirement will be sorted into one of three buckets:"}
        </p>
      </div>
      <ul className="flex flex-wrap items-center justify-center gap-4">
        {(['confirmed', 'unclear', 'missing'] as const).map((key) => {
          const meta = STATUS_META[key]
          return (
            <li
              key={key}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-4 py-1 text-label-sm',
                key === 'confirmed' && 'bg-status-confirmed-surface text-status-confirmed',
                key === 'unclear' && 'bg-status-unclear-surface text-status-unclear',
                key === 'missing' && 'bg-status-missing-surface text-status-missing',
              )}
            >
              {key === 'missing' ? (
                <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
                </svg>
              ) : (
                (() => {
                  const Icon = meta.icon
                  return <Icon className="size-4" aria-hidden="true" />
                })()
              )}
              {meta.label}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

function ResultsSkeleton() {
  return (
    <article role="status" aria-label="Analysis in progress" className="invisible flex flex-col gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow">
      <span className="sr-only">Analysing request…</span>
      <h2 id="results-heading" className="sr-only">Analysis</h2>
    </article>
  )
}
