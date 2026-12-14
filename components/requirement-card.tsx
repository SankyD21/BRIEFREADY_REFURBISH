'use client'

import { MessageSquareQuote, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import type { Requirement } from '@/lib/schema'
import { STATUS_META } from '@/lib/status'
import { cn } from '@/lib/utils'

type RequirementCardProps = {
  requirement: Requirement
  quoteVerified: boolean
  onActivate: (quote: string | null) => void
}

export function RequirementCard({ requirement, quoteVerified, onActivate }: RequirementCardProps) {
  const [active, setActive] = useState(false)
  const meta = STATUS_META[requirement.status]
  const titleId = `${requirement.id}-title`
  const highlightQuote = quoteVerified ? requirement.quote : null

  return (
    <article
      tabIndex={0}
      aria-labelledby={titleId}
      onMouseEnter={() => {
        setActive(true)
        onActivate(highlightQuote)
      }}
      onMouseLeave={() => {
        setActive(false)
        onActivate(null)
      }}
      onFocus={() => {
        setActive(true)
        onActivate(highlightQuote)
      }}
      onBlur={() => {
        setActive(false)
        onActivate(null)
      }}
      className={cn(
        'flex flex-col gap-3 rounded-xl border bg-surface p-4 outline-none transition-colors duration-120 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-primary',
        active
          ? 'border-status-unclear/50 bg-surface ring-1 ring-status-unclear/15'
          : requirement.status === 'confirmed'
            ? 'border-outline bg-background'
            : requirement.status === 'unclear'
              ? 'border-status-unclear/40 bg-surface'
              : 'border-outline bg-background',
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-label-sm',
            requirement.status === 'confirmed'
              ? 'bg-status-confirmed-surface text-status-confirmed'
              : requirement.status === 'unclear'
                ? 'bg-status-unclear-surface text-status-unclear'
                : 'bg-status-missing-surface text-status-missing',
          )}
        >
          {requirement.status === 'missing' ? (
            <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
            </svg>
          ) : (
            (() => {
              const StatusIcon = meta.icon
              return <StatusIcon className="size-4" aria-hidden="true" />
            })()
          )}
          {meta.label}
        </span>
        <span className="font-body text-label-sm text-on-surface-muted">{requirement.category}</span>
        {requirement.flagged && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-error/10 px-2 py-1 text-label-sm font-medium text-error ring-1 ring-inset ring-error/30">
            <TriangleAlert className="size-3.5" aria-hidden="true" />
            Quote not verified
          </span>
        )}
      </div>

      <h3 id={titleId} className="text-pretty font-title text-title-md font-bold leading-snug text-on-surface-strong">
        {requirement.text}
      </h3>

      {requirement.quote ? (
        <blockquote
          className={cn(
            'flex gap-2 rounded-lg bg-background px-3 py-2 font-body text-body-md leading-relaxed',
            requirement.flagged ? 'text-on-surface-muted line-through decoration-error/60' : 'text-on-surface',
          )}
        >
          <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-on-surface-muted" aria-hidden="true" />
          <span>
            <span className="sr-only">{requirement.flagged ? 'Unverified quote: ' : 'Quote from request: '}</span>
            {`“${requirement.quote}”`}
          </span>
        </blockquote>
      ) : (
        <p className="rounded-lg border border-dashed border-outline px-3 py-2 font-body text-body-sm text-on-surface-muted">
          Not mentioned anywhere in the request.
        </p>
      )}

      <p className="font-body text-body-md leading-relaxed text-on-surface-muted">{requirement.reason}</p>

      {requirement.clarification && (
        <p className="border-t border-border pt-3 text-sm leading-relaxed">
          <span className={cn('font-medium', meta.text)}>Ask: </span>
          {requirement.clarification}
        </p>
      )}
    </article>
  )
}
