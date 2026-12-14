'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTheme } from '@/components/theme-provider'

const PULL_THRESHOLD = 42
const MAX_VISUAL_PULL = 86
const CLICK_MAX_MOVEMENT = 12

export function InteractiveLamp() {
  const { theme, mounted, toggleTheme } = useTheme()
  const isLit = theme === 'light'

  const [pullY, setPullY] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [thresholdReached, setThresholdReached] = useState(false)
  const [swayDeg, setSwayDeg] = useState(0)
  const [showHint, setShowHint] = useState(false)

  const handleRef = useRef<HTMLButtonElement>(null)
  const shadeRef = useRef<SVGGElement>(null)
  const pointerState = useRef<{
    active: boolean
    pointerId: number
    startY: number
    startX: number
    maxPull: number
    triggered: boolean
  }>({
    active: false,
    pointerId: -1,
    startY: 0,
    startX: 0,
    maxPull: 0,
    triggered: false,
  })
  const hintTimerRef = useRef<number | null>(null)
  const swayTimerRef = useRef<number | null>(null)
  const keyPullTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current)
      if (swayTimerRef.current) window.clearTimeout(swayTimerRef.current)
      if (keyPullTimerRef.current) window.clearTimeout(keyPullTimerRef.current)
    }
  }, [])

  const getLampOrigin = useCallback(() => {
    const rect = shadeRef.current?.getBoundingClientRect() ?? handleRef.current?.getBoundingClientRect()
    if (!rect) return undefined
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
  }, [])

  const triggerSway = useCallback((direction = 1) => {
    setSwayDeg(direction * 4.5)
    if (swayTimerRef.current) window.clearTimeout(swayTimerRef.current)
    swayTimerRef.current = window.setTimeout(() => {
      setSwayDeg(-direction * 2.2)
      swayTimerRef.current = window.setTimeout(() => {
        setSwayDeg(0)
      }, 220)
    }, 180)
  }, [])

  const flashHint = useCallback(() => {
    setShowHint(true)
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current)
    hintTimerRef.current = window.setTimeout(() => setShowHint(false), 2000)
  }, [])

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)

    pointerState.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
      startX: event.clientX,
      maxPull: 0,
      triggered: false,
    }
    setDragging(true)
    setThresholdReached(false)
    setShowHint(false)
  }

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const state = pointerState.current
    if (!state.active || state.pointerId !== event.pointerId) return

    const rawDy = Math.max(0, event.clientY - state.startY)
    const dx = event.clientX - state.startX
    // Soft rubber-band damping past the activation threshold
    const damped =
      rawDy <= PULL_THRESHOLD
        ? rawDy
        : PULL_THRESHOLD + (rawDy - PULL_THRESHOLD) * 0.42
    const clampedPull = Math.min(MAX_VISUAL_PULL, damped)

    state.maxPull = Math.max(state.maxPull, rawDy)
    setPullY(clampedPull)
    setSwayDeg(Math.max(-6, Math.min(6, dx * 0.08)))

    if (rawDy >= PULL_THRESHOLD && !state.triggered) {
      state.triggered = true
      setThresholdReached(true)
      toggleTheme(getLampOrigin())
    }
  }

  const finishDrag = (event: PointerEvent<HTMLButtonElement>) => {
    const state = pointerState.current
    if (!state.active || state.pointerId !== event.pointerId) return

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    const wasTap = state.maxPull < CLICK_MAX_MOVEMENT && !state.triggered
    const wasTriggered = state.triggered

    state.active = false
    setDragging(false)
    setPullY(0)
    setThresholdReached(false)

    if (wasTriggered) {
      triggerSway(1)
    } else if (wasTap) {
      // Ordinary click should NOT switch theme; provide playful tug & hint
      setPullY(10)
      window.setTimeout(() => setPullY(0), 140)
      triggerSway(-0.6)
      flashHint()
    } else {
      triggerSway(0.5)
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    setPullY(PULL_THRESHOLD)
    setThresholdReached(true)
    toggleTheme(getLampOrigin())
    triggerSway(1)
    if (keyPullTimerRef.current) window.clearTimeout(keyPullTimerRef.current)
    keyPullTimerRef.current = window.setTimeout(() => {
      setPullY(0)
      setThresholdReached(false)
    }, 240)
  }

  const cordBaseLength = 34
  const totalCordLength = cordBaseLength + pullY
  const shadeDrop = Math.min(8, pullY * 0.11)

  return (
    <div
      className="pointer-events-none fixed right-3 top-0 z-50 flex flex-col items-center select-none sm:right-5"
      data-interactive-lamp
      data-theme-state={mounted ? theme : 'light'}
    >
      {/* Ambient light halo beneath the lamp when illuminated */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 transition-all duration-500"
        style={{
          width: isLit ? '132px' : '48px',
          height: isLit ? '120px' : '40px',
          opacity: isLit ? 0.85 : 0.12,
          background: isLit
            ? 'radial-gradient(ellipse at 50% 34%, rgba(253, 230, 138, 0.42), rgba(20, 184, 166, 0.14) 48%, transparent 74%)'
            : 'radial-gradient(ellipse at 50% 34%, rgba(45, 212, 191, 0.16), transparent 70%)',
        }}
      />

      {/* Hanging lamp SVG */}
      <svg
        width="64"
        height={78 + MAX_VISUAL_PULL}
        viewBox={`0 0 64 ${78 + MAX_VISUAL_PULL}`}
        className="overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lamp-shade-grad-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="55%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>
          <linearGradient id="lamp-shade-grad-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="60%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <radialGradient id="lamp-bulb-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
          </radialGradient>
        </defs>

        {/* Ceiling mount */}
        <path
          d="M 22 0 L 42 0 L 39 5 C 39 6.5 25 6.5 25 5 Z"
          fill={isLit ? '#0f172a' : '#334155'}
        />

        {/* Pendulum assembly */}
        <g
          ref={shadeRef}
          style={{
            transformOrigin: '32px 4px',
            transform: `translateY(${shadeDrop}px) rotate(${swayDeg}deg)`,
            transition: dragging ? 'none' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Suspension cable */}
          <line
            x1="32"
            y1="5"
            x2="32"
            y2="25"
            stroke={isLit ? '#334155' : '#64748b'}
            strokeWidth="1.75"
            strokeLinecap="round"
          />

          {/* Top socket cap */}
          <rect
            x="28"
            y="22"
            width="8"
            height="6"
            rx="2"
            fill={isLit ? '#0f766e' : '#475569'}
          />

          {/* Soft light cone when ON */}
          <polygon
            points="18,46 46,46 58,92 6,92"
            fill={isLit ? 'rgba(254, 243, 199, 0.28)' : 'transparent'}
            style={{ transition: 'fill 360ms ease' }}
          />

          {/* Warm bulb */}
          <circle
            cx="32"
            cy="46"
            r="5.5"
            fill={isLit ? 'url(#lamp-bulb-glow)' : '#1e293b'}
            stroke={isLit ? '#f59e0b' : '#475569'}
            strokeWidth="1"
            style={{ transition: 'fill 260ms ease, stroke 260ms ease' }}
          />

          {/* Sculpted shade */}
          <path
            d="M 27 27 C 27 27, 15 33, 13 45 C 12.6 46.8, 14 47.5, 16 47.5 L 48 47.5 C 50 47.5, 51.4 46.8, 51 45 C 49 33, 37 27, 37 27 Z"
            fill={isLit ? 'url(#lamp-shade-grad-light)' : 'url(#lamp-shade-grad-dark)'}
            stroke={isLit ? 'rgba(15, 118, 110, 0.35)' : 'rgba(148, 163, 184, 0.28)'}
            strokeWidth="1"
          />
          {/* Subtle inner rim */}
          <ellipse
            cx="32"
            cy="47.2"
            rx="16"
            ry="2.1"
            fill={isLit ? '#fef3c7' : '#0f172a'}
            opacity={isLit ? 0.55 : 0.75}
          />

          {/* Pull cord */}
          <line
            x1="38"
            y1="47"
            x2="38"
            y2={47 + totalCordLength}
            stroke={thresholdReached ? '#14b8a6' : isLit ? '#475569' : '#94a3b8'}
            strokeWidth="1.6"
            strokeDasharray="2.5 2.5"
            strokeLinecap="round"
            style={{
              transition: dragging ? 'stroke 150ms ease' : 'all 340ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />

          {/* Pull bead / weight */}
          <g
            style={{
              transform: `translateY(${totalCordLength}px)`,
              transition: dragging ? 'none' : 'transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <rect
              x="33.5"
              y="45"
              width="9"
              height="14"
              rx="4.5"
              fill={thresholdReached ? '#14b8a6' : isLit ? '#0f766e' : '#2dd4bf'}
              stroke={isLit ? '#ffffff' : '#0f172a'}
              strokeWidth="1.5"
            />
            <circle cx="38" cy="54" r="1.4" fill={isLit ? '#ccfbf1' : '#0b1220'} />
          </g>
        </g>
      </svg>

      {/* Interactive pointer + keyboard switch positioned over the pull cord */}
      <button
        ref={handleRef}
        type="button"
        role="switch"
        aria-checked={!isLit}
        aria-label={
          isLit
            ? 'Pull lamp cord down or press Enter to switch lights off and enable dark mode'
            : 'Pull lamp cord down or press Enter to switch lights on and enable light mode'
        }
        title={isLit ? 'Pull cord down for dark mode' : 'Pull cord down for light mode'}
        data-lamp-cord
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={onKeyDown}
        className="pointer-events-auto absolute left-[20px] flex h-[64px] w-[36px] touch-none cursor-grab items-end justify-center rounded-full bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-dark-accent active:cursor-grabbing"
        style={{
          top: `${44 + pullY}px`,
          transition: dragging ? 'none' : 'top 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <span className="sr-only">
          {isLit ? 'Lamp is on (light mode). Pull down to turn off.' : 'Lamp is off (dark mode). Pull down to turn on.'}
        </span>
      </button>

      {/* Subtle handwritten hint if user taps instead of pulling */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute right-0 top-[112px] whitespace-nowrap rounded-full border border-dark-outline bg-dark-surface px-2.5 py-1 text-[11px] font-medium text-dark-heading shadow-md backdrop-blur-md transition-all duration-200 ${
          showHint ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
        }`}
      >
        Pull cord down ↓
      </div>
    </div>
  )
}
