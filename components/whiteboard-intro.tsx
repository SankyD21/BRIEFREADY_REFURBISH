'use client'

import { useEffect, useState } from 'react'

export function WhiteboardIntro() {
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setVisible(true)

    if (reducedMotion) {
      setVisible(false)
      return
    }

    const leaveTimer = window.setTimeout(() => setLeaving(true), 3350)
    const doneTimer = window.setTimeout(() => {
      setVisible(false)
    }, 4150)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
    }
  }, [])

  function skip() {
    setLeaving(true)
    window.setTimeout(() => setVisible(false), 300)
  }

  if (!visible) return null

  return (
    <div
      className={`whiteboard-intro${leaving ? ' is-leaving' : ''}`}
      role="presentation"
      aria-label="BriefReady introduction"
    >
      <button type="button" className="whiteboard-skip" onClick={skip}>
        Skip introduction
      </button>

      <div className="relative flex flex-col items-center gap-3 px-4">
        <svg
          className="whiteboard-signature"
          viewBox="0 0 820 220"
          role="img"
          aria-labelledby="whiteboard-title"
          fill="none"
        >
          <title id="whiteboard-title">BriefReady</title>

          {/* One SVG text run means the browser handles kerning and every glyph has one, stable position. */}
          <text
            x="410"
            y="142"
            textAnchor="middle"
            className="whiteboard-letter-stroke"
            style={{ fontFamily: 'var(--font-caveat), cursive', fontSize: '132px', fontWeight: 700, letterSpacing: '-3px' }}
          >
            BriefReady
          </text>

          <path
            pathLength={100}
            className="whiteboard-underline"
            d="M 64 164 C 215 176, 440 154, 620 165 C 680 168, 720 163, 750 156"
          />
        </svg>

        <p className="whiteboard-tagline font-hand text-2xl tracking-wide text-dark-accent opacity-0 sm:text-3xl">
          clarity before development
        </p>
      </div>
    </div>
  )
}
