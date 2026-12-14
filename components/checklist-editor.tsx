'use client'

import { Plus, X } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { CopyButton } from '@/components/copy-button'
import { SectionCard } from '@/components/section-card'
import { Button } from '@/components/ui/button'
import type { ChecklistItem } from '@/lib/analysis'
import { cn } from '@/lib/utils'

export function ChecklistEditor({ initialItems }: { initialItems: ChecklistItem[] }) {
  const [items, setItems] = useState(initialItems)
  const [draft, setDraft] = useState('')
  const baseId = useId()
  const doneCount = items.filter((item) => item.done).length

  function toggle(id: string) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
  }

  function remove(id: string) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const label = draft.trim()
    if (!label) return
    setItems((current) => [...current, { id: `custom-${crypto.randomUUID()}`, label, done: false }])
    setDraft('')
  }

  const copyText = () => items.map((item) => `- [${item.done ? 'x' : ' '}] ${item.label}`).join('\n')

  return (
    <SectionCard
      id="checklist-heading"
      title="Deliverables checklist"
      description={`${doneCount} of ${items.length} done`}
      action={<CopyButton getText={copyText} label="deliverables checklist" />}
    >
      <ul className="flex flex-col gap-1">
        {items.map((item) => {
          const inputId = `${baseId}-${item.id}`
          return (
            <li
              key={item.id}
              className="group flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-background"
            >
              <input
                id={inputId}
                type="checkbox"
                checked={item.done}
                onChange={() => toggle(item.id)}
                className="size-4 shrink-0 cursor-pointer rounded border-outline-strong text-primary accent-primary outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <label
                htmlFor={inputId}
                className={cn(
                  'min-w-0 flex-1 cursor-pointer font-body text-body-md leading-relaxed text-on-surface-strong',
                  item.done && 'text-on-surface-muted line-through',
                )}
              >
                {item.label}
              </label>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => remove(item.id)}
                aria-label={`Remove "${item.label}"`}
                className="opacity-60 group-hover:opacity-100 focus-visible:opacity-100"
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          )
        })}
      </ul>

      <form onSubmit={add} className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${baseId}-new`} className="sr-only">
          New deliverable
        </label>
        <input
          id={`${baseId}-new`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a deliverable…"
          className="h-9 min-w-0 flex-1 rounded-lg border border-outline-strong bg-background px-3 font-body text-body-sm outline-none transition-colors placeholder:text-on-surface-muted focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
        />
        <Button type="submit" variant="outline" disabled={!draft.trim()} className="h-9 rounded-md border-outline-strong px-4 text-on-surface-strong hover:border-primary hover:text-primary">
          <Plus aria-hidden="true" />
          Add
        </Button>
      </form>
    </SectionCard>
  )
}
