import type { ReactNode } from 'react'

type SectionCardProps = {
  id: string
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
}

export function SectionCard({ id, title, description, action, children }: SectionCardProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-120 hover:-translate-y-0.5">
      <div className="flex flex-col items-start justify-between gap-3 border-b border-outline pb-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <h2 id={id} className="font-headline text-title-lg font-bold text-on-surface-strong">
            {title}
          </h2>
          {description && <p className="font-body text-body-sm text-on-surface-muted">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
