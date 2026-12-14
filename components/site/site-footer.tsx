import Link from 'next/link'

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/analyze', label: 'Analyse' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/verify-demo', label: 'Verification demo' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-dark-outline bg-dark-surface/85 text-on-dark-bg backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1152px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-sm font-label text-label-lg font-bold text-on-dark-bg transition-colors duration-120 hover:text-dark-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="font-body text-body-sm text-on-dark-bg">
          AI results are drafts for human review.
        </p>
      </div>
    </footer>
  )
}
