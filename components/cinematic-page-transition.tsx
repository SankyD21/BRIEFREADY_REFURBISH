'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

const CINEMATIC_ROUTES: Record<string, string> = {
  '/': 'Home',
  '/analyze': 'Analyse',
  '/how-it-works': 'How it works',
  '/results': 'Results',
  '/about': 'About',
}

export function CinematicPageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const previousPath = useRef(pathname)
  const activeRef = useRef(false)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    const main = document.querySelector('main')
    if (!main) return
    main.classList.remove('page-enter')
    void main.offsetWidth
    main.classList.add('page-enter')
  }, [pathname])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      document.documentElement.classList.remove('cinematic-fallback-active')
      document.querySelectorAll('.cinematic-blur-overlay, .cinematic-title-layer').forEach((node) => node.remove())
    }
  }, [])

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const target = event.target instanceof Element ? event.target.closest('a') : null
      if (!(target instanceof HTMLAnchorElement) || activeRef.current) return
      if (!target.closest('header') || target.closest('footer')) return

      const href = target.getAttribute('href')
      if (!href || href.startsWith('#') || target.getAttribute('target')) return

      const url = new URL(href, window.location.href)
      const navLabel = target.dataset.navLabel || target.textContent?.trim()
      if (url.origin !== window.location.origin || CINEMATIC_ROUTES[url.pathname] !== navLabel) return

      const destination = url.pathname + url.search + url.hash
      const current = window.location.pathname + window.location.search + window.location.hash
      if (destination === current) return

      event.preventDefault()
      activeRef.current = true
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []

      // Phase 1 (0-80ms): physical inward press feedback on the clicked nav item
      target.classList.remove('nav-link-pressed')
      void target.offsetWidth
      target.classList.add('nav-link-pressed')

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        target.classList.remove('nav-link-pressed')
        router.push(destination)
        activeRef.current = false
        return
      }

      const rect = target.getBoundingClientRect()
      const computed = window.getComputedStyle(target)
      const title = navLabel || 'Page'
      const isDark = document.documentElement.classList.contains('dark')

      // Separate Layer 1: Background blur overlay (NO children, NO perspective, NO transform)
      const blurOverlay = document.createElement('div')
      blurOverlay.className = 'cinematic-blur-overlay'
      blurOverlay.setAttribute('aria-hidden', 'true')
      document.body.appendChild(blurOverlay)

      // Separate Layer 2: Crisp 3D title stage above the blur overlay
      const titleLayer = document.createElement('div')
      titleLayer.className = 'cinematic-title-layer'
      titleLayer.setAttribute('aria-hidden', 'true')

      const clone = document.createElement('span')
      clone.className = 'cinematic-nav-title'
      clone.textContent = title

      const baseFontSize = parseFloat(computed.fontSize) || 16
      const scaleRatio = window.innerWidth >= 768 ? 3.0 : 2.6
      const targetFontSize = Math.round(baseFontSize * scaleRatio)
      const initialScale = baseFontSize / targetFontSize

      const startCenterX = rect.left + rect.width / 2
      const startCenterY = rect.top + rect.height / 2
      const deltaX = window.innerWidth / 2 - startCenterX
      const deltaY = window.innerHeight / 2 - startCenterY

      Object.assign(clone.style, {
        left: `${startCenterX}px`,
        top: `${startCenterY}px`,
        fontFamily: computed.fontFamily,
        fontSize: `${targetFontSize}px`,
        fontWeight: computed.fontWeight || '700',
        lineHeight: '1.05',
        letterSpacing: '-0.02em',
        color: isDark ? '#F1F5F9' : '#0F172A',
        transform: `translate3d(-50%, -50%, 0px) scale(${initialScale}) rotateY(0deg) rotateX(0deg)`,
      })

      titleLayer.appendChild(clone)
      document.body.appendChild(titleLayer)

      // Flush initial styles before starting transitions
      void blurOverlay.offsetWidth
      void clone.offsetWidth

      const originalOpacity = target.style.opacity

      // 75ms: Release link press, hide original link text, start moving & enlarging clone (300ms)
      const moveTimer = window.setTimeout(() => {
        target.classList.remove('nav-link-pressed')
        target.style.opacity = '0'
        document.documentElement.classList.add('cinematic-fallback-active')
        blurOverlay.classList.add('is-blurred')

        clone.animate(
          [
            {
              transform: `translate3d(-50%, -50%, 0px) scale(${initialScale}) rotateY(0deg) rotateX(0deg)`,
              opacity: 1,
              offset: 0,
            },
            {
              transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 90px) scale(1) rotateY(0deg) rotateX(0deg)`,
              opacity: 1,
              offset: 1,
            },
          ],
          {
            duration: 300,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          },
        )
      }, 75)

      // 375ms -> 675ms (300ms): Perform crisp 3D flip while background stays blurred
      const flipTimer = window.setTimeout(() => {
        clone.animate(
          [
            {
              transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 90px) scale(1) rotateY(0deg) rotateX(0deg)`,
              offset: 0,
            },
            {
              transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 150px) scale(1.04) rotateY(180deg) rotateX(8deg)`,
              offset: 0.5,
            },
            {
              transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 110px) scale(1) rotateY(360deg) rotateX(0deg)`,
              offset: 1,
            },
          ],
          {
            duration: 300,
            easing: 'cubic-bezier(0.32, 0.08, 0.24, 1)',
            fill: 'forwards',
          },
        )
      }, 375)

      // 590ms: Trigger route navigation while screen is blurred
      const routeTimer = window.setTimeout(() => {
        try {
          router.push(destination)
        } catch {
          target.style.opacity = originalOpacity
          document.documentElement.classList.remove('cinematic-fallback-active')
          blurOverlay.remove()
          titleLayer.remove()
          activeRef.current = false
        }
      }, 590)

      // 675ms -> 955ms (280ms): Title retreats backwards into depth and gradually disappears
      const retreatTimer = window.setTimeout(() => {
        clone.animate(
          [
            {
              transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), 110px) scale(1) rotateY(360deg)`,
              opacity: 1,
              offset: 0,
            },
            {
              transform: `translate3d(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px), -540px) scale(0.28) rotateY(360deg)`,
              opacity: 0,
              offset: 1,
            },
          ],
          {
            duration: 280,
            easing: 'cubic-bezier(0.4, 0, 0.75, 0.15)',
            fill: 'forwards',
          },
        )
      }, 675)

      // 790ms -> 1060ms (270ms): Background blur clears smoothly as destination page is revealed
      const revealTimer = window.setTimeout(() => {
        blurOverlay.classList.remove('is-blurred')
        document.documentElement.classList.remove('cinematic-fallback-active')
      }, 790)

      // 1100ms: Complete cleanup (~1.1s total)
      const finishTimer = window.setTimeout(() => {
        target.style.opacity = originalOpacity
        target.classList.remove('nav-link-pressed')
        blurOverlay.remove()
        titleLayer.remove()
        activeRef.current = false
      }, 1100)

      timersRef.current = [moveTimer, flipTimer, routeTimer, retreatTimer, revealTimer, finishTimer]
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [router])

  return <>{children}</>
}
