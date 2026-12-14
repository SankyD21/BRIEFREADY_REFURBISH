# BriefReady

BriefReady is a Next.js app that analyses a client's project request and classifies requirements as **confirmed**, **unclear**, or **missing** (decisions the request never settles).

## Key Features

- **AI Analysis & Impact Ranking**: Sends client requests to the Groq API (`openai/gpt-oss-20b` via the `openai` package) and validates responses with Zod (`lib/analysis-schema.ts`). Missing decisions include `impact` scores (`cost`, `scope`, `time` from 1–5) and are ranked on the server before being returned.
- **Verification Engine v2 (`lib/verify.ts`)**:
  - **Tolerant quote matching & positions**: Verifies that every confirmed/unclear quote exists in the original request—tolerating case differences, curly vs straight quotes, extra whitespace/line breaks, punctuation differences, and `...` skipped-word gaps—and records exact `start`/`end` character offsets.
  - **Support check**: For each confirmed item, runs a follow-up check against the Groq model to verify that the quote actually supports the claimed requirement. Unsupported quotes are downgraded to `unclear` and flagged; failed checks are marked `"support not checked"`.
- **Live Verification Demo (`/verify-demo`)**: Sends sample claims (valid, fabricated, and mismatched) through `/api/verify-demo` using the real verification engine and highlights matched character positions.
- **Measured Accuracy Results (`/results`)**: Displays expected-vs-actual results from `data/accuracy-results.json` (or `"Not run yet"` if the accuracy suite hasn't been executed).

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Create `.env.local` in the project root and add your Groq API key:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```
   `GROQ_API_KEY` is required for `/api/analyze`, the support check, and the accuracy test script.
3. Run the development server:
   ```bash
   pnpm dev
   ```

## Running the Accuracy Test Suite

With `GROQ_API_KEY` set in `.env.local`, run:

```bash
pnpm test:accuracy
```

This sends all 15 test cases in `data/accuracy-tests.json` through the real analysis, verification, and support-check pipeline, writes `data/accuracy-results.json` (archiving previous runs to `data/accuracy-results-v1.json`, etc.), and updates `/results`.

## AI Tools Used in Development

Antigravity was used during development.
