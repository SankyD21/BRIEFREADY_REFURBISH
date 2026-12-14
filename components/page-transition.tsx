'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'

export function PageTransition({ children }: { children: ReactNode }) {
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
    main.classList.remove('page-enter', 'page-out')
    void main.offsetWidth
    main.classList.add('page-enter')
  }, [pathname])

  useEffect(() => () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
  }, [])

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const target = event.target instanceof Element ? event.target.closest('a') : null
      if (!(target instanceof HTMLAnchorElement) || activeRef.current) return

      const href = target.getAttribute('href')
      if (!href || href.startsWith('#') || target.getAttribute('target')) return

      const url = new URL(href, window.location.href)
      if (url.origin !== window.location.origin) return

      const destination = url.pathname + url.search + url.hash
      const current = window.location.pathname + window.location.search + window.location.hash
      if (destination === current) return

      event.preventDefault()
      activeRef.current = true

      target.classList.remove('nav-link-pressed')
      void target.offsetWidth
      target.classList.add('nav-link-pressed')

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reducedMotion) {
        target.classList.remove('nav-link-pressed')
        router.push(destination)
        activeRef.current = false
        return
      }

      const rect = target.getBoundingClientRect()
      const computed = window.getComputedStyle(target)
      const title = target.textContent?.trim() || 'Page'
      const overlay = document.createElement('div')
      const clone = document.createElement('span')

      overlay.className = 'position-transition'
      overlay.setAttribute('aria-hidden', 'true')

      clone.className = 'position-transition-title'
      clone.textContent = title
      Object.assign(clone.style, {
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        fontFamily: computed.fontFamily,
        fontSize: computed.fontSize,
        fontWeight: computed.fontWeight,
        lineHeight: computed.lineHeight,
        letterSpacing: '0px',
        color: computed.color,
      })

      overlay.appendChild(clone)
      document.body.appendChild(overlay)

      const originalOpacity = target.style.opacity
      target.style.opacity = '0'

      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      const startCenterX = rect.left + rect.width / 2
      const startCenterY = rect.top + rect.height / 2
      const deltaX = centerX - startCenterX
      const deltaY = centerY - startCenterY

      clone.style.transform = 'translate3d(0, 0, 0) scale(1) rotateY(0deg)'
      clone.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'

      overlay.animate([
        { opacity: 0, offset: 0 },
        { opacity: 1, offset: 0.05 },
        { opacity: 1, offset: 0.82 },
        { opacity: 0, offset: 1 },
      ], {
        duration: 1500,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      })

      const blurTargets = [document.querySelector('header'), document.querySelector('main'), document.querySelector('footer')]
        .filter((element): element is HTMLElement => element instanceof HTMLElement)

      const pressTimer = window.setTimeout(() => target.classList.remove('nav-link-pressed'), 120)
      const movementTimer = window.setTimeout(() => {
        clone.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 80px) scale(1.62) rotateY(0deg)`
      }, 120)
      const blurTimer = window.setTimeout(() => blurTargets.forEach((element) => element.classList.add('cinematic-blur-target')), 300)
      const flipTimer = window.setTimeout(() => {
        clone.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
        clone.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 180px) scale(1.62) rotateY(180deg) rotateX(3deg)`
      }, 650)

      let waitForDestination: number | undefined
      let returnStarted = false

      const routeTimer = window.setTimeout(() => {
        try {
          router.push(destination)
          waitForDestination = window.setInterval(() => {
            if (returnStarted) return
            if (window.location.pathname !== url.pathname) return

            const destinationHeading = document.querySelector('main h1')
            if (!(destinationHeading instanceof HTMLElement)) return

            const destinationRect = destinationHeading.getBoundingClientRect()
        const destinationCenterX = destinationRect.left + destinationRect.width / 2
        const destinationCenterY = destinationRect.top + destinationRect.height / 2
        const currentCenterX = window.innerWidth / 2
        const currentCenterY = window.innerHeight / 2
        const returnX = destinationCenterX - currentCenterX
        const returnY = destinationCenterY - currentCenterY

        returnStarted = true
        window.clearInterval(waitForDestination)

        clone.style.transition = 'transform 430ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease'
        clone.style.transform = `translate3d(${returnX}px, ${returnY}px, 40px) scale(1.12) rotateY(360deg) rotateX(0deg)`
        window.setTimeout(() => {
          clone.style.transform = `translate3d(${returnX}px, ${returnY}px, 0) scale(0.82) rotateY(360deg)`
          clone.style.opacity = '0'
        }, 260)

            blurTargets.forEach((element) => element.classList.remove('cinematic-blur-target'))
          }, 40)
        } catch {
          target.style.opacity = originalOpacity
          blurTargets.forEach((element) => element.classList.remove('cinematic-blur-target'))
          overlay.remove()
          activeRef.current = false
        }
      }, 1050)

      const finishTimer = window.setTimeout(() => {
        target.style.opacity = originalOpacity
        target.classList.remove('nav-link-pressed')
        blurTargets.forEach((element) => element.classList.remove('cinematic-blur-target'))
        if (waitForDestination !== undefined) window.clearInterval(waitForDestination)
        overlay.remove()
        activeRef.current = false
        document.querySelector('main')?.classList.remove('page-out')
      }, 1500)

      timersRef.current = [pressTimer, movementTimer, blurTimer, flipTimer, routeTimer, finishTimer]
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [router])

  return <>{children}</>
}
