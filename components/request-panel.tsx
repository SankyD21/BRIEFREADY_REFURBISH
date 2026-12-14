'use client'

import { Eraser, FileText, ScanSearch } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Button } from '@/components/ui/button'
import { MAX_REQUEST_LENGTH } from '@/lib/analysis'
import { mockRequest } from '@/lib/mock'
import { cn } from '@/lib/utils'

type RequestPanelProps = {
  value: string
  onChange: (value: string) => void
  onAnalyse: () => void
  isLoading: boolean
  activeQuote: string | null
}

const FIELD_TEXT = 'px-4 py-3.5 font-sans text-[15px] leading-relaxed whitespace-pre-wrap break-words'

export function RequestPanel({ value, onChange, onAnalyse, isLoading, activeQuote }: RequestPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLElement>(null)

  const quoteIndex = activeQuote ? value.indexOf(activeQuote) : -1
  const hasHighlight = activeQuote !== null && quoteIndex >= 0
  const nearLimit = value.length > MAX_REQUEST_LENGTH * 0.9
  const canAnalyse = value.trim().length > 0 && !isLoading

  useEffect(() => {
    const textarea = textareaRef.current
    const mark = markRef.current
    if (!textarea || !mark) return
    const markTop = mark.offsetTop
    const visibleTop = textarea.scrollTop
    const visibleBottom = visibleTop + textarea.clientHeight
    if (markTop < visibleTop || markTop + mark.offsetHeight > visibleBottom) {
      textarea.scrollTop = Math.max(0, markTop - textarea.clientHeight / 3)
      syncScroll()
    }
  }, [activeQuote, quoteIndex])

  function syncScroll() {
    if (textareaRef.current && backdropRef.current) {
      backdropRef.current.scrollTop = textareaRef.current.scrollTop
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && canAnalyse) {
      event.preventDefault()
      onAnalyse()
    }
  }

  return (
    <section aria-labelledby="request-heading" className="flex min-w-0 flex-col lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
      <article className="glass-surface flex flex-col gap-4 rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4 border-b border-dark-outline pb-4">
          <h2 id="request-heading" className="font-headline text-title-lg font-bold text-dark-heading">
            Client request
          </h2>
          <p
            id="request-counter"
            className={cn('text-label-sm tabular-nums', nearLimit ? 'text-dark-status-unclear' : 'text-on-dark-bg')}
          >
            {value.length.toLocaleString()} / {MAX_REQUEST_LENGTH.toLocaleString()}
            <span className="sr-only"> characters used</span>
          </p>
        </div>

      <div className="relative overflow-hidden rounded-lg border border-dark-outline bg-dark-bg transition-colors focus-within:border-dark-accent focus-within:ring-1 focus-within:ring-dark-accent">
        <div
          ref={backdropRef}
          aria-hidden="true"
          className={cn(
            FIELD_TEXT,
            'pointer-events-none absolute inset-0 overflow-y-auto text-transparent [scrollbar-gutter:stable] [scrollbar-width:none]',
          )}
        >
          {hasHighlight ? (
            <>
              {value.slice(0, quoteIndex)}
              <mark
                ref={markRef}
                className="rounded-sm bg-amber-400/40 text-transparent"
              >
                {activeQuote}
              </mark>
              {value.slice(quoteIndex + (activeQuote?.length ?? 0))}
            </>
          ) : (
            value
          )}
          {'\n '}
        </div>
        <label htmlFor="request-text" className="sr-only">
          {"Paste the client's project request"}
        </label>
        <textarea
          id="request-text"
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_REQUEST_LENGTH))}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          maxLength={MAX_REQUEST_LENGTH}
          aria-describedby="request-counter request-hint"
          placeholder="Paste the client's email or message here…"
          spellCheck
          className={cn(
            FIELD_TEXT,
            'relative block h-72 w-full resize-none bg-transparent text-dark-heading caret-dark-accent outline-none [scrollbar-gutter:stable] placeholder:text-on-dark-bg lg:h-[min(45vh,400px)] lg:min-h-72',
          )}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p id="request-hint" className="font-body text-body-sm text-on-dark-bg">
          {hasHighlight ? (
            <span className="text-dark-accent">Highlighting the quoted text for the selected card.</span>
          ) : (
            <>
              Hover or focus a result to highlight its quote.{' '}
              <kbd className="rounded border border-border px-1 font-mono text-[11px]">Ctrl</kbd>
              {' + '}
              <kbd className="rounded border border-border px-1 font-mono text-[11px]">Enter</kbd> to analyse.
            </>
          )}
        </p>
      </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dark-outline pt-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onChange(mockRequest)}
              disabled={isLoading}
              aria-label="Load the sample bakery request"
              className="h-9 rounded-md border-dark-outline bg-dark-surface px-4 text-dark-heading hover:border-dark-accent hover:text-dark-accent"
            >
              <FileText aria-hidden="true" />
              Sample
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onChange('')
                textareaRef.current?.focus()
              }}
              disabled={isLoading || value.length === 0}
              aria-label="Clear the request text"
              className="h-9 px-4 text-on-dark-bg hover:text-dark-heading"
            >
              <Eraser aria-hidden="true" />
              Clear
            </Button>
          </div>
          <Button
            size="lg"
            className="h-9 rounded-md bg-dark-accent px-6 text-label-lg text-on-dark-accent hover:bg-dark-accent-hover"
            onClick={onAnalyse}
            disabled={!canAnalyse}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <>
                <span className="analysis-button-dots" aria-hidden="true"><i /><i /><i /></span>
                Analysing…
              </>
            ) : (
              <>
                <ScanSearch aria-hidden="true" />
                Analyse
              </>
            )}
          </Button>
        </div>
      </article>
    </section>
  )
}
