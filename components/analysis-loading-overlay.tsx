'use client'

import { useEffect, useRef, useState } from 'react'
import type { AnalysisStatus } from '@/components/results-panel'

export function AnalysisLoadingOverlay({
  status,
  progress,
  stage,
}: {
  status: AnalysisStatus
  progress: number
  stage: string
}) {
  const [present, setPresent] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [waterY, setWaterY] = useState(220)
  const frameRef = useRef<number>(0)
  const waterYRef = useRef(220)
  const statusTimers = useRef<number[]>([])
  const leaveTimerRef = useRef<number>(0)
  const enteredAtRef = useRef<number>(0)
  const successStartedRef = useRef(false)
  const mountedRef = useRef(true)
  const previousStatusRef = useRef<AnalysisStatus>('idle')

  useEffect(() => {
    mountedRef.current = true
    statusTimers.current.forEach((timer) => window.clearTimeout(timer))
    statusTimers.current = []
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current)

    if (status === 'idle') {
      successStartedRef.current = false
      enteredAtRef.current = 0
      previousStatusRef.current = 'idle'
      setPresent(false)
      setLeaving(false)
      setWaterY(220)
      waterYRef.current = 220
      return
    }

    setPresent(true)
    setLeaving(false)

    if (status === 'loading' && previousStatusRef.current !== 'loading') {
      enteredAtRef.current = performance.now()
      successStartedRef.current = false
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (status === 'loading') {
      if (reducedMotion) {
        const targetY = 220 - 2.8 * progress
        setWaterY(targetY)
        waterYRef.current = targetY
        return
      }

      const targetY = 220 - 2.8 * progress
      const fromY = waterYRef.current
      const startedAt = performance.now()
      const animate = (now: number) => {
        const elapsed = Math.min(1, (now - startedAt) / 480)
        const eased = 1 - Math.pow(1 - elapsed, 3)
        const nextY = fromY + (targetY - fromY) * eased
        waterYRef.current = nextY
        setWaterY(nextY)
        if (elapsed < 1) frameRef.current = window.requestAnimationFrame(animate)
      }
      frameRef.current = window.requestAnimationFrame(animate)
      return
    }

    if (status === 'success') {
      if (successStartedRef.current) return
      successStartedRef.current = true

      if (reducedMotion) {
        setWaterY(-60)
        waterYRef.current = -60
        statusTimers.current = [window.setTimeout(() => setLeaving(true), 120)]
      } else {
        const remainingWritingTime = Math.max(0, 2600 - (performance.now() - enteredAtRef.current))
        const startFill = window.setTimeout(() => {
          if (!mountedRef.current) return
          const startedAt = performance.now()
          const fromY = waterYRef.current
          const animate = (now: number) => {
            if (!mountedRef.current) return
            const elapsed = Math.min(1, (now - startedAt) / 900)
            const eased = 1 - Math.pow(1 - elapsed, 4)
            const nextY = fromY + (-60 - fromY) * eased
            waterYRef.current = nextY
            setWaterY(nextY)
            if (elapsed < 1) {
              frameRef.current = window.requestAnimationFrame(animate)
            } else {
              statusTimers.current.push(window.setTimeout(() => {
                if (mountedRef.current) setLeaving(true)
              }, 520))
            }
          }
          frameRef.current = window.requestAnimationFrame(animate)
        }, remainingWritingTime)
        statusTimers.current.push(startFill)
      }
      return
    }

    if (status === 'error') {
      statusTimers.current = [window.setTimeout(() => {
        if (mountedRef.current) setLeaving(true)
      }, reducedMotion ? 80 : 520)]
    }

    previousStatusRef.current = status

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
    }
  }, [status, progress])

  useEffect(() => {
    if (!leaving) return
    leaveTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setPresent(false)
    }, 900)
    return () => {
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = 0
    }
  }, [leaving])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      statusTimers.current.forEach((timer) => window.clearTimeout(timer))
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      if (leaveTimerRef.current) window.clearTimeout(leaveTimerRef.current)
    }
  }, [])

  if (!present) return null

  return (
    <div
      className={`analysis-liquid-overlay${leaving ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={status === 'error' ? 'Analysis failed' : status === 'success' ? 'Analysis complete' : 'Analysing request'}
    >
      <div className="analysis-liquid-stage">
        <svg
          className="analysis-liquid-signature"
          viewBox="0 0 820 220"
          role="img"
          aria-labelledby="analysis-liquid-title"
        >
          <title id="analysis-liquid-title">BriefReady</title>
          <defs>
            <clipPath id="analysis-liquid-letter-mask" clipPathUnits="userSpaceOnUse">
              <text
                x="410"
                y="142"
                textAnchor="middle"
                style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '132px', fontWeight: 700, letterSpacing: '-3px' }}
              >
                BriefReady
              </text>
            </clipPath>
            <mask id="analysis-liquid-letter-mask-soft" maskUnits="userSpaceOnUse" x="0" y="0" width="820" height="220">
              <rect x="0" y="0" width="820" height="220" fill="black" />
              <text
                x="410"
                y="142"
                textAnchor="middle"
                fill="white"
                style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '132px', fontWeight: 700, letterSpacing: '-3px' }}
              >
                BriefReady
              </text>
            </mask>
            <linearGradient id="analysis-liquid-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#79D8F0" />
              <stop offset="18%" stopColor="#34A7D8" />
              <stop offset="52%" stopColor="#1678B8" />
              <stop offset="78%" stopColor="#15579A" />
              <stop offset="100%" stopColor="#123F73" />
            </linearGradient>
            <linearGradient id="analysis-liquid-sheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <filter id="analysis-liquid-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <text
            x="410"
            y="142"
            textAnchor="middle"
            className="analysis-letter-outline"
            style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '132px', fontWeight: 700, letterSpacing: '-3px' }}
          >
            BriefReady
          </text>

          <g clipPath="url(#analysis-liquid-letter-mask)" mask="url(#analysis-liquid-letter-mask-soft)">
            <g className={`analysis-liquid-body${status === 'success' ? ' is-settling' : ''}`} style={{ transform: `translateY(${waterY}px)` }}>
              <rect x="0" y="0" width="820" height="220" fill="url(#analysis-liquid-gradient)" />

              <path
                className="analysis-ocean-wave analysis-ocean-wave-deep"
                d="M -250 18 C -184 -2 -118 32 -52 13 C 14 -6 80 31 146 10 C 212 -11 278 34 344 12 C 410 -10 476 29 542 10 C 608 -9 674 33 740 12 C 806 -9 872 31 938 11 C 1004 -10 1070 30 1136 10 L 1136 42 L -250 42 Z"
                fill="#0E4F83"
                opacity="0.56"
              />
              <path
                className="analysis-ocean-wave analysis-ocean-wave-mid"
                d="M -220 14 C -158 31 -96 -7 -34 15 C 28 37 90 -8 152 13 C 214 34 276 -7 338 14 C 400 35 462 -5 524 14 C 586 33 648 -6 710 14 C 772 34 834 -5 896 14 C 958 33 1020 -6 1082 14 L 1082 39 L -220 39 Z"
                fill="#2F91C5"
                opacity="0.48"
              />
              <path
                className="analysis-ocean-wave analysis-ocean-wave-cyan"
                d="M -280 9 C -210 23 -140 -5 -70 9 C 0 23 70 -6 140 9 C 210 24 280 -5 350 9 C 420 23 490 -5 560 9 C 630 24 700 -6 770 9 C 840 23 910 -5 980 9 C 1050 24 1120 -5 1190 9 L 1190 27 L -280 27 Z"
                fill="#82D7E9"
                opacity="0.46"
              />
              <path
                className="analysis-ocean-wave analysis-ocean-wave-highlight"
                d="M -260 5 C -192 13 -124 -3 -56 5 C 12 13 80 -3 148 5 C 216 13 284 -3 352 5 C 420 13 488 -3 556 5 C 624 13 692 -3 760 5 C 828 13 896 -3 964 5 C 1032 13 1100 -3 1168 5 L 1168 14 L -260 14 Z"
                fill="#D7F4FA"
                opacity="0.58"
              />

              <rect x="0" y="22" width="820" height="198" fill="url(#analysis-liquid-sheen)" opacity="0.12" />
              <ellipse cx="410" cy="7" rx="300" ry="8" fill="#D8F5FA" opacity="0.12" filter="url(#analysis-liquid-glow)" />
            </g>
          </g>

          <text
            x="410"
            y="142"
            textAnchor="middle"
            className="analysis-letter-write"
            style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '132px', fontWeight: 700, letterSpacing: '-3px' }}
          >
            BriefReady
          </text>

          <path
            className="analysis-liquid-underline"
            pathLength="100"
            d="M 64 164 C 215 176, 440 154, 620 165 C 680 168, 720 163, 750 156"
          />
        </svg>
        <p className="analysis-liquid-tagline font-hand text-2xl tracking-wide text-dark-accent sm:text-3xl">
          {status === 'error' ? 'taking another look' : status === 'success' ? 'brief ready' : stage || 'finding the clarity'}
        </p>
      </div>
    </div>
  )
}
