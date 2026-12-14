'use client'

import { Info } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RequestPanel } from '@/components/request-panel'
import { ResultsPanel, type AnalysisStatus } from '@/components/results-panel'
import { analyseRequest } from '@/lib/analysis'
import { mockRequest } from '@/lib/mock'
import type { AnalysisResult } from '@/lib/schema'
import { AnalysisLoadingOverlay } from '@/components/analysis-loading-overlay'

export function BriefReadyApp() {
  const [requestText, setRequestText] = useState(mockRequest)
  const [status, setStatus] = useState<AnalysisStatus>('idle')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeQuote, setActiveQuote] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [progressStage, setProgressStage] = useState('Brief received')
  const [analysisId, setAnalysisId] = useState(0)
  const latestRun = useRef(0)
  const isRunning = useRef(false)
  const mounted = useRef(true)
  const lastProgress = useRef(0)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      latestRun.current += 1
    }
  }, [])

  const runAnalysis = useCallback(async () => {
    if (isRunning.current) return
    isRunning.current = true
    const runId = ++latestRun.current
    lastProgress.current = 5
    setStatus('loading')
    setProgress(5)
    setProgressStage('Preparing brief')
    setError(null)
    try {
      const next = await analyseRequest(requestText, (update) => {
        if (runId !== latestRun.current || !mounted.current) return
        const nextProgress = Math.max(lastProgress.current, Math.min(99, update.progress))
        lastProgress.current = nextProgress
        setProgress(nextProgress)
        setProgressStage(update.stage)
      })
      if (runId !== latestRun.current || !mounted.current) return
      setResult(next)
      lastProgress.current = 100
      setProgress(100)
      setProgressStage('Analysis complete')
      setAnalysisId(runId)
      setStatus('success')
      isRunning.current = false
    } catch (err) {
      if (runId !== latestRun.current || !mounted.current) return
      setError(err instanceof Error ? err.message : 'Something went wrong while analysing the request.')
      setStatus('error')
      isRunning.current = false
    }
  }, [requestText])

  return (
    <div className="flex flex-col bg-transparent">
      {(status === 'loading' || status === 'success' || status === 'error') && (
        <AnalysisLoadingOverlay status={status} progress={progress} stage={progressStage} />
      )}
      <header className="border-b border-dark-outline bg-dark-surface/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1152px] flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg-mobile font-bold text-dark-heading lg:text-headline-lg">
              Analyse a request
            </h1>
            <p className="font-body text-body-lg text-on-dark-bg">
              {"See what's confirmed, unclear, or missing before you quote."}
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-dark-outline bg-dark-surface px-6 py-2">
            <Info className="size-5 text-dark-accent" aria-hidden="true" />
            <span className="font-body text-body-sm text-dark-heading">
              AI results are drafts for human review.
            </span>
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto grid w-full max-w-[1152px] flex-1 grid-cols-1 items-start gap-8 px-6 py-8 lg:grid-cols-12">
        <RequestPanel
          value={requestText}
          onChange={setRequestText}
          onAnalyse={runAnalysis}
          isLoading={status === 'loading'}
          activeQuote={activeQuote}
        />
        <ResultsPanel
          status={status}
          result={result}
          error={error}
          onRetry={runAnalysis}
          requestText={requestText}
          analysisId={analysisId}
          onActiveQuoteChange={setActiveQuote}
        />
      </main>
    </div>
  )
}
