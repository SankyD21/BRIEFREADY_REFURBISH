'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/analyze', label: 'Analyse' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/verify-demo', label: 'Verification demo' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
]

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg'

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6">
      <nav aria-label="Primary navigation" className="glass-nav mx-auto mr-14 flex max-w-[1120px] items-center justify-between gap-6 rounded-xl px-5 py-3 sm:mr-16 xl:mr-auto">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className={cn('rounded-sm font-display text-title-lg font-bold', focusRing)}
        >
          <span className="text-dark-heading">Brief</span><span className="text-dark-accent">Ready</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  data-nav-label={link.label}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative block px-1 py-2 text-label-lg font-label font-bold transition-colors duration-200',
                    active ? 'text-dark-accent' : 'text-on-dark-bg hover:text-dark-heading',
                    focusRing,
                  )}
                >
                  {link.label}
                  {active && <span className="nav-active-indicator" aria-hidden="true" />}
                </Link>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={cn(
            'inline-flex size-10 items-center justify-center rounded-md text-dark-heading hover:bg-dark-surface md:hidden',
            focusRing,
          )}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <div id="mobile-nav" hidden={!open} className="glass-nav mx-auto mr-14 mt-2 max-w-[1120px] rounded-xl sm:mr-16 md:hidden">
        <ul className="mx-auto flex max-w-[1152px] flex-col gap-1 px-6 py-3">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  data-nav-label={link.label}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative flex rounded-md px-3 py-2.5 text-label-lg font-label font-bold transition-colors duration-200',
                    active ? 'bg-primary-container text-primary' : 'text-on-dark-bg hover:bg-primary-container/50 hover:text-dark-heading',
                    focusRing,
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}
