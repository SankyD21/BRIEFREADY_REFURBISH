import { CircleCheck, CircleDashed, CircleHelp, type LucideIcon } from 'lucide-react'
import type { RequirementStatus } from './schema'

type StatusMeta = {
  label: string
  icon: LucideIcon
  text: string
  pill: string
  border: string
}

export const STATUS_META: Record<RequirementStatus, StatusMeta> = {
  confirmed: {
    label: 'Confirmed',
    icon: CircleCheck,
    text: 'text-success',
    pill: 'bg-success/12 text-success ring-1 ring-inset ring-success/30',
    border: 'border-success/25 hover:border-success/50 focus-visible:border-success/60',
  },
  unclear: {
    label: 'Unclear',
    icon: CircleHelp,
    text: 'text-warning',
    pill: 'bg-warning/12 text-warning ring-1 ring-inset ring-warning/30',
    border: 'border-warning/25 hover:border-warning/50 focus-visible:border-warning/60',
  },
  missing: {
    label: 'Missing',
    icon: CircleDashed,
    text: 'text-info',
    pill: 'bg-info/12 text-info ring-1 ring-inset ring-info/30',
    border: 'border-info/25 hover:border-info/50 focus-visible:border-info/60',
  },
}
