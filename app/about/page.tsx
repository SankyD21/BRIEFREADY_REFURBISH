import { ArrowRight, CircleCheck, Info } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  MarkerCircle,
  MarkerDivider,
  MarkerHighlight,
  MarkerNote,
  MarkerUnderline,
} from '@/components/marker-annotations'

export const metadata: Metadata = {
  title: 'About',
  description: 'The team behind BriefReady, our privacy principles, and how AI was used to build this prototype.',
}

const TEAM = [
  {
    name: 'Atharva Deshpande',
    role: 'AI/LLM developer',
    detail: 'LLM integration, prompts and extraction, classification with phrases, vague-term detection, question generation.',
  },
  {
    name: 'Sanskar Dhobe',
    role: 'Backend, verification and testing',
    detail: 'API routes, server-side key handling, schema validation, evidence verification, deployment.',
  },
  {
    name: 'Ahmad Sarve',
    role: 'Frontend and UI/UX',
    detail: 'Next.js interface, colour-coded results, editable brief and checklist, accessibility, responsive layout.',
  },
]

const PRIVACY = [
  'Only the text needed for analysis is processed.',
  'No permanent storage of client messages in the MVP.',
  'API keys stay server-side.',
  'AI results are drafts for human review.',
  'The system never contacts clients or approves requirements.',
]

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export default function AboutPage() {
  return (
    <main id="main" className="flex flex-col bg-background">
      <section className="relative overflow-hidden bg-background" data-reveal>
        <div className="hero-glow-dark pointer-events-none absolute inset-0" aria-hidden="true" data-parallax="-0.04" />
        <div className="relative mx-auto flex max-w-[1152px] flex-col items-start gap-4 px-6 py-16">
          <span className="inline-flex items-center rounded-full border border-dark-outline bg-dark-surface px-4 py-1 text-label-sm font-bold text-dark-accent backdrop-blur-md">
            ABOUT
          </span>
          <h1 data-text-reveal className="text-balance font-display text-display-lg-mobile font-extrabold tracking-tight text-dark-heading lg:text-display-lg lg:leading-[56px]">
            Built by a team of <MarkerCircle tone="teal">three</MarkerCircle>
          </h1>
          <p className="max-w-prose text-pretty font-body text-body-lg leading-relaxed text-on-dark-bg">
            BriefReady is a student prototype exploring how AI can help freelancers and agencies{' '}
            <MarkerHighlight tone="mint">ask the right questions</MarkerHighlight> before they quote.
          </p>
          <p className="font-body text-body-sm text-on-dark-bg">
            Team Square Root, Pimpri Chinchwad College of Engineering.
          </p>
        </div>
      </section>

      <MarkerDivider />

      <section aria-labelledby="team-title" className="bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="team-title"
              className="inline-block self-start font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
            >
              <span data-text-reveal>The team</span>
              <MarkerUnderline variant="sweep" tone="teal" className="mt-1 h-3 w-28" />
            </h2>
            <MarkerNote tone="teal" className="-rotate-2 text-[19px]">
              Team Square Root
            </MarkerNote>
          </div>
          <ul className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {TEAM.map((member, index) => (
              <li
                key={member.name}
                data-reveal
                data-tilt="3"
                data-depth="0.015"
                style={{ ['--reveal-delay' as string]: `${index * 80}ms` }}
                className="glass-surface flex h-full flex-col gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary-container font-display text-title-md font-bold text-primary"
                  >
                    {initials(member.name)}
                  </span>
                  <div className="flex flex-col items-start gap-1">
                    <h3 className="font-display text-title-lg font-bold tracking-tight text-on-surface-strong">{member.name}</h3>
                    <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary-container px-2.5 py-0.5 text-label-sm font-bold text-primary">
                      {member.role}
                    </span>
                  </div>
                </div>
                <p className="border-t border-outline pt-4 font-body text-body-md leading-relaxed text-on-surface">{member.detail}</p>
                <span className="mt-auto self-end font-display text-xs font-bold tracking-widest text-on-surface-muted/50" aria-hidden="true">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <MarkerDivider />

      <section aria-labelledby="roadmap-title" className="bg-background" data-reveal>
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="roadmap-title"
              className="inline-block self-start font-headline text-headline-lg-mobile font-bold tracking-tight text-on-surface-strong lg:text-headline-lg"
            >
              <span data-text-reveal>Roadmap / future scope</span>
              <MarkerUnderline variant="sweep" tone="teal" className="mt-1 h-3 w-40" />
            </h2>
            <MarkerNote tone="teal" className="-rotate-2 text-[19px]">
              planned next
            </MarkerNote>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'PDF and DOCX export',
              'Multilingual requests',
              'Client review and approval',
              'Risk analysis',
              'More project types',
              'Reusable templates',
              'Scope-change detection',
              'Customisable checklists',
            ].map((item) => (
              <li
                key={item}
                className="glass-surface rounded-2xl border border-outline bg-surface p-5 font-body text-body-md font-medium text-on-surface-strong card-shadow"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="privacy-title" className="border-t border-outline bg-background" data-reveal>
        <div className="mx-auto grid max-w-[1152px] grid-cols-1 items-stretch gap-6 px-6 py-16 lg:grid-cols-12">
          <article className="glass-surface flex h-full flex-col gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-200 hover:-translate-y-1 lg:col-span-7">
            <h2 id="privacy-title" className="font-headline text-headline-md font-bold text-on-surface-strong">
              Privacy and responsible AI
            </h2>
            <ul className="flex flex-col gap-4 border-t border-outline pt-4 font-body text-body-md text-on-surface">
              {PRIVACY.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-status-confirmed" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="glass-surface flex h-full flex-col gap-4 rounded-2xl border border-primary/20 bg-primary-container p-6 card-shadow transition-transform duration-200 hover:-translate-y-1 lg:col-span-5">
            <div className="flex items-center gap-2 border-b border-primary/20 pb-4">
              <Info className="size-6 shrink-0 text-primary" aria-hidden="true" />
              <h2 className="font-headline text-headline-md font-bold text-on-surface-strong">
                AI disclosure
              </h2>
            </div>
            <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface">
              AI tools were used to help build this prototype. The team reviewed and edited the content and takes
              responsibility for it.
            </p>
          </article>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-background to-dark-bg" aria-hidden="true" />

      <section className="bg-dark-bg">
        <div className="mx-auto max-w-[1152px] px-6 py-16">
          <div className="glass-surface flex flex-col gap-6 rounded-2xl border border-dark-outline bg-dark-surface p-8 dark-card-shadow sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-balance font-headline text-headline-md font-bold text-dark-heading">
              Ready to test BriefReady on a real client request?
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
