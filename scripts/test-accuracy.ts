import fs from "node:fs";
import path from "node:path";
import OpenAI from "openai";
import { SYSTEM_PROMPT } from "@/lib/analysis-prompt";
import {
  analyzeWithRetry,
  GROQ_MAX_TOKENS,
  GROQ_MODEL,
  GROQ_REASONING_EFFORT,
} from "@/lib/analyze-core";
import { rankDecisions } from "@/lib/analysis";
import { verifyEvidence, verifySupport } from "@/lib/verify";

type ExpectedItem = {
  topic: string;
  keywords: string[];
  status: "confirmed" | "unclear" | "missing";
};

type TestCase = {
  id: string;
  message: string;
  expected: ExpectedItem[];
};

function loadEnvFiles() {
  for (const fileName of [".env.local", ".env"]) {
    const envPath = path.join(process.cwd(), fileName);
    if (!fs.existsSync(envPath)) continue;
    const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithRateLimitRetry<T>(fn: () => Promise<T>): Promise<T> {
  const delays = [2000, 4000, 8000];
  for (let retry = 0; retry <= delays.length; retry++) {
    try {
      return await fn();
    } catch (err) {
      const is429 = err instanceof OpenAI.APIError && err.status === 429;
      if (!is429 || retry === delays.length) {
        throw err;
      }
      const waitMs = delays[retry];
      console.warn(`Rate limited (429). Waiting ${waitMs}ms before retry ${retry + 1}/${delays.length}...`);
      await sleep(waitMs);
    }
  }
  throw new Error("Unreachable");
}

async function runPipeline(client: OpenAI, message: string) {
  const parsed = await analyzeWithRetry(async () => {
    const res = await runWithRateLimitRetry(() =>
      client.chat.completions.create({
        model: GROQ_MODEL,
        temperature: 0,
        max_tokens: GROQ_MAX_TOKENS,
        reasoning_effort: GROQ_REASONING_EFFORT,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Client request:\n"""\n${message}\n"""` },
        ],
      })
    );
    return {
      raw: res.choices[0]?.message?.content ?? "",
      finishReason: res.choices[0]?.finish_reason,
    };
  });
  const verified = verifyEvidence(message, parsed);
  const supported = await verifySupport(verified, client);
  return {
    ...supported,
    missingDecisions: rankDecisions(supported.missingDecisions),
  };
}

function matchesTopic(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw.toLowerCase()));
}

async function main() {
  loadEnvFiles();
  if (!process.env.GROQ_API_KEY) {
    console.error("Error: GROQ_API_KEY is not set in .env.local or .env. Exiting without running.");
    process.exit(1);
  }

  const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
  });

  const dataDir = path.join(process.cwd(), "data");
  const testsPath = path.join(dataDir, "accuracy-tests.json");
  const resultsPath = path.join(dataDir, "accuracy-results.json");

  if (fs.existsSync(resultsPath)) {
    let version = 1;
    while (fs.existsSync(path.join(dataDir, `accuracy-results-v${version}.json`))) {
      version++;
    }
    fs.renameSync(
      resultsPath,
      path.join(dataDir, `accuracy-results-v${version}.json`)
    );
  }

  const allTests = JSON.parse(fs.readFileSync(testsPath, "utf8")) as TestCase[];
  const filterId = process.argv[2]?.trim().toUpperCase();
  const tests = filterId
    ? allTests.filter((t) => t.id.toUpperCase() === filterId)
    : allTests;

  if (filterId && tests.length === 0) {
    console.error(`Error: Test case "${filterId}" not found in data/accuracy-tests.json.`);
    process.exit(1);
  }

  const caseResults = [];
  let totalExpected = 0;
  let totalMatched = 0;
  let apiFailures = 0;

  for (let i = 0; i < tests.length; i++) {
    const tc = tests[i];
    console.log(`[${i + 1}/${tests.length}] Running ${tc.id}...`);
    try {
      const actual = await runPipeline(client, tc.message);
      const actualItems = [
        ...actual.requirements.map((r) => ({
          id: r.id,
          label: `${r.category}: ${r.text}`,
          status: r.status,
        })),
        ...actual.missingDecisions.map((d) => ({
          id: d.id,
          label: `${d.decision}: ${d.question}`,
          status: "missing" as const,
        })),
      ];

      const usedActualIds = new Set<string>();
      const itemComparisons = tc.expected.map((exp) => {
        const match = actualItems.find(
          (a) => a.status === exp.status && matchesTopic(a.label, exp.keywords)
        );
        if (match) usedActualIds.add(match.id);
        return {
          topic: exp.topic,
          expectedStatus: exp.status,
          actualStatus: match ? match.status : null,
          actualLabel: match ? match.label : null,
          matched: Boolean(match),
        };
      });

      const extraItems = actualItems.filter((a) => !usedActualIds.has(a.id));
      const matchedCount = itemComparisons.filter((c) => c.matched).length;
      const accuracy = tc.expected.length
        ? Math.round((matchedCount / tc.expected.length) * 100)
        : 100;

      totalExpected += tc.expected.length;
      totalMatched += matchedCount;

      caseResults.push({
        id: tc.id,
        message: tc.message,
        error: null,
        matchedCount,
        expectedCount: tc.expected.length,
        accuracy,
        items: itemComparisons,
        extraItems,
      });
    } catch (err) {
      apiFailures++;
      totalExpected += tc.expected.length;
      caseResults.push({
        id: tc.id,
        message: tc.message,
        error: err instanceof Error ? err.message : "Pipeline failed",
        matchedCount: 0,
        expectedCount: tc.expected.length,
        accuracy: 0,
        items: tc.expected.map((exp) => ({
          topic: exp.topic,
          expectedStatus: exp.status,
          actualStatus: null,
          actualLabel: null,
          matched: false,
        })),
        extraItems: [],
      });
    }

    if (i < tests.length - 1) {
      await sleep(1500);
    }
  }

  const overallAccuracy = totalExpected
    ? Math.round((totalMatched / totalExpected) * 100)
    : 0;

  const output = {
    runDate: new Date().toISOString(),
    overallAccuracy,
    totalMatched,
    totalExpected,
    cases: caseResults,
  };

  fs.writeFileSync(resultsPath, JSON.stringify(output, null, 2));
  const totalMismatched = totalExpected - totalMatched;
  console.log("\n--- Accuracy Summary ---");
  console.log(`Tests run: ${tests.length}`);
  console.log(`Tests failed (API errors): ${apiFailures}`);
  console.log(`Items matched: ${totalMatched}`);
  console.log(`Items mismatched: ${totalMismatched}`);
  console.log(`Overall accuracy: ${overallAccuracy}% (${totalMatched}/${totalExpected})`);
  console.log("Saved to data/accuracy-results.json.");
}

main();
