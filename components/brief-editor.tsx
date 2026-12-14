'use client'

import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { CopyButton } from '@/components/copy-button'
import { SectionCard } from '@/components/section-card'
import { Button } from '@/components/ui/button'

export function BriefEditor({ initialBrief }: { initialBrief: string }) {
  const [brief, setBrief] = useState(initialBrief)
  const edited = brief !== initialBrief

  return (
    <SectionCard
      id="brief-heading"
      title="Draft brief"
      description={'Confirmed details only. Open fields say "To be confirmed".'}
      action={
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setBrief(initialBrief)}
            disabled={!edited}
            aria-label="Reset brief to the generated draft"
            className="h-9 px-3 text-on-surface hover:text-primary"
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </Button>
          <CopyButton getText={() => brief} label="draft brief" />
        </div>
      }
    >
      <label htmlFor="brief-text" className="sr-only">
        Editable draft brief
      </label>
      <textarea
        id="brief-text"
        value={brief}
        onChange={(e) => setBrief(e.target.value)}
        rows={14}
        className="min-h-[12rem] w-full resize-y rounded-lg border border-outline-strong bg-background px-4 py-3 font-body text-body-md leading-relaxed text-on-surface-strong outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
      />
    </SectionCard>
  )
}
