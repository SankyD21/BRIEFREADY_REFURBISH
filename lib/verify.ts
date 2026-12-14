import OpenAI from "openai";
import type { AnalysisResult } from "./analysis-schema";

export type QuotePosition = {
  start: number;
  end: number;
};

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tokenizeSegment(segment: string): string[] {
  return segment.match(/[\p{L}\p{N}]+/gu) ?? [];
}

/**
 * Find the exact start and end character offsets of `quote` in `request`,
 * tolerating case, curly vs straight quotes, whitespace/newlines, surrounding
 * or inner punctuation, and `...` / `…` skipped-word gaps.
 */
export function findQuotePosition(
  request: string,
  quote: string
): QuotePosition | null {
  const segments = quote
    .split(/(?:\.\.\.|…)+/)
    .map((s) => tokenizeSegment(s))
    .filter((tokens) => tokens.length > 0);

  if (segments.length === 0) return null;

  const sep = "[^\\p{L}\\p{N}]+";
  const segmentPatterns = segments.map((tokens) =>
    tokens.map(escapeRegExp).join(sep)
  );
  const pattern = segmentPatterns.join("[\\s\\S]*?");
  const regex = new RegExp(pattern, "iu");
  const match = regex.exec(request);

  if (!match) return null;

  return {
    start: match.index,
    end: match.index + match[0].length,
  };
}

export function verifyEvidence(
  request: string,
  result: AnalysisResult
): AnalysisResult {
  const requirements = result.requirements.map((req) => {
    // Missing items have no quote, so there is nothing to check.
    if (req.status === "missing") return req;

    const position = req.quote ? findQuotePosition(request, req.quote) : null;

    if (position) {
      return {
        ...req,
        position,
      };
    }

    // Quote not found: downgrade and flag.
    return {
      ...req,
      status: "unclear" as const,
      quote: null,
      position: null,
      flagged: true,
      reason: "Quote not found in original request",
    };
  });

  return { ...result, requirements };
}

function getGroqClient(): OpenAI {
  return new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
  });
}

function parseSupportReply(raw: string): { supported: boolean; reason: string } {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("No JSON in support check reply");
  }
  const parsed = JSON.parse(raw.slice(start, end + 1)) as {
    supported?: unknown;
    answer?: unknown;
    reason?: unknown;
  };
  let supported: boolean | null = null;
  if (typeof parsed.supported === "boolean") {
    supported = parsed.supported;
  } else if (typeof parsed.answer === "string") {
    const norm = parsed.answer.trim().toLowerCase();
    if (norm === "yes" || norm === "true") supported = true;
    if (norm === "no" || norm === "false") supported = false;
  }
  if (supported === null) {
    throw new Error("Invalid support check answer");
  }
  const reason =
    typeof parsed.reason === "string" && parsed.reason.trim()
      ? parsed.reason.trim()
      : "";
  return { supported, reason };
}

export async function verifySupport(
  result: AnalysisResult,
  client?: OpenAI
): Promise<AnalysisResult> {
  const groq = client ?? getGroqClient();

  const requirements = await Promise.all(
    result.requirements.map(async (req) => {
      if (req.status !== "confirmed" || req.flagged || !req.quote) {
        return req;
      }

      try {
        const res = await groq.chat.completions.create({
          model: "openai/gpt-oss-20b",
          temperature: 0,
          messages: [
            {
              role: "system",
              content:
                'You check whether a client quote actually supports a claimed requirement. Return ONLY valid JSON: {"answer":"yes"|"no","reason":"one short line"}.',
            },
            {
              role: "user",
              content: `Requirement: "${req.text}"\nQuote: "${req.quote}"\nDoes the quote support this requirement?`,
            },
          ],
        });

        const raw = res.choices[0]?.message?.content ?? "";
        const { supported } = parseSupportReply(raw);

        if (supported) {
          return {
            ...req,
            supportStatus: "supported" as const,
          };
        }

        return {
          ...req,
          status: "unclear" as const,
          flagged: true,
          supportStatus: "unsupported" as const,
          reason: "Quote does not support this requirement",
        };
      } catch {
        return {
          ...req,
          supportStatus: "support not checked" as const,
        };
      }
    })
  );

  return { ...result, requirements };
}
