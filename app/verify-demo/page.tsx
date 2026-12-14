import type { Metadata } from 'next'
import { PageHeader } from '@/components/site/page-header'
import { VerifyDemo } from '@/components/site/verify-demo'

export const metadata: Metadata = {
  title: 'Verification demo',
  description: 'See how BriefReady catches AI-fabricated quotes with a simple, transparent substring check.',
}

export default function VerifyDemoPage() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:py-16">
      <PageHeader
        eyebrow="Verification demo"
        title="Catching fabricated and mismatched quotes"
        description="Five AI claims are sent through the real verification engine: two have valid quotes, two are fabricated, and one is a real quote placed under the wrong claim."
      />
      <VerifyDemo />
    </main>
  )
}
