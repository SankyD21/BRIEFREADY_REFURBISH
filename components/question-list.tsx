import { CopyButton } from '@/components/copy-button'
import { SectionCard } from '@/components/section-card'
import { impactScore, rankDecisions } from '@/lib/analysis'
import type { MissingDecision } from '@/lib/schema'
import { cn } from '@/lib/utils'

const MAX_SCORE = 15

export function QuestionList({ decisions }: { decisions: MissingDecision[] }) {
  const ranked = rankDecisions(decisions)
  const copyText = () => ranked.map((d, i) => `${i + 1}. ${d.question}`).join('\n')

  return (
    <SectionCard
      id="questions-heading"
      title="Questions for the client"
      description="Ranked by impact on cost, scope and time."
      action={<CopyButton getText={copyText} label="client questions" />}
    >
      <ol className="flex flex-col divide-y divide-outline">
        {ranked.map((decision, index) => {
          const score = impactScore(decision)
          const high = score >= 11
          return (
            <li key={decision.id} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
              <span className="w-5 shrink-0 pt-0.5 font-body text-body-md text-on-surface-muted" aria-hidden="true">
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-pretty font-body text-body-md font-bold leading-snug text-on-surface-strong">{decision.question}</p>
                <p className="truncate font-body text-body-sm text-on-surface-muted" title={decision.reason}>
                  {decision.reason}
                </p>
                                {decision.impact && (
                  <p className="font-body text-label-sm text-on-surface-muted">
                    <span className="sr-only">Impact breakdown: </span>
                    cost {decision.impact.cost} · scope {decision.impact.scope} · time {decision.impact.time}
                  </p>
                )}
              </div>
              <span
                className={cn(
                  'h-fit shrink-0 rounded-md px-2 py-1 font-body text-label-sm font-bold tabular-nums ring-1 ring-inset',
                  high ? 'bg-primary-container text-primary ring-primary/35' : 'bg-background text-on-surface-muted ring-outline',
                )}
                aria-label={`Impact score ${score} out of ${MAX_SCORE}`}
              >
                {score}/{MAX_SCORE}
              </span>
            </li>
          )
        })}
      </ol>
    </SectionCard>
  )
}
