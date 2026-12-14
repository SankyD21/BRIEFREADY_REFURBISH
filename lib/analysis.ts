import type { AnalysisResult, MissingDecision, Requirement } from './schema'
import { findQuotePosition } from './verify'

export const MAX_REQUEST_LENGTH = 5000
const MIN_REQUEST_LENGTH = 20
const TBC = 'To be confirmed'

export type AnalysisProgress = {
  progress: number
  stage: string
}

export async function analyseRequest(
  text: string,
  onProgress?: (update: AnalysisProgress) => void,
): Promise<AnalysisResult> {
  if (text.trim().length < MIN_REQUEST_LENGTH) {
    throw new Error(
      `The request is too short to analyse. Paste at least ${MIN_REQUEST_LENGTH} characters of the client's message.`,
    )
  }

  let res: Response
  try {
    res = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream, application/json',
      },
      body: JSON.stringify({ request: text }),
    })
  } catch {
    throw new Error('Could not reach the server. Check your connection and retry.')
  }

  const contentType = res.headers.get('content-type') ?? ''

  if (contentType.includes('text/event-stream') && res.body) {
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { value, done } = await reader.read()
      buffer += decoder.decode(value, { stream: !done })

      const messages = buffer.split('\n\n')
      buffer = messages.pop() ?? ''

      for (const message of messages) {
        const line = message.split('\n').find((item) => item.startsWith('data: '))
        if (!line) continue

        const event = JSON.parse(line.slice(6)) as {
          type: 'progress' | 'result' | 'error'
          progress?: number
          stage?: string
          result?: AnalysisResult
          error?: string
        }

        if (event.type === 'progress') {
          onProgress?.({ progress: event.progress ?? 0, stage: event.stage ?? 'Processing' })
        } else if (event.type === 'result') {
          onProgress?.({ progress: 100, stage: 'Analysis complete' })
          return event.result as AnalysisResult
        } else if (event.type === 'error') {
          throw new Error(event.error ?? 'Something went wrong while analysing the request.')
        }
      }

      if (done) break
    }

    throw new Error('The analysis connection ended before a result was returned.')
  }

  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(data?.error ?? 'Something went wrong. Please try again.')
  }
  return data as AnalysisResult
}

export function isQuoteVerified(requirement: Requirement, requestText: string) {
  if (requirement.flagged || !requirement.quote) return false
  if (requirement.position) return true
  return findQuotePosition(requestText, requirement.quote) !== null
}

export function impactScore(decision: MissingDecision) {
  const impact = decision.impact as MissingDecision['impact'] | undefined
  if (!impact) return 0
  return impact.cost + impact.scope + impact.time
}

export function rankDecisions(decisions: MissingDecision[]) {
  return [...decisions].sort((a, b) => impactScore(b) - impactScore(a))
}

export function decisionToRequirement(decision: MissingDecision): Requirement {
  return {
    id: decision.id,
    text: decision.decision,
    category: 'Missing decision',
    status: 'missing',
    quote: null,
    reason: decision.reason,
    clarification: decision.question,
  }
}

export function buildDraftBrief(result: AnalysisResult) {
  const confirmed = result.requirements.filter((r) => r.status === 'confirmed' && !r.flagged)
  const unresolvedFields = Array.from(
    new Set([
      ...result.requirements
        .filter((r) => r.status !== 'confirmed' || r.flagged)
        .map((r) => r.category),
      ...result.missingDecisions.map((d) => d.decision),
    ]),
  ).filter((field) => !confirmed.some((r) => r.category === field))

  return [
    'PROJECT BRIEF — DRAFT',
    'Built from confirmed details only. Review before sending to the client.',
    '',
    'CONFIRMED',
    ...(confirmed.length
      ? confirmed.map((r) => `- ${r.category}: ${r.text}`)
      : ['- Nothing confirmed yet']),
    '',
    'OPEN FIELDS',
    ...unresolvedFields.map((field) => `- ${field}: ${TBC}`),
  ].join('\n')
}

export type ChecklistItem = { id: string; label: string; done: boolean }

export function buildChecklist(result: AnalysisResult): ChecklistItem[] {
  const fromRequirements = result.requirements.map((r) => ({
    id: r.id,
    label:
      r.status === 'confirmed' && !r.flagged
        ? r.text
        : `${r.text} — ${r.flagged ? 'unverified' : TBC.toLowerCase()}`,
    done: false,
  }))
  const fromDecisions = result.missingDecisions.map((d) => ({
    id: d.id,
    label: `${d.decision} — ${TBC.toLowerCase()}`,
    done: false,
  }))
  return [...fromRequirements, ...fromDecisions]
}