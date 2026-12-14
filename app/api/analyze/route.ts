import OpenAI from "openai";
import { SYSTEM_PROMPT } from "@/lib/analysis-prompt";
import {
  analyzeWithRetry,
  GROQ_MAX_TOKENS,
  GROQ_MODEL,
  GROQ_REASONING_EFFORT,
  type ModelReply,
} from "@/lib/analyze-core";
import { verifyEvidence, verifySupport } from "@/lib/verify";
import { rankDecisions } from "@/lib/analysis";

const MAX_CHARS = 5000;

function getClient() {
  return new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
  });
}

async function askModel(request: string): Promise<ModelReply> {
  const res = await getClient().chat.completions.create({
    model: GROQ_MODEL,
    temperature: 0,
    max_tokens: GROQ_MAX_TOKENS,
    reasoning_effort: GROQ_REASONING_EFFORT,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Client request:\n"""\n${request}\n"""` },
    ],
  });
  return {
    raw: res.choices[0]?.message?.content ?? "",
    finishReason: res.choices[0]?.finish_reason,
  };
}

async function* askModelStream(
  request: string
): AsyncGenerator<{ type: "first_chunk" } | { type: "delta"; content: string } | { type: "finish"; finishReason: string | null }> {
  const stream = await getClient().chat.completions.create({
    model: GROQ_MODEL,
    temperature: 0,
    max_tokens: GROQ_MAX_TOKENS,
    reasoning_effort: GROQ_REASONING_EFFORT,
    stream: true,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Client request:\n"""\n${request}\n"""` },
    ],
  });

  let receivedFirstChunk = false;
  let finishReason: string | null = null;
  for await (const chunk of stream) {
    if (chunk.choices[0]?.finish_reason) {
      finishReason = chunk.choices[0].finish_reason;
    }
    const content = chunk.choices[0]?.delta?.content;
    if (typeof content === "string" && content.length > 0) {
      if (!receivedFirstChunk) {
        receivedFirstChunk = true;
        yield { type: "first_chunk" };
      }
      yield { type: "delta", content };
    }
  }
  yield { type: "finish", finishReason };
}

export async function POST(req: Request) {
  // 1. Read and check the input.
  let request: string;
  try {
    const body = await req.json();
    request = typeof body.request === "string" ? body.request.trim() : "";
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (!request) {
    return Response.json({ error: "Request text is empty." }, { status: 400 });
  }
  if (request.length > MAX_CHARS) {
    return Response.json(
      { error: `Request is longer than ${MAX_CHARS} characters.` },
      { status: 400 }
    );
  }

  // 2. Ask the AI, and try once more if the answer is malformed.
  if (!process.env.GROQ_API_KEY) {
    return Response.json(
      { error: "Analysis is not configured: GROQ_API_KEY is missing from the server environment." },
      { status: 503 }
    );
  }

  const wantsProgress = req.headers.get("accept")?.includes("text/event-stream")

  if (wantsProgress) {
    const encoder = new TextEncoder()
    let requestClosed = false

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (event: Record<string, unknown>) => {
          if (requestClosed) return
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`))
        }

        send({ type: "progress", progress: 10, stage: "Brief received" })
        send({ type: "progress", progress: 20, stage: "AI analysis started" })

        try {
          const parsed = await analyzeWithRetry(
            async () => {
              let raw = ""
              let finishReason: string | null = null
              let firstChunkSeen = false

              for await (const piece of askModelStream(request)) {
                if (piece.type === "first_chunk") {
                  if (!firstChunkSeen) {
                    firstChunkSeen = true
                    send({ type: "progress", progress: 45, stage: "Requirements extracting" })
                  }
                } else if (piece.type === "delta") {
                  raw += piece.content
                } else if (piece.type === "finish") {
                  finishReason = piece.finishReason
                }
              }

              send({ type: "progress", progress: 65, stage: "Model response complete" })
              return { raw, finishReason }
            },
            () => {
              send({ type: "progress", progress: 55, stage: "Retrying analysis" })
            }
          )

          send({ type: "progress", progress: 80, stage: "Result parsed" })

          const verified = verifyEvidence(request, parsed)
          send({ type: "progress", progress: 88, stage: "Quotes verified" })

          const supported = await verifySupport(verified, getClient())
          send({ type: "progress", progress: 95, stage: "Support checked" })

          const ranked = {
            ...supported,
            missingDecisions: rankDecisions(supported.missingDecisions),
          }
          send({ type: "result", result: ranked, progress: 100 })
          controller.close()
        } catch (err) {
          const error = err instanceof OpenAI.APIError && err.status === 429
            ? "Rate limit reached. Please wait a moment and retry."
            : err instanceof OpenAI.APIError
              ? "The AI service is unavailable right now."
              : "The AI returned an unusable answer. Please try again."
          send({ type: "error", error })
          controller.close()
        } finally {
          requestClosed = true
        }
      },
      cancel() {
        requestClosed = true
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    })
  }

  try {
    const parsed = await analyzeWithRetry(() => askModel(request));
    // 3. Verify quotes against the original text, then check support.
    const verified = verifyEvidence(request, parsed);
    const supported = await verifySupport(verified, getClient());
    return Response.json({
      ...supported,
      missingDecisions: rankDecisions(supported.missingDecisions),
    });
  } catch (err) {
    if (err instanceof OpenAI.APIError && err.status === 429) {
      return Response.json(
        { error: "Rate limit reached. Please wait a moment and retry." },
        { status: 429 }
      );
    }
    if (err instanceof OpenAI.APIError) {
      return Response.json(
        { error: "The AI service is unavailable right now." },
        { status: 503 }
      );
    }
    return Response.json(
      { error: "The AI returned an unusable answer. Please try again." },
      { status: 502 }
    );
  }
}