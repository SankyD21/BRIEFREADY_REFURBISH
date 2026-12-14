'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      document
        .querySelectorAll<HTMLElement>('[data-reveal], [data-text-reveal]')
        .forEach((element) => element.classList.add('is-visible'))
      document
        .querySelectorAll<SVGElement>('[data-marker-draw]')
        .forEach((element) => element.classList.add('is-drawn'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const target = entry.target
          if (target.hasAttribute('data-marker-draw')) {
            target.classList.add('is-drawn')
          } else {
            target.classList.add('is-visible')
          }
          observer.unobserve(target)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )

    const prepareTextReveal = () => {
      document
        .querySelectorAll<HTMLElement>('[data-text-reveal]:not([data-text-ready])')
        .forEach((element) => {
          // Only tokenize pure-text elements so nested SVG markers are never stripped
          if (element.children.length > 0) return
          const text = element.textContent?.trim()
          if (!text) return
          const words = text.split(/\s+/)
          element.setAttribute('data-text-ready', 'true')
          element.setAttribute('aria-label', text)
          const frag = document.createDocumentFragment()
          words.forEach((word, index) => {
            const span = document.createElement('span')
            span.className = 'text-reveal-word'
            span.style.setProperty('--word-index', String(index))
            span.textContent = word
            frag.appendChild(span)
            if (index < words.length - 1) {
              frag.appendChild(document.createTextNode(' '))
            }
          })
          element.replaceChildren(frag)
        })
    }

    const observeElements = () => {
      prepareTextReveal()
      document
        .querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible), [data-text-reveal]:not(.is-visible)')
        .forEach((element, index) => {
          if (!element.style.getPropertyValue('--reveal-delay')) {
            element.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 65}ms`)
          }
          observer.observe(element)
        })
      document
        .querySelectorAll<SVGElement>('[data-marker-draw]:not(.is-drawn)')
        .forEach((element) => {
          observer.observe(element)
        })
    }

    observeElements()
    const mutationObserver = new MutationObserver(observeElements)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [pathname])

  return null
}
