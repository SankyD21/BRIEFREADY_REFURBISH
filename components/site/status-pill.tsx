import { STATUS_META } from '@/lib/status'
import type { RequirementStatus } from '@/lib/schema'
import { cn } from '@/lib/utils'

export function StatusPill({ status, className }: { status: RequirementStatus; className?: string }) {
  const meta = STATUS_META[status]
  const Icon = meta.icon
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-sm font-medium', meta.pill, className)}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {meta.label}
    </span>
  )
}
