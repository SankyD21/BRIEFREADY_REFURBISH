import { AnalysisResultSchema, type AnalysisResult } from "@/lib/analysis-schema";

export const GROQ_MODEL = "openai/gpt-oss-20b";
export const GROQ_MAX_TOKENS = 8192;
export const GROQ_REASONING_EFFORT = "low" as const;

// Pull the JSON out of the AI's reply, even if it added ``` fences.
export function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON found");
  return JSON.parse(text.slice(start, end + 1));
}

export type ModelReply = {
  raw: string;
  finishReason?: string | null;
};

/**
 * Runs a model call and parses/validates the JSON result, retrying up to 2 extra
 * times (3 attempts total) when the reply has no JSON, bad JSON, or fails the schema.
 */
export async function analyzeWithRetry(
  callModel: (attempt: number) => Promise<ModelReply>,
  onRetry?: (attempt: number) => void
): Promise<AnalysisResult> {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const { raw, finishReason } = await callModel(attempt);
    try {
      return AnalysisResultSchema.parse(extractJson(raw));
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const tail = raw.slice(-200);
      console.error(
        `[analyze] Attempt ${attempt}/${maxAttempts} failed (finish_reason=${finishReason ?? "unknown"}): ${message} | tail=${JSON.stringify(tail)}`
      );
      if (attempt === maxAttempts) {
        throw err;
      }
      onRetry?.(attempt);
    }
  }
  throw new Error("Exhausted attempts");
}
