import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type MarkerTone = 'teal' | 'green' | 'charcoal' | 'amber'

const TONE_STROKE: Record<MarkerTone, string> = {
  teal: 'text-dark-accent',
  green: 'text-status-confirmed',
  charcoal: 'text-on-surface-muted',
  amber: 'text-status-unclear',
}

export function MarkerUnderline({
  variant = 'sweep',
  tone = 'teal',
  className,
}: {
  variant?: 'sweep' | 'wave' | 'double'
  tone?: MarkerTone
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('pointer-events-none block h-3.5 w-full overflow-visible', TONE_STROKE[tone], className)}
    >
      {variant === 'sweep' && (
        <path
          data-marker-draw
          d="M 3 11.5 C 48 5.2, 128 14.8, 217 7.6"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="marker-stroke"
          style={{ ['--marker-len' as string]: '240' }}
        />
      )}
      {variant === 'wave' && (
        <path
          data-marker-draw
          d="M 4 10 C 32 4, 56 15, 86 9 C 118 3, 148 15, 180 9 C 196 6, 208 8, 216 10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="marker-stroke"
          style={{ ['--marker-len' as string]: '260' }}
        />
      )}
      {variant === 'double' && (
        <>
          <path
            data-marker-draw
            d="M 4 8.5 C 58 4, 144 11.5, 216 6"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="marker-stroke"
            style={{ ['--marker-len' as string]: '230' }}
          />
          <path
            data-marker-draw
            d="M 18 14.2 C 80 11.2, 148 16.5, 206 12.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            opacity="0.72"
            className="marker-stroke marker-stroke-delay"
            style={{ ['--marker-len' as string]: '210' }}
          />
        </>
      )}
    </svg>
  )
}

export function MarkerCircle({
  children,
  tone = 'teal',
  className,
}: {
  children: ReactNode
  tone?: MarkerTone
  className?: string
}) {
  return (
    <span className={cn('relative inline-block px-1.5', className)}>
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 180 68"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn('pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible', TONE_STROKE[tone])}
      >
        <path
          data-marker-draw
          d="M 18 22 C 38 6, 134 4, 164 24 C 182 36, 162 58, 98 61 C 34 64, 6 48, 12 28 C 16 14, 52 10, 82 11"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="marker-stroke"
          style={{ ['--marker-len' as string]: '460' }}
        />
      </svg>
    </span>
  )
}

export function MarkerHighlight({
  children,
  tone = 'mint',
  className,
}: {
  children: ReactNode
  tone?: 'mint' | 'amber' | 'sky'
  className?: string
}) {
  const fillClass =
    tone === 'mint'
      ? 'fill-teal-200/65 dark:fill-teal-500/25'
      : tone === 'amber'
        ? 'fill-amber-200/70 dark:fill-amber-500/25'
        : 'fill-sky-200/65 dark:fill-sky-500/25'

  return (
    <span className={cn('relative inline-block px-1', className)}>
      <svg
        viewBox="0 0 200 36"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-1 bottom-0.5 h-[72%] w-[calc(100%+8px)]"
      >
        <path
          d="M 4 12 C 52 7, 146 9, 196 11 L 194 30 C 142 32, 48 29, 2 31 Z"
          className={fillClass}
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </span>
  )
}

export function MarkerArrow({
  direction = 'curved-right',
  tone = 'teal',
  className,
}: {
  direction?: 'curved-right' | 'curved-down' | 'left'
  tone?: MarkerTone
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 88 52"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none shrink-0 overflow-visible', TONE_STROKE[tone], className)}
    >
      {direction === 'curved-right' && (
        <>
          <path
            data-marker-draw
            d="M 6 38 C 22 14, 52 10, 76 24"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="marker-stroke"
            style={{ ['--marker-len' as string]: '100' }}
          />
          <path
            data-marker-draw
            d="M 65 15 L 78 25 L 64 31"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="marker-stroke marker-stroke-delay"
            style={{ ['--marker-len' as string]: '40' }}
          />
        </>
      )}
      {direction === 'curved-down' && (
        <>
          <path
            data-marker-draw
            d="M 14 6 C 46 8, 64 20, 62 42"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="marker-stroke"
            style={{ ['--marker-len' as string]: '90' }}
          />
          <path
            data-marker-draw
            d="M 53 33 L 62 44 L 70 33"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="marker-stroke marker-stroke-delay"
            style={{ ['--marker-len' as string]: '40' }}
          />
        </>
      )}
      {direction === 'left' && (
        <>
          <path
            data-marker-draw
            d="M 80 26 C 56 14, 30 16, 10 26"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="marker-stroke"
            style={{ ['--marker-len' as string]: '95' }}
          />
          <path
            data-marker-draw
            d="M 21 17 L 9 26 L 22 33"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="marker-stroke marker-stroke-delay"
            style={{ ['--marker-len' as string]: '40' }}
          />
        </>
      )}
    </svg>
  )
}

export function MarkerNote({
  children,
  tone = 'teal',
  className,
}: {
  children: ReactNode
  tone?: MarkerTone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-hand text-[19px] leading-none tracking-wide select-none',
        TONE_STROKE[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function MarkerDivider({ className }: { className?: string }) {
  return (
    <div className={cn('mx-auto flex w-full max-w-[1152px] items-center justify-center px-6 py-2', className)} aria-hidden="true">
      <svg viewBox="0 0 640 24" fill="none" className="h-5 w-full max-w-[640px] text-outline-strong opacity-80">
        <path
          data-marker-draw
          d="M 8 12 C 92 7, 168 17, 256 11 C 344 5, 426 16, 514 11 C 566 8, 602 13, 632 11"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="7 7"
          className="marker-stroke"
          style={{ ['--marker-len' as string]: '660' }}
        />
        <circle cx="320" cy="11" r="3" className="fill-dark-accent/60" />
      </svg>
    </div>
  )
}

export function MarkerCheck({
  tone = 'green',
  className,
}: {
  tone?: MarkerTone
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      aria-hidden="true"
      className={cn('size-5 shrink-0 overflow-visible', TONE_STROKE[tone], className)}
    >
      <path
        data-marker-draw
        d="M 4 13.5 L 10.5 19.5 C 14.5 13, 19.5 7.5, 25 3.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="marker-stroke"
        style={{ ['--marker-len' as string]: '45' }}
      />
    </svg>
  )
}
