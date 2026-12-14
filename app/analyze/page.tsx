import type { Metadata } from 'next'
import { BriefReadyApp } from '@/components/briefready-app'

export const metadata: Metadata = {
  title: 'Analyse a request',
  description: 'Paste a client project request and see what is confirmed, unclear, or missing.',
}

export default function AnalyzePage() {
  return <BriefReadyApp />
}
