import {
  ArrowRight,
  CircleCheck,
  CircleDashed,
  CircleHelp,
  ListChecks,
  Quote,
  Shapes,
  ShieldCheck,
  Sparkles,
  SquarePen,
} from 'lucide-react'
import Link from 'next/link'
import { HeroBriefPreview } from '@/components/hero-brief-preview'
import {
  MarkerArrow,
  MarkerCheck,
  MarkerCircle,
  MarkerDivider,
  MarkerHighlight,
  MarkerNote,
  MarkerUnderline,
} from '@/components/marker-annotations'
import { WorkflowTimeline } from '@/components/workflow-timeline'
import type { RequirementStatus } from '@/lib/schema'

const VAGUE_REQUESTS = [
  'Build a modern website',
  'Make it simple and user-friendly',
  'Complete it ASAP',
  'Include all necessary features',
]

const MISSING_DECISIONS = [
  'Number of pages',
  'Required features',
  'Content responsibilities',
  'Real deadline',
  'Definition of done',
]

const LEVELS: {
  status: RequirementStatus
  number: string
  category: string
  note: string
  meaning: string
  example: string
  exampleNote: string
}[] = [
  {
    status: 'confirmed',
    number: '01',
    category: 'Verified fact',
    note: 'safe to build on',
    meaning: 'Explicitly stated in the request, backed by a quoted phrase.',
    example: '“Logo is attached”',
    exampleNote: 'The client supplies their logo.',
  },
  {
    status: 'unclear',
    number: '02',
    category: 'Needs follow-up',
    note: 'ask before quoting',
    meaning: 'Mentioned, but too vague to build or price from.',
    example: '“modern website”',
    exampleNote: 'Which style or reference site?',
  },
  {
    status: 'missing',
    number: '03',
    category: 'Decision gap',
    note: 'settle early',
    meaning: 'An important decision that has not been settled yet.',
    example: 'Not mentioned anywhere',
    exampleNote: 'Do customers need to pay online?',
  },
]

export default function HomePage() {
  return (
    <main id="main" className="flex flex-col bg-background">
      {/* HERO */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" data-parallax="0.04" />
        <div className="hero-glow-dark pointer-events-none absolute inset-0" aria-hidden="true" data-parallax="-0.05" />
        <div className="relative mx-auto max-w-[1152px] px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-dark-outline bg-dark-surface px-4 py-1.5 text-label-sm font-bold text-dark-accent backdrop-blur-md">
                <span className="size-2 rounded-full bg-dark-accent animate-pulse" aria-hidden="true" />
                Clarity Before Development
              </p>

              <div className="flex flex-col gap-4">
                <h1
                  id="hero-title"
                  data-text-reveal
                  className="hero-title-enter text-balance font-display text-display-lg-mobile font-extrabold tracking-tight text-dark-heading lg:text-display-lg lg:leading-[56px]"
                >
                  BriefReady
                </h1>
                <div className="hero-copy-enter flex flex-col gap-1">
                  <p className="text-balance font-headline text-headline-md font-bold leading-snug text-dark-accent">
                    Turn vague client messages into{' '}
                    <span className="relative inline-block">
                      verified project briefs.
                      <MarkerUnderline variant="sweep" tone="teal" className="mt-0.5 h-3" />
                    </span>
                  </p>
                </div>
                <p className="hero-copy-enter hero-copy-late max-w-prose text-pretty font-body text-body-lg leading-relaxed text-on-dark-bg">
                  AI-Powered Project Brief Analysis and Clarification System
                </p>
              </div>

              <div className="hero-actions-enter relative flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/analyze"
                  data-magnetic
                  className="cta-glow inline-flex items-center justify-center gap-2 rounded-md bg-dark-accent px-8 py-4 font-label text-label-lg font-bold text-on-dark-accent transition-all duration-150 hover:-translate-y-0.5 hover:bg-dark-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                >
                  <Sparkles className="size-5" aria-hidden="true" />
                  Try the analyser
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-dark-outline bg-dark-surface px-6 py-4 font-label text-label-lg font-bold text-dark-heading backdrop-blur-md transition-colors duration-150 hover:border-dark-accent hover:text-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                >
                  <Shapes className="size-5" aria-hidden="true" />
                  How it works
                </Link>

                <div className="hidden items-center gap-1.5 pl-1 xl:inline-flex" aria-hidden="true">
                  <MarkerArrow direction="left" tone="teal" className="h-8 w-11 opacity-80" />
                  <MarkerNote tone="teal" className="-rotate-3 text-[18px]">
                    start here
                  </MarkerNote>
                </div>
              </div>

              <div className="flex w-full flex-wrap items-center gap-6 border-t border-dark-outline pt-5">
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-bg">
                  <ShieldCheck className="size-5 text-dark-accent" aria-hidden="true" />
                  Quote-verified
                </span>
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-bg">
                  <ListChecks className="size-5 text-dark-accent" aria-hidden="true" />
                  Three clarity levels
                </span>
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-bg">
                  <SquarePen className="size-5 text-dark-accent" aria-hidden="true" />
                  Drafts for human review
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroBriefPreview />
            </div>
          </div>
        </div>
      </section>

      <MarkerDivider />

      {/* THE PROBLEM — IMPROVED EDITORIAL FEATURE CARDS */}
      <section aria-labelledby="problem-title" className="bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-10 px-6 py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-prose flex flex-col gap-3">
              <span className="font-label text-label-sm font-bold uppercase tracking-[0.14em] text-dark-accent">
                Why projects slip
              </span>
              <h2
                id="problem-title"
                className="inline-block self-start text-balance font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
              >
                <span data-text-reveal className="font-editorial font-normal tracking-normal">The problem</span>
                <MarkerUnderline variant="wave" tone="amber" className="mt-1 h-3 w-36" />
              </h2>
              <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface">
                Client requests sound clear but leave every important decision open.{' '}
                <MarkerHighlight tone="amber">Work starts on guesses</MarkerHighlight>, and the guesses become disputes.
              </p>
            </div>
            <div className="hidden items-center gap-2 pb-2 md:flex" aria-hidden="true">
              <MarkerNote tone="amber" className="-rotate-2">
                spot the gap early
              </MarkerNote>
              <MarkerArrow direction="curved-down" tone="amber" className="h-9 w-10" />
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
            {/* Card 01: What the client says */}
            <article
              data-reveal
              data-tilt="4"
              data-depth="0.02"
              className="group relative flex h-full flex-col justify-between gap-6 rounded-2xl border border-status-unclear/25 bg-surface p-7 card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:-rotate-[0.35deg]"
              style={{ ['--reveal-delay' as string]: '40ms' }}
            >
              {/* Subtle warm amber wash & dotted notebook corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_92%_10%,rgba(245,158,11,0.12),transparent_48%)] dark:bg-[radial-gradient(circle_at_92%_10%,rgba(251,191,36,0.10),transparent_48%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-4 select-none font-display text-[68px] font-extrabold leading-none tracking-tighter text-status-unclear/10 transition-transform duration-300 group-hover:scale-105"
              >
                01
              </span>

              <div className="relative z-10 flex flex-col gap-5">
                <header className="flex flex-col gap-2 border-b border-outline pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-status-unclear-surface px-3 py-1 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-status-unclear">
                      <Quote className="size-3.5" aria-hidden="true" />
                      Client input
                    </span>
                    <MarkerNote tone="amber" className="pr-14 text-[17px]">
                      sounds clear, isn&apos;t!
                    </MarkerNote>
                  </div>
                  <h3 className="font-display text-[22px] font-extrabold tracking-tight text-on-surface-strong">
                    What the client says
                  </h3>
                </header>

                <ul className="flex flex-col gap-3.5 font-body text-body-md leading-relaxed text-on-surface">
                  {VAGUE_REQUESTS.map((phrase) => (
                    <li key={phrase} className="flex items-start gap-3">
                      <CircleHelp className="mt-1 size-4 shrink-0 text-status-unclear" aria-hidden="true" />
                      <span className="font-medium text-on-surface-strong">“{phrase}”</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-outline/80 pt-4 text-label-sm text-on-surface-muted">
                <span>Ambiguous phrasing</span>
                <svg viewBox="0 0 68 14" fill="none" className="h-3 w-16 text-status-unclear/70" aria-hidden="true">
                  <path d="M 2 9 C 14 3, 26 13, 38 7 C 50 2, 58 11, 66 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </article>

            {/* Card 02: What is still missing */}
            <article
              data-reveal
              data-tilt="4"
              data-depth="0.02"
              className="group relative flex h-full flex-col justify-between gap-6 rounded-2xl border border-status-missing/25 bg-surface p-7 card-shadow transition-all duration-300 hover:-translate-y-1.5 hover:rotate-[0.35deg]"
              style={{ ['--reveal-delay' as string]: '140ms' }}
            >
              {/* Cool sky/slate blueprint corner wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_92%_10%,rgba(29,78,216,0.10),transparent_48%)] dark:bg-[radial-gradient(circle_at_92%_10%,rgba(96,165,250,0.10),transparent_48%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-4 select-none font-display text-[68px] font-extrabold leading-none tracking-tighter text-status-missing/10 transition-transform duration-300 group-hover:scale-105"
              >
                02
              </span>

              <div className="relative z-10 flex flex-col gap-5">
                <header className="flex flex-col gap-2 border-b border-outline pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-status-missing-surface px-3 py-1 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-status-missing">
                      <svg className="size-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.5 2.5" strokeLinecap="round" />
                      </svg>
                      Open gaps
                    </span>
                    <MarkerNote tone="charcoal" className="pr-14 text-[17px]">
                      scope traps live here
                    </MarkerNote>
                  </div>
                  <h3 className="font-display text-[22px] font-extrabold tracking-tight text-on-surface-strong">
                    What is still missing
                  </h3>
                </header>

                <ul className="flex flex-col gap-3.5 font-body text-body-md leading-relaxed text-on-surface">
                  {MISSING_DECISIONS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CircleDashed className="mt-1 size-4 shrink-0 text-status-missing" aria-hidden="true" />
                      <span className="font-medium text-on-surface-strong">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-outline/80 pt-4 text-label-sm text-on-surface-muted">
                <span>Unsettled scope decisions</span>
                <svg viewBox="0 0 68 14" fill="none" className="h-3 w-16 text-status-missing/70" aria-hidden="true">
                  <path d="M 2 7 L 64 7" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
                </svg>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FIVE-STEP WORKFLOW PREVIEW */}
      <section id="how-it-works" className="border-t border-outline bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm font-bold uppercase tracking-[0.14em] text-dark-accent">
                Five-step pipeline
              </span>
              <h2 className="inline-block self-start font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg">
                <span data-text-reveal>How it works</span>
                <MarkerUnderline variant="double" tone="teal" className="mt-1 h-3.5 w-44" />
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 font-label text-label-lg font-bold text-primary transition-colors duration-150 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              See the full workflow
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <WorkflowTimeline compact />
        </div>
      </section>

      <MarkerDivider />

      {/* THREE LEVELS — STACKING & EDITORIAL FEATURE CARDS */}
      <section aria-labelledby="levels-title" className="bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="max-w-prose flex flex-col gap-4">
            <span className="font-label text-label-sm font-bold uppercase tracking-[0.14em] text-dark-accent">
              Classification system
            </span>
            <h2
              id="levels-title"
              className="text-balance font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
            >
              <MarkerCircle tone="teal">Three</MarkerCircle> levels
            </h2>
            <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface">
              Every requirement is sorted into <MarkerHighlight tone="mint">exactly one level</MarkerHighlight>, so you can see what is safe to build on and what needs a question first.
            </p>
          </div>

          <ul data-stack-list className="stacking-card-list flex flex-col gap-6">
            {LEVELS.map((level, index) => {
              const isConfirmed = level.status === 'confirmed'
              const isUnclear = level.status === 'unclear'

              return (
                <li
                  key={level.status}
                  data-stack-card
                  className={`stacking-card group glass-surface flex h-full flex-col justify-between gap-6 rounded-2xl border p-7 card-shadow transition-all duration-300 hover:-translate-y-1 ${
                    isConfirmed
                      ? 'border-status-confirmed/25 hover:border-status-confirmed/55'
                      : isUnclear
                        ? 'border-status-unclear/30 hover:border-status-unclear/60'
                        : 'border-status-missing/25 hover:border-status-missing/55'
                  }`}
                >
                  {/* Directional corner gradient */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isConfirmed
                        ? 'bg-[radial-gradient(circle_at_94%_12%,rgba(21,128,61,0.10),transparent_48%)] dark:bg-[radial-gradient(circle_at_94%_12%,rgba(74,222,128,0.10),transparent_48%)]'
                        : isUnclear
                          ? 'bg-[radial-gradient(circle_at_94%_12%,rgba(180,83,9,0.10),transparent_48%)] dark:bg-[radial-gradient(circle_at_94%_12%,rgba(251,191,36,0.10),transparent_48%)]'
                          : 'bg-[radial-gradient(circle_at_94%_12%,rgba(29,78,216,0.10),transparent_48%)] dark:bg-[radial-gradient(circle_at_94%_12%,rgba(96,165,250,0.10),transparent_48%)]'
                    }`}
                  />

                  {/* Oversized editorial index */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-7 top-4 select-none font-display text-[76px] font-extrabold leading-none tracking-tighter text-on-surface-strong/[0.06] transition-transform duration-300 group-hover:scale-105"
                  >
                    {level.number}
                  </span>

                  <div className="relative z-10 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={
                          isConfirmed
                            ? 'inline-flex items-center gap-1.5 rounded-full bg-status-confirmed-surface px-3 py-1 text-label-sm font-bold text-status-confirmed'
                            : isUnclear
                              ? 'inline-flex items-center gap-1.5 rounded-full bg-status-unclear-surface px-3 py-1 text-label-sm font-bold text-status-unclear'
                              : 'inline-flex items-center gap-1.5 rounded-full bg-status-missing-surface px-3 py-1 text-label-sm font-bold text-status-missing'
                        }
                      >
                        {isConfirmed ? (
                          <CircleCheck className="size-4" aria-hidden="true" />
                        ) : isUnclear ? (
                          <CircleHelp className="size-4" aria-hidden="true" />
                        ) : (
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
                        )}
                        {level.status[0].toUpperCase() + level.status.slice(1)}
                      </span>

                      <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-on-surface-muted">
                        {level.category}
                      </span>

                      <MarkerNote
                        tone={isConfirmed ? 'green' : isUnclear ? 'amber' : 'charcoal'}
                        className="ml-auto hidden pr-14 text-[18px] sm:inline-flex"
                      >
                        {level.note}
                      </MarkerNote>
                    </div>

                    <p className="max-w-2xl text-pretty font-display text-[20px] font-semibold leading-snug tracking-tight text-on-surface-strong">
                      {level.meaning}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-col justify-between gap-4 border-t border-outline pt-4 sm:flex-row sm:items-end">
                    <p className="font-body text-body-sm leading-relaxed text-on-surface-muted">
                      <span className="font-bold text-on-surface-strong">
                        {level.status === 'missing' ? `Example: ${level.example}` : `Example quote: ${level.example}`}
                      </span>
                      <br />
                      {level.exampleNote}
                    </p>

                    <div className="flex items-center gap-2 self-start sm:self-end" aria-hidden="true">
                      {index === 0 && <MarkerCheck tone="green" className="size-5" />}
                      {index === 1 && (
                        <svg viewBox="0 0 42 16" fill="none" className="h-4 w-10 text-status-unclear">
                          <path d="M 2 10 C 10 4, 18 14, 26 8 C 32 4, 37 10, 40 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                      )}
                      {index === 2 && (
                        <svg viewBox="0 0 24 24" fill="none" className="size-5 text-status-missing">
                          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" strokeDasharray="3.5 3.5" strokeLinecap="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-background to-dark-bg" aria-hidden="true" />

      <section aria-labelledby="principle-title" className="border-y border-dark-outline bg-dark-bg">
        <div className="mx-auto flex max-w-[1152px] flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center">
          <h2 id="principle-title" className="text-balance font-headline text-headline-md font-bold tracking-tight text-dark-heading">
            Never silently turn an assumption into a fact.
          </h2>
          <Link
            href="/how-it-works"
            className="inline-flex shrink-0 items-center gap-2 font-label text-label-lg font-bold text-dark-accent transition-colors duration-150 hover:text-dark-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            See how BriefReady enforces it
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-dark-bg">
        <div className="mx-auto max-w-[1152px] px-6 py-16">
          <div className="glass-surface flex flex-col gap-6 rounded-2xl border border-dark-outline bg-dark-surface p-8 dark-card-shadow sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <MarkerNote tone="teal" className="text-[19px]">
                ready when you are
              </MarkerNote>
              <h2 className="text-balance font-headline text-headline-md font-bold tracking-tight text-dark-heading">
                Ready to turn a vague message into a clear brief?
              </h2>
            </div>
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
