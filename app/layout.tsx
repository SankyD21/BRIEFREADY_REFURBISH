import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Caveat, DM_Sans, DM_Serif_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteNav } from '@/components/site/site-nav'
import { SiteFooter } from '@/components/site/site-footer'
import { WhiteboardIntro } from '@/components/whiteboard-intro'
import { ScrollReveal } from '@/components/scroll-reveal'
import { CinematicPageTransition } from '@/components/cinematic-page-transition'
import { CustomCursor } from '@/components/custom-cursor'
import { SiteMotion } from '@/components/site-motion'
import { ThemeProvider } from '@/components/theme-provider'
import { InteractiveLamp } from '@/components/interactive-lamp'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-dm-serif',
})

export const metadata: Metadata = {
  title: {
    default: 'BriefReady — AI-Powered Project Brief Analysis and Clarification',
    template: '%s · BriefReady',
  },
  description:
    'BriefReady sorts client project requests into confirmed, unclear, and missing requirements, verifies every quote, and drafts a brief. Clarity before development.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#080D18' },
  ],
}

const THEME_INIT_SCRIPT = `(function(){try{var k='briefready-theme';var s=localStorage.getItem(k);var d=s==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';document.documentElement.dataset.theme=d?'dark':'light';}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${dmSans.variable} ${caveat.variable} ${dmSerif.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-on-background antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50"
          >
            Skip to content
          </a>
          <WhiteboardIntro />
          <ScrollReveal />
          <CustomCursor />
          <SiteMotion />
          <InteractiveLamp />
          <SiteNav />
          <CinematicPageTransition>{children}</CinematicPageTransition>
          <SiteFooter />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
