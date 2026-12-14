'use client'

import { AlertTriangle, CircleCheck, CircleX, Loader2, Play, RotateCcw } from 'lucide-react'
import { Fragment, useState } from 'react'
import { StatusPill } from '@/components/site/status-pill'
import { Button } from '@/components/ui/button'
import type { AnalysisResult, Requirement } from '@/lib/schema'
import { cn } from '@/lib/utils'

const SAMPLE_REQUEST =
  "Hi! We run a small yoga studio called Lotus Flow. We'd like a new website with a class timetable and an online booking form. Please use our green and white brand colours. It needs to work well on phones. We hope to launch before the end of March."

const CLAIMED_REQUIREMENTS: Requirement[] = [
  {
    id: 'q1',
    text: 'Class timetable and online booking form',
    category: 'features',
    status: 'confirmed',
    quote: 'a class timetable and an online booking form',
    reason: 'Explicitly requested by the client.',
    clarification: null,
  },
  {
    id: 'q2',
    text: 'Integration with Mindbody account',
    category: 'tech',
    status: 'confirmed',
    quote: 'connect it to our Mindbody account',
    reason: 'Claimed integration.',
    clarification: null,
  },
  {
    id: 'q3',
    text: 'Online card payments at checkout',
    category: 'features',
    status: 'confirmed',
    quote: 'launch before the end of March',
    reason: 'Real quote placed under the wrong claim.',
    clarification: null,
  },
  {
    id: 'q4',
    text: 'Fixed budget of £2,000',
    category: 'budget',
    status: 'confirmed',
    quote: 'Our budget is £2,000',
    reason: 'Claimed budget.',
    clarification: null,
  },
  {
    id: 'q5',
    text: 'Mobile friendly design',
    category: 'design',
    status: 'confirmed',
    quote: 'WORK WELL ON PHONES',
    reason: 'Requested mobile support.',
    clarification: null,
  },
]

function highlightByPositions(
  request: string,
  positions: { start: number; end: number }[],
) {
  const sorted = [...positions].sort((a, b) => a.start - b.start)
  const parts: { text: string; match: boolean }[] = []
  let cursor = 0

  for (const range of sorted) {
    if (range.start < cursor) continue
    if (range.start > cursor) {
      parts.push({ text: request.slice(cursor, range.start), match: false })
    }
    parts.push({ text: request.slice(range.start, range.end), match: true })
    cursor = range.end
  }
  if (cursor < request.length) {
    parts.push({ text: request.slice(cursor), match: false })
  }
  return parts
}

export function VerifyDemo() {
  const [results, setResults] = useState<Requirement[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runVerification = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/verify-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          request: SAMPLE_REQUEST,
          requirements: CLAIMED_REQUIREMENTS,
        }),
      })
      const data = (await res.json()) as AnalysisResult & { error?: string }
      if (!res.ok) {
        throw new Error(data.error ?? 'Verification failed.')
      }
      setResults(data.requirements)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setResults(null)
    setError(null)
  }

  const items = results ?? CLAIMED_REQUIREMENTS
  const verified = results !== null

  const highlightPositions = verified
    ? items
        .filter((item) => item.position && !item.flagged)
        .map((item) => item.position!)
    : []

  const requestParts = verified
    ? highlightByPositions(SAMPLE_REQUEST, highlightPositions)
    : [{ text: SAMPLE_REQUEST, match: false }]

  const passedCount = verified ? items.filter((item) => !item.flagged).length : 0
  const failedCount = verified ? items.length - passedCount : 0

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
      <section aria-labelledby="sample-title" className="flex flex-col gap-4">
        <h2 id="sample-title" className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Client request
        </h2>
        <blockquote className="rounded-xl border border-border bg-card p-5 leading-relaxed">
          {requestParts.map((part, index) => (
            <Fragment key={index}>
              {part.match ? (
                <mark className="rounded bg-success/20 px-0.5 text-foreground">{part.text}</mark>
              ) : (
                part.text
              )}
            </Fragment>
          ))}
        </blockquote>
        <div className="rounded-xl border border-border bg-secondary p-4">
          <p className="text-sm text-muted-foreground">
            Runs the same two-step engine as the analyser: tolerant quote matching with character offsets, followed by
            an AI support check on each confirmed claim.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={runVerification} disabled={loading || verified}>
            {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Play aria-hidden="true" />}
            {loading ? 'Running verification…' : 'Run verification'}
          </Button>
          {verified ? (
            <Button size="lg" variant="outline" onClick={reset}>
              <RotateCcw aria-hidden="true" />
              Reset
            </Button>
          ) : null}
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </section>

      <section aria-labelledby="claims-title" className="flex flex-col gap-4">
        <h2 id="claims-title" className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          AI-claimed quotes
        </h2>

        <div aria-live="polite" className="min-h-0">
          {verified ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm leading-relaxed">
              {`${passedCount} of ${items.length} claims verified. `}
              <span className="font-medium text-destructive">
                {`${failedCount} failed and lost Confirmed status, flagged for human review.`}
              </span>
            </p>
          ) : null}
        </div>

        <ul className="flex flex-col gap-3">
          {items.map((item, idx) => {
            const originalQuote = CLAIMED_REQUIREMENTS[idx]?.quote ?? item.quote ?? ''
            const failed = verified && Boolean(item.flagged)
            const notChecked = verified && !failed && item.supportStatus === 'support not checked'
            const passed = verified && !failed && !notChecked

            return (
              <li
                key={item.id}
                className={cn(
                  'flex flex-col gap-3 rounded-xl border bg-card p-5 transition-colors',
                  !verified && 'border-border',
                  passed && 'border-success/40',
                  notChecked && 'border-warning/40',
                  failed && 'border-destructive/50',
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {failed ? (
                      <span className="inline-flex items-center rounded-full bg-destructive/12 px-2.5 py-0.5 text-sm font-medium text-destructive ring-1 ring-inset ring-destructive/30">
                        <s>Confirmed</s>
                        <span className="sr-only">, status removed</span>
                      </span>
                    ) : (
                      <StatusPill status="confirmed" />
                    )}
                    <span className="font-medium">{item.text}</span>
                  </div>
                  {verified ? (
                    failed ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-destructive/12 px-2 py-0.5 font-mono text-sm text-destructive">
                        <CircleX className="size-4" aria-hidden="true" />
                        {item.supportStatus === 'unsupported' ? 'Unsupported' : 'Not found'}
                      </span>
                    ) : notChecked ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2 py-0.5 font-mono text-sm text-muted-foreground">
                        <AlertTriangle className="size-4" aria-hidden="true" />
                        Support not checked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-success/12 px-2 py-0.5 font-mono text-sm text-success">
                        <CircleCheck className="size-4" aria-hidden="true" />
                        Verified
                      </span>
                    )
                  ) : (
                    <span className="font-mono text-sm text-muted-foreground">Not checked</span>
                  )}
                </div>
                <p className="rounded-lg bg-secondary px-4 py-2.5 font-mono text-sm leading-relaxed">
                  {`“${originalQuote}”`}
                </p>
                {verified && item.position ? (
                  <p className="font-mono text-xs text-muted-foreground">
                    {`Matched at characters ${item.position.start}–${item.position.end}`}
                  </p>
                ) : null}
                {failed ? (
                  <p className="text-sm leading-relaxed text-destructive">{item.reason}</p>
                ) : null}
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
