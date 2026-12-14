type PageHeaderProps = {
  eyebrow: string
  title: string
  description?: string
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="flex max-w-3xl flex-col gap-3">
      <p className="text-sm font-medium uppercase tracking-wider text-primary">{eyebrow}</p>
      <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {description ? <p className="text-pretty text-base leading-relaxed text-muted-foreground">{description}</p> : null}
    </header>
  )
}

export function SectionHeading({ id, title, description }: { id: string; title: string; description?: string }) {
  return (
    <div className="flex max-w-2xl flex-col gap-2">
      <h2 id={id} className="text-balance text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {description ? <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  )
}
