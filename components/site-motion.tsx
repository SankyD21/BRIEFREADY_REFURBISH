'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function SiteMotion() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let activeStack = false
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-stack-card]'))
    const parallaxItems = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const depthItems = Array.from(document.querySelectorAll<HTMLElement>('[data-depth]'))
    let rafId = 0

    const updateScrollEffects = () => {
      rafId = 0
      if (activeStack && cards.length) {
        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect()
          const viewportProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
          const progress = Math.max(0, Math.min(1, viewportProgress))
          card.style.setProperty('--stack-progress', progress.toFixed(3))
          card.style.setProperty('--stack-index', String(index))
        })
      }

      if (parallaxItems.length) {
        const viewportH = window.innerHeight || 800
        parallaxItems.forEach((item) => {
          const speed = parseFloat(item.dataset.parallax || '0.06')
          const rect = item.getBoundingClientRect()
          if (rect.bottom < -120 || rect.top > viewportH + 120) return
          const centerOffset = rect.top + rect.height / 2 - viewportH / 2
          const translateY = Math.max(-24, Math.min(24, centerOffset * speed))
          item.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`
        })
      }

      if (depthItems.length) {
        const viewportH = window.innerHeight || 800
        depthItems.forEach((item) => {
          const amount = parseFloat(item.dataset.depth || '0.035')
          const rect = item.getBoundingClientRect()
          if (rect.bottom < -160 || rect.top > viewportH + 160) return
          const centerOffset = rect.top + rect.height / 2 - viewportH / 2
          const normalized = Math.max(-1, Math.min(1, centerOffset / (viewportH * 0.72)))
          const translateY = Math.max(-18, Math.min(18, normalized * amount * viewportH))
          const scale = 1 - Math.abs(normalized) * 0.008
          item.style.setProperty('--depth-y', `${translateY.toFixed(1)}px`)
          item.style.setProperty('--depth-scale', scale.toFixed(4))
        })
      }
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(updateScrollEffects)
    }

    let observer: IntersectionObserver | null = null
    if (cards.length) {
      observer = new IntersectionObserver(
        (entries) => {
          activeStack = entries.some((entry) => entry.isIntersecting)
          updateScrollEffects()
        },
        { threshold: [0, 0.1, 0.5, 1] },
      )
      const list = cards[0].closest('[data-stack-list]')
      if (list) observer.observe(list)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateScrollEffects()

    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const magneticItems = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const cleanups: (() => void)[] = []

    if (isFinePointer) {
      const tiltItems = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'))

      tiltItems.forEach((item) => {
        const intensity = Math.max(2, Math.min(8, parseFloat(item.dataset.tilt || '4')))
        const move = (event: PointerEvent) => {
          if (event.pointerType === 'touch') return
          const rect = item.getBoundingClientRect()
          const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
          const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
          item.style.setProperty('--tilt-x', `${(-y * intensity).toFixed(2)}deg`)
          item.style.setProperty('--tilt-y', `${(x * intensity).toFixed(2)}deg`)
          item.style.setProperty('--tilt-lift', '-5px')
        }
        const reset = () => {
          item.style.setProperty('--tilt-x', '0deg')
          item.style.setProperty('--tilt-y', '0deg')
          item.style.setProperty('--tilt-lift', '0px')
        }

        item.addEventListener('pointermove', move)
        item.addEventListener('pointerleave', reset)
        cleanups.push(() => {
          item.removeEventListener('pointermove', move)
          item.removeEventListener('pointerleave', reset)
          item.style.removeProperty('--tilt-x')
          item.style.removeProperty('--tilt-y')
          item.style.removeProperty('--tilt-lift')
        })
      })

      magneticItems.forEach((item) => {
        const move = (event: PointerEvent) => {
          if (event.pointerType === 'touch') return
          const rect = item.getBoundingClientRect()
          const x = event.clientX - (rect.left + rect.width / 2)
          const y = event.clientY - (rect.top + rect.height / 2)
          item.style.transform = `translate3d(${(x * 0.12).toFixed(2)}px, ${(y * 0.16).toFixed(2)}px, 0) scale(1.018)`
        }
        const reset = () => {
          item.style.transform = 'translate3d(0, 0, 0) scale(1)'
        }

        item.addEventListener('pointermove', move)
        item.addEventListener('pointerleave', reset)
        cleanups.push(() => {
          item.removeEventListener('pointermove', move)
          item.removeEventListener('pointerleave', reset)
          item.style.transform = ''
        })
      })
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [pathname])

  return null
}
