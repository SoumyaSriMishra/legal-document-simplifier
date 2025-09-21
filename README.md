# Legal Document Simplifier

AI-powered legal analysis that transforms complex documents into clear, actionable insights. Built with Vite + React + Tailwind. Gemini 2.0 Flash is supported out of the box; Claude support is scaffolded.

## Features

- **Document ingestion**: PDF/DOCX/TXT up to 10MB.
- **Smart analysis** (Gemini):
  - Document overview (type, jurisdiction, pages/words)
  - Risk dashboard (overall, financial, legal, exit)
  - Detailed terms (5–8 items with plain-English, implications, warnings, recommendations)
  - Key terms (with amounts, importance, location)
  - Simplified clauses (3+ with original vs simplified)
  - Financial impact (upfront, ongoing, hidden) and **Deep Financials** (breakdown, operational monthly, revenue, cash flow, break-even, ratios)
  - Your rights & obligations
  - Red flags & deal breakers
  - Negotiation opportunities
  - Timeline & key dates
- **Refine** button: re-runs analysis with stronger prompts and fallback passes to fill missing sections.
- **Universal chat**: contextual, conversational answers grounded in your document & analysis (no robotic boilerplate). Larger context window and token limits.
- **Export**: one-click PDF that mirrors the interface, with multi-page pagination and page numbers.
- **Modern UI**: gradients, card layouts, skeleton loaders while analyzing.

## Quick Start

1. Copy `.env.example` to `.env` and fill values (or use localStorage in the app settings UI):
   - `VITE_APP_NAME="Legal Document Simplifier"`
   - `VITE_DEFAULT_AI_SERVICE=gemini`
   - `VITE_GEMINI_API_KEY=YOUR_KEY` (optional; can be set in app)
2. Install dependencies:
   - `npm install`
3. Run the dev server:
   - `npm run dev`
4. Open the app:
   - http://localhost:5173

## Using the App

- **Upload**: Drag & drop or choose a file (PDF/DOCX/TXT).
- **Analyze**: Click `Analyze`. Skeletons will show while the AI runs.
- **Refine**: If a section looks sparse, click `Refine` to run a second pass (fallback extractors are used for simplified clauses and detailed terms).
- **Chat**: Ask questions; the assistant will reference your document details (amounts, dates, clauses).
- **Export**: Use `Export Analysis → Download PDF Report` (left panel) to generate a multi-page PDF that mirrors the analysis (includes page numbers and currency symbols like ₹ for INR).

## Configuration

Environment variables (optional if you set keys in-app):
- `VITE_APP_NAME` – app title in header
- `VITE_DEFAULT_AI_SERVICE` – `gemini` or `claude`
- `VITE_GEMINI_API_KEY` – Gemini API key (or set in app)
- `VITE_MAX_FILE_SIZE` – bytes; default 10MB
- `VITE_SUPPORTED_FORMATS` – `.pdf,.txt,.docx`

## AI Services

- **Gemini** (`src/utils/aiService.js`):
  - `ANALYSIS_PROMPT` demands complete JSON; requires 5–8 `detailedTerms`, 3+ simplified clauses, populated rights/flags/negotiations/timeline, and deep financials.
  - Fallbacks:
    - `generateSimplifiedClauses(fullText)` if fewer than 3 clauses.
    - `generateDetailedTerms(fullText)` if fewer than 5 detailed terms.
  - Chat prompt injects full document excerpt and structured analysis (no slicing of arrays) with a higher token limit for longer, more specific answers.

## Export

- **PDF** (`src/utils/exportUtils.js`):
  - Multi-section report: Overview, Risk Dashboard, Detailed Terms, Key Terms, Simplified Clauses, Issues & Recommendations, Financial Impact, Deep Financials, Rights & Obligations, Red Flags, Negotiation Points, Timeline.
  - Auto pagination and **page numbers**.
  - Currency-aware (₹ for INR) using `analysisData.financialAmounts.currency`.

## Design

- Modern gradient header and premium card styling throughout.
- Skeleton loaders for Overview, Risk, and Financials while analyzing.
- Financial tables with zebra rows, compact heights, and total pills.

## Troubleshooting

- **No visible changes**: Restart dev server (`Ctrl+C` then `npm run dev`) and hard refresh (Ctrl+Shift+R).
- **Sections missing**: Check the browser console for `AI Analysis Result` and click `Refine` to run fallback extractors.
- **PDF incomplete**:
  - Ensure sections are populated in the UI first (PDF mirrors the analysis data).
  - Use `Refine` if arrays like `detailedTerms`, `redFlags`, `timeline` are sparse.
- **Chat too generic**: Confirm API key is set; ask targeted questions. The chat uses full analysis and larger context.

## Deploy

- **Netlify**: Build `npm run build`, Publish `dist/`.
- **Vercel**: Use the included config; add your env variables.

## Security

- API keys are stored client-side (localStorage, base64-obfuscated). Users can clear them in settings.
- Do not commit real API keys.

## License

MIT
