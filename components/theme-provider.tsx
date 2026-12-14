'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  mounted: boolean
  setTheme: (next: Theme) => void
  toggleTheme: (origin?: { x: number; y: number }) => void
}

const STORAGE_KEY = 'briefready-theme'

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  mounted: false,
  setTheme: () => {},
  toggleTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

function applyThemeToDocument(next: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', next === 'dark')
  root.style.colorScheme = next
  root.dataset.theme = next
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)
  const [lightWave, setLightWave] = useState<{
    id: number
    x: number
    y: number
    to: Theme
  } | null>(null)
  const transitionTimerRef = useRef<number | null>(null)
  const waveTimerRef = useRef<number | null>(null)

  useEffect(() => {
    let initial: Theme = 'light'
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'dark' || saved === 'light') {
        initial = saved
      }
    } catch {
      // Ignore storage access errors
    }
    setThemeState(initial)
    applyThemeToDocument(initial)
    setMounted(true)

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onMediaChange = (event: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === 'dark' || saved === 'light') return
      } catch {
        // Ignore
      }
      const next: Theme = event.matches ? 'dark' : 'light'
      setThemeState(next)
      applyThemeToDocument(next)
    }
    media.addEventListener('change', onMediaChange)
    return () => {
      media.removeEventListener('change', onMediaChange)
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current)
      if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current)
    }
  }, [])

  const commitTheme = useCallback((next: Theme, origin?: { x: number; y: number }) => {
    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!reducedMotion) {
      root.classList.add('theme-transitioning')
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = window.setTimeout(() => {
        root.classList.remove('theme-transitioning')
      }, 680)

      const x = origin?.x ?? window.innerWidth - 48
      const y = origin?.y ?? 72
      setLightWave({ id: Date.now(), x, y, to: next })
      if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current)
      waveTimerRef.current = window.setTimeout(() => {
        setLightWave(null)
      }, 720)
    }

    setThemeState(next)
    applyThemeToDocument(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const setTheme = useCallback(
    (next: Theme) => {
      commitTheme(next)
    },
    [commitTheme],
  )

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      commitTheme(theme === 'dark' ? 'light' : 'dark', origin)
    },
    [commitTheme, theme],
  )

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
      {lightWave && (
        <div
          key={lightWave.id}
          aria-hidden="true"
          className={`theme-light-wave ${lightWave.to === 'light' ? 'is-lights-on' : 'is-lights-off'}`}
          style={{
            ['--lamp-x' as string]: `${lightWave.x}px`,
            ['--lamp-y' as string]: `${lightWave.y}px`,
          }}
        />
      )}
    </ThemeContext.Provider>
  )
}
