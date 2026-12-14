import fs from 'node:fs/promises'
import path from 'node:path'
import { FlaskConical } from 'lucide-react'
import type { Metadata } from 'next'
import { MarkerNote, MarkerUnderline } from '@/components/marker-annotations'
import { PageHeader } from '@/components/site/page-header'
import { StatusPill } from '@/components/site/status-pill'
import type { RequirementStatus } from '@/lib/schema'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Test results',
  description: 'Expected versus actual classifications from BriefReady accuracy test runs.',
}

type ItemComparison = {
  topic: string
  expectedStatus: RequirementStatus
  actualStatus: RequirementStatus | null
  actualLabel: string | null
  matched: boolean
}

type CaseResult = {
  id: string
  message: string
  error: string | null
  matchedCount: number
  expectedCount: number
  accuracy: number
  items: ItemComparison[]
  extraItems: { id: string; label: string; status: RequirementStatus }[]
}

type AccuracyReport = {
  runDate: string
  overallAccuracy: number
  totalMatched: number
  totalExpected: number
  cases: CaseResult[]
}

async function loadResults(): Promise<AccuracyReport | null> {
  try {
    const filePath = path.join(process.cwd(), 'data', 'accuracy-results.json')
    const raw = await fs.readFile(filePath, 'utf8')
    return JSON.parse(raw) as AccuracyReport
  } catch {
    return null
  }
}

export default async function ResultsPage() {
  const report = await loadResults()

  return (
    <main id="main" className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <PageHeader
            eyebrow="Results"
            title="Test results"
            description="Expected versus actual classifications from real BriefReady accuracy runs."
          />
          <MarkerUnderline variant="sweep" tone="teal" className="mt-1 h-3 w-40" />
        </div>
        <MarkerNote tone="teal" className="-rotate-2 text-[19px]">
          honest benchmarks only
        </MarkerNote>
      </div>

      {!report ? (
        <div
          role="note"
          className="glass-surface flex items-start gap-3 rounded-xl border border-primary/30 bg-accent p-5 text-accent-foreground"
        >
          <FlaskConical className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="leading-relaxed">
            Not run yet. Add <code className="font-mono text-sm">GROQ_API_KEY</code> to{' '}
            <code className="font-mono text-sm">.env.local</code> and run{' '}
            <code className="font-mono text-sm">pnpm test:accuracy</code> to measure real accuracy.
          </p>
        </div>
      ) : (
        <>
          <div className="glass-surface flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/30 bg-accent p-5 text-accent-foreground">
            <div className="flex items-center gap-3">
              <FlaskConical className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="leading-relaxed">
                Overall accuracy: <strong>{report.overallAccuracy}%</strong> ({report.totalMatched}/
                {report.totalExpected} expected items matched)
              </p>
            </div>
            <p className="font-mono text-sm text-muted-foreground">
              Run date: {new Date(report.runDate).toLocaleString()}
            </p>
          </div>

          <div className="glass-surface overflow-x-auto rounded-2xl border border-border bg-card card-shadow">
            <table className="w-full min-w-[44rem] text-left">
              <caption className="sr-only">Test messages with expected and actual classifications</caption>
              <thead className="bg-secondary text-sm text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-medium">Case</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Test message</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Matched</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {report.cases.map((c) => (
                  <tr key={c.id} className="transition-colors hover:bg-primary-container/25">
                    <th scope="row" className="px-5 py-4 font-mono text-sm font-medium text-on-surface-strong">
                      {c.id}
                    </th>
                    <td className="px-5 py-4 font-mono text-sm leading-relaxed text-on-surface-strong">
                      <p>{c.message}</p>
                      {c.error ? (
                        <p className="mt-1 text-destructive">Error: {c.error}</p>
                      ) : (
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {c.items.map((item) => (
                            <li
                              key={item.topic}
                              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary px-2 py-0.5 text-xs"
                            >
                              <span>{item.topic}</span>
                              <StatusPill status={item.expectedStatus} />
                              <span>{item.matched ? '✓' : '✗'}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                    <td className="px-5 py-4 font-mono text-sm">
                      {c.matchedCount}/{c.expectedCount}
                    </td>
                    <td className="px-5 py-4 font-mono text-sm font-medium">{c.accuracy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  )
}
