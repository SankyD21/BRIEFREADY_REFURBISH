'use client'

import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let frame = 0

    const move = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const animateRing = () => {
      ringX += (x - ringX) * 0.18
      ringY += (y - ringY) * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      frame = window.requestAnimationFrame(animateRing)
    }

    const onEnter = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null
      const interactive = target?.closest('a, button, input, textarea, select, [role="button"]')
      const card = target?.closest('[class*="card"], article, [data-cursor="card"]')
      ring.dataset.mode = interactive ? 'button' : card ? 'card' : 'text'
    }

    const onLeave = () => {
      ring.dataset.mode = 'default'
    }

    const onDown = () => document.documentElement.classList.add('cursor-clicking')
    const onUp = () => document.documentElement.classList.remove('cursor-clicking')

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    document.documentElement.classList.add('custom-cursor-active')
    frame = window.requestAnimationFrame(animateRing)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      document.documentElement.classList.remove('custom-cursor-active', 'cursor-clicking')
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" data-mode="default" aria-hidden="true" />
    </>
  )
}
