# BriefReady

**Turn complex project requests into clear, structured, actionable briefs.**

BriefReady is an AI-powered brief analysis platform that helps freelancers and small web teams understand a client's request before development begins. It analyses a pasted request, identifies confirmed and unclear requirements, highlights missing decisions, verifies every quote against the original text, and generates an editable draft brief.

The goal is simple: **less confusion, better planning, and more clarity before execution.**

**Live demo:** https://brief-ready-squareroot.vercel.app
**Team:** Square Root, Pimpri Chinchwad College of Engineering

---

## Overview

Client requests often arrive as short, vague messages ("Build a modern website, make it user-friendly, ASAP"). Misreading them leads to scope changes, delays, extra cost, and unhappy clients.

BriefReady turns raw requests into structured briefs without silently turning assumptions into facts. AI results are drafts for human review. The tool supports the conversation with the client and does not replace it.

## Key Features

- **AI-Powered Analysis:** Requirements are extracted from the pasted request using an LLM (Groq, `openai/gpt-oss-20b`).
- **Three-Level Classification:**
  - **Confirmed:** explicitly stated, with a quoted phrase.
  - **Unclear:** mentioned but vague, so it needs clarification.
  - **Missing:** an important decision the request never settles.
- **Evidence Verification:** Every Confirmed or Unclear item must have a supporting quote. Code checks that the quote exists in the original request, using tolerant matching (case, punctuation, whitespace, curly quotes, `...` gaps) and exact character positions. Unmatched quotes are downgraded and flagged.
- **Support Check:** A second model call checks that each Confirmed item's quote actually supports the claimed requirement. Unsupported items are downgraded to Unclear.
- **Impact-Ranked Questions:** Each missing decision is scored 1–5 on cost, scope, and time, with a reason, and questions are ranked by total score (out of 15).
- **Editable Outputs:** An editable brief (confirmed details only, unresolved fields marked "To be confirmed"), a deliverables checklist, and one-click copy.
- **Live Verification Demo:** `/verify-demo` runs valid, fabricated, and mismatched claims through the real verification engine.
- **Measured Accuracy:** `/results` shows expected vs actual classifications from real test runs.
- **Reliability:** Schema validation, automatic retry on malformed AI output, loading and progress states, and clear error messages.
- **Accessible, Responsive UI:** Light/dark theme, skip link, ARIA labels, and a responsive layout.

## How It Works

| Step | Process | Description |
|---|---|---|
| 01 | Paste Request | Submit the client's message (20–5,000 characters). |
| 02 | AI Analysis | The LLM extracts requirements and missing decisions as structured JSON. |
| 03 | Classify Requirements | Items are labelled Confirmed, Unclear, or Missing. |
| 04 | Verify Quotes | Quotes are checked against the original text, then support-checked. |
| 05 | Generate Brief | An editable brief, checklist, and ranked questions are produced. |

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (React 19) | Application framework, UI, and API routes |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Zod | Schema validation of AI output |
| Groq API (`openai/gpt-oss-20b`) | AI analysis and support check |
| Vercel | Deployment |

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Create `.env.local` in the project root:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```
3. Run the development server:
   ```bash
   pnpm dev
   ```
4. Open http://localhost:3000.

The API key stays server-side and is never exposed to the browser.

## Accuracy Testing

15 test messages with 105 expected items are in `data/accuracy-tests.json`. Run them with:

```bash
pnpm test:accuracy
```

The script sends every message through the real pipeline, compares actual against expected classifications, saves the results to `data/accuracy-results.json` (archiving earlier runs as `accuracy-results-vN.json`), and updates the `/results` page.

**Latest run:** 72% (76 of 105 expected items matched), with all 15 cases completing.
[Add one line on what you changed in the prompt or settings between runs, and the before/after numbers.]

## Known Limitations

- The quote check proves a phrase exists, not that the classification is correct. The support check reduces this but is itself an LLM judgment.
- The accuracy scorer matches on keywords and status. It measures how many expected items were found and does not penalise extra items.
- The test messages were written by the team.
- The live service depends on Groq's rate limits. If the limit is reached, the app shows a clear message and asks you to retry.
- Impact scores come from the model and are not independently validated.
- No user accounts, storage, or integrations in this version. Client text is not stored.

## Project Structure

```text
BriefReady/
├── app/
│   ├── api/
│   │   ├── analyze/          # AI analysis endpoint
│   │   └── verify-demo/      # Verification demo endpoint
│   ├── about/
│   ├── analyze/
│   ├── how-it-works/
│   ├── results/              # Accuracy test results
│   ├── verify-demo/
│   ├── page.tsx
│   └── globals.css
├── components/               # UI components
├── data/                     # Accuracy tests and results
├── lib/
│   ├── analysis-prompt.ts    # System prompt
│   ├── analysis-schema.ts    # Zod schemas
│   ├── analyze-core.ts       # Model call, parsing, retry
│   ├── analysis.ts           # Ranking, brief, checklist
│   └── verify.ts             # Evidence and support verification
├── scripts/
│   └── test-accuracy.ts
├── public/
└── package.json
```

*The structure highlights the main files; the repository contains additional files and folders.*

## Roadmap

1. Stability: higher API limits, fewer model calls per analysis, automatic retry on rate limits.
2. PDF and DOCX export.
3. Customisable checklists and reusable templates.
4. Client review and approval.
5. Scope-change detection and risk analysis.
6. Multilingual requests.
7. WhatsApp and email integration.

## Team

**Square Root**, Pimpri Chinchwad College of Engineering

- Atharva Deshpande: AI / LLM development
- Ahmad Sarve: backend, verification, and testing
- Sanskar Dhobe: frontend and UI/UX

## AI Disclosure

AI tools were used to help draft the proposal and during development (Antigravity). [Add any other tools you used, such as v0.] The team reviewed and edited all content and takes responsibility for it.

## Vision

BriefReady aims to make the first stage of any project more organised and reliable. Instead of jumping straight into development, users can first understand what is required, what is uncertain, and what is missing.

**Because a well-understood brief is the first step towards a well-executed project.**
