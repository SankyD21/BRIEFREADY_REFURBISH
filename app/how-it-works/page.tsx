import {
  ArrowRight,
  Eye,
  FileCheck2,
  Flag,
  PencilLine,
  Quote,
  SearchCheck,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  MarkerCheck,
  MarkerDivider,
  MarkerHighlight,
  MarkerNote,
  MarkerUnderline,
} from '@/components/marker-annotations'
import { WorkflowTimeline } from '@/components/workflow-timeline'

export const metadata: Metadata = {
  title: 'How it works',
  description: 'The BriefReady workflow, vague-term risk dictionary, and the safeguards that keep AI output honest.',
}

const VAGUE_TERMS = [
  { term: 'Modern design', risk: 'No visual direction', clarification: 'Which style or reference site?' },
  { term: 'User-friendly', risk: 'No measurable expectation', clarification: 'Which user actions must be easy?' },
  { term: 'ASAP', risk: 'No definite deadline', clarification: 'What is the required date?' },
  { term: 'All necessary features', risk: 'Scope undefined', clarification: 'Which exact features?' },
]

const SAFEGUARDS: { text: string; icon: LucideIcon }[] = [
  { text: 'The original request stays visible next to every result.', icon: Eye },
  { text: 'Every Confirmed or Unclear item needs a supporting phrase from the request.', icon: Quote },
  { text: 'Code checks that the phrase actually exists in the request.', icon: SearchCheck },
  { text: 'Unmatched items are downgraded and flagged for review.', icon: Flag },
  { text: 'Schema validation rejects malformed AI output.', icon: FileCheck2 },
  { text: 'The user can always edit the results.', icon: PencilLine },
]

export default function HowItWorksPage() {
  return (
    <main id="main" className="flex flex-col bg-background">
      <section className="relative overflow-hidden bg-background" data-reveal>
        <div className="hero-glow-dark pointer-events-none absolute inset-0" aria-hidden="true" data-parallax="-0.04" />
        <div className="relative mx-auto flex max-w-[1152px] flex-col items-start gap-4 px-6 py-16">
          <span className="inline-flex items-center rounded-full border border-dark-outline bg-dark-surface px-4 py-1 text-label-sm font-bold text-dark-accent backdrop-blur-md">
            HOW IT WORKS
          </span>
          <h1
            data-text-reveal
            className="max-w-4xl text-balance font-display text-display-lg-mobile font-extrabold tracking-tight text-dark-heading lg:text-display-lg lg:leading-[56px]"
          >
            From vague message to verified brief
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-lg leading-relaxed text-on-dark-bg">
            BriefReady combines an AI model with plain code checks.{' '}
            <MarkerHighlight tone="mint">The model proposes, the code verifies</MarkerHighlight>, and a person decides.
          </p>
        </div>
      </section>

      <MarkerDivider />

      <section aria-labelledby="workflow-title" className="bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm font-bold uppercase tracking-[0.14em] text-dark-accent">
                Guided sequence
              </span>
              <h2
                id="workflow-title"
                className="inline-block self-start font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
              >
                <span data-text-reveal>The 5-step workflow</span>
                <MarkerUnderline variant="sweep" tone="teal" className="mt-1 h-3 w-52" />
              </h2>
            </div>
            <MarkerNote tone="teal" className="-rotate-2 text-[20px]">
              scroll or click any step
            </MarkerNote>
          </div>

          <WorkflowTimeline />
        </div>
      </section>

      <section aria-labelledby="dictionary-title" className="border-t border-outline bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="max-w-prose flex flex-col gap-4">
            <h2
              id="dictionary-title"
              className="inline-block self-start font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
            >
              <span data-text-reveal>Vague-term risk dictionary</span>
              <MarkerUnderline variant="wave" tone="amber" className="mt-1 h-3 w-48" />
            </h2>
            <p className="text-pretty font-body text-body-lg text-on-surface">
              Common phrases that sound like requirements but cannot be built or priced without a follow-up question.
            </p>
          </div>
          <div className="glass-surface overflow-x-auto rounded-2xl border border-outline bg-surface p-6 card-shadow">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <caption className="sr-only">Vague terms, the risk they carry, and the clarification needed</caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b border-outline py-4 pr-6 font-label text-label-lg font-bold text-on-surface-strong">
                    Term
                  </th>
                  <th scope="col" className="border-b border-outline px-6 py-4 font-label text-label-lg font-bold text-on-surface-strong">
                    Risk
                  </th>
                  <th scope="col" className="border-b border-outline py-4 pl-6 font-label text-label-lg font-bold text-on-surface-strong">
                    Clarification needed
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline font-body text-body-md text-on-surface">
                {VAGUE_TERMS.map((row) => (
                  <tr key={row.term} className="transition-colors hover:bg-primary-container/35">
                    <th scope="row" className="py-4 pr-6 font-bold text-on-surface-strong">
                      {`“${row.term}”`}
                    </th>
                    <td className="px-6 py-4">{row.risk}</td>
                    <td className="py-4 pl-6">{row.clarification}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="safeguards-title" className="border-t border-outline bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="safeguards-title"
              className="font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
            >
              Six safeguards
            </h2>
            <MarkerNote tone="green" className="text-[19px]">
              <MarkerCheck tone="green" className="size-4" />
              human always in control
            </MarkerNote>
          </div>
          <ul className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SAFEGUARDS.map((safeguard) => {
              const Icon = safeguard.icon
              return (
                <li
                  key={safeguard.text}
                  data-tilt="3"
                  data-depth="0.012"
                  className="glass-surface flex h-full items-start gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-200 hover:-translate-y-1"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-container text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-pretty font-body text-body-md leading-relaxed text-on-surface-strong">{safeguard.text}</p>
                </li>
              )
            })}
          </ul>

          <aside
            aria-labelledby="limitation-title"
            className="flex items-start gap-4 rounded-2xl border border-status-unclear/30 bg-status-unclear-surface p-6"
          >
            <TriangleAlert className="size-6 shrink-0 text-status-unclear" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h2 id="limitation-title" className="font-headline text-title-lg font-bold text-status-unclear">
                Known limitation
              </h2>
              <p className="text-pretty font-body text-body-md text-on-surface-strong">
                The verification engine checks both that each quote exists in the request and that it actually supports
                the claimed requirement. Even so, edge cases or a failed support check can leave an item needing human
                review, which is why every result stays a draft.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-background to-dark-bg" aria-hidden="true" />

      <section className="bg-dark-bg">
        <div className="mx-auto max-w-[1152px] px-6 py-16">
          <div className="glass-surface flex flex-col gap-6 rounded-2xl border border-dark-outline bg-dark-surface p-8 dark-card-shadow sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-balance font-headline text-headline-md font-bold text-dark-heading">
              Ready to verify your next client request?
            </h2>
            <Link
              href="/analyze"
              data-magnetic
              className="cta-glow inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-dark-accent px-6 py-3 font-label text-label-lg font-bold text-on-dark-accent transition-colors duration-150 hover:bg-dark-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface"
            >
              Try the analyser
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
