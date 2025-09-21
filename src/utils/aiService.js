// utils/aiService.js

//
// PROMPTS
//
const ANALYSIS_PROMPT = (docText) => ({
    contents: [
      {
        parts: [
          {
            text: (() => {
              const approxPages = Math.ceil((docText || '').length / 3000)
              const wordCount = (docText || '').trim() ? (docText.trim().split(/\s+/).length) : 0
              return `You are a legal document analyst. Analyze this document and provide a complete JSON response with NO missing fields. Extract amounts in the original currency used by the document (e.g., INR ₹) and include a currency code field.

Document Text: "${docText}"

CRITICAL: You must fill ALL fields with actual data, never use placeholders like "—" or empty strings.

Return this EXACT JSON structure with real values:

{
  "documentType": "Specific document type based on content",
  "jurisdiction": "Extract governing law from document or write 'Not specified'",
  "pageCount": ${approxPages},
  "wordCount": ${wordCount},
  "executiveSummary": "2-3 sentences explaining the document's main purpose",
  
  "overallRisk": {
    "score": 7,
    "level": "Medium",
    "reasoning": "Specific reason for this risk level"
  },
  
  "financialRisk": {
    "score": 6,
    "description": "Actual financial risk assessment"
  },
  
  "legalRisk": {
    "score": 5,
    "description": "Actual legal risk assessment"  
  },
  
  "termination": {
    "score": 4,
    "description": "Actual exit difficulty assessment"
  },
  
  "financialImpact": {
    "upfrontCosts": [
      {"item": "Security Deposit", "amount": 2500},
      {"item": "Application Fee", "amount": 150}
    ],
    "ongoingCosts": [
      {"item": "Monthly Rent", "amount": 1200},
      {"item": "Utilities", "amount": 200}
    ],
    "totalUpfront": 2650,
    "totalMonthly": 1400,
    "hiddenCosts": [
      "Late payment penalties",
      "Property damage charges",
      "Early termination fees"
    ]
  },
  
  "simplifiedClauses": [
    {
      "original": "Exact legal text from document",
      "simplified": "Plain English version of the same text",
      "section": "Section where this appears"
    }
  ],
  
  "detailedTerms": [
    {
      "title": "Security Deposit",
      "section": "Section 4",
      "risk": "medium",
      "originalText": "Upon execution hereof, Tenant shall deposit...",
      "plainEnglish": "You must pay money upfront that the landlord keeps as security",
      "implications": "This money is at risk if you damage the property",
      "warnings": "Make sure to document property condition at move-in",
      "recommendations": "Take photos of existing damage before signing"
    }
  ]
  ,
  "keyTerms": [
    { "term": "Project Cost", "definition": "Total investment needed", "amount": "₹36,00,000", "importance": "high" },
    { "term": "PMEGP Subsidy", "definition": "Government financial assistance", "amount": "₹12,60,000", "importance": "high" },
    { "term": "Bank Finance", "definition": "Loan amount from bank", "amount": "₹28,80,000", "importance": "high" },
    { "term": "Promoter's Contribution", "definition": "Owner's investment", "amount": "₹7,20,000", "importance": "medium" },
    { "term": "Rate of Interest", "definition": "Cost of borrowing per year", "amount": "12%", "importance": "medium" }
  ],
  "potentialIssues": [
    "Market competition from established brands",
    "Raw material price fluctuations affecting profitability",
    "Dependency on single product line",
    "High debt-to-equity ratio increasing financial risk"
  ],
  "recommendations": [
    "Diversify product portfolio to reduce dependency risk",
    "Establish fixed-price contracts with raw material suppliers",
    "Develop strong marketing strategy to compete with established brands",
    "Monitor cash flow closely during initial operations"
  ],
  "financialAmounts": {
    "currency": "INR"
  },
  "rightsObligations": {
    "yourRights": [
      { "title": "Right to Receive Subsidy", "description": "Entitled to PMEGP subsidy upon project completion", "legalBasis": "PMEGP guidelines" }
    ],
    "yourObligations": [
      { "title": "Loan Repayment", "description": "Must repay loan as per schedule", "consequences": "Default may result in asset seizure" }
    ]
  },
  "redFlags": [
    { "title": "High Debt-to-Equity Ratio", "description": "90% debt financing increases vulnerability", "severity": "major", "location": "Financing Section", "actionRequired": "Increase promoter contribution" }
  ],
  "negotiationPoints": [
    { "title": "Interest Rate Reduction", "priority": "high", "rationale": "12% above market", "suggestedLanguage": "Request 10% or lower", "fallbackOptions": ["Rate review after 2 years", "Processing fee waiver"] }
  ],
  "timeline": [
    { "when": "Month 1", "date": "October 2025", "title": "Loan Sanction Expected", "description": "Bank loan approval and documentation", "action": "Submit required documents", "critical": true }
  ]
  ,
  "financialDeepDive": {
    "costBreakdown": [
      { "item": "Equipment", "amount": 0 },
      { "item": "Licenses & Permits", "amount": 0 }
    ],
    "operationalCosts": {
      "salaries": [ { "role": "Operator", "monthly": 0 } ],
      "utilities": [ { "type": "Electricity", "monthly": 0 } ],
      "rawMaterials": [ { "name": "Flour", "monthly": 0 } ],
      "logistics": [ { "name": "Transport", "monthly": 0 } ],
      "insurance": [ { "name": "General Liability", "monthly": 0 } ]
    },
    "revenueProjections": [
      { "period": "Month 1", "revenue": 0, "notes": "" }
    ],
    "cashFlow": {
      "monthlyInflows": [ { "month": "Jan", "amount": 0 } ],
      "monthlyOutflows": [ { "month": "Jan", "amount": 0 } ],
      "peakFundingRequirement": 0,
      "dscr": 0
    },
    "breakEven": { "unitsPerMonth": 0, "monthsToBreakEven": 0 },
    "financialRatios": { "roi": 0, "irr": 0, "npv": 0 }
  }
}

IMPORTANT:
- Extract actual numbers from the document for financial amounts
- Use real risk scores (1-10 numbers)
- Include at least 3 simplified clauses
- Fill every field with meaningful content
- Never use placeholders or dashes
- Populate keyTerms with at least 3 items
- Populate potentialIssues with at least 2 items
- Populate recommendations with at least 2 items
- Populate financialAmounts with currency INR and at least 2 amounts
- Populate rightsObligations with at least 2 rights and 2 obligations
- Populate redFlags with at least 2 items and proper severity levels
- Populate negotiationPoints with at least 2 items and priorities
- Populate timeline with at least 4 events and actions
 - Populate detailedTerms with 5 to 8 distinct items, each with title, section, risk, originalText, plainEnglish, implications, warnings, and recommendations
`
            })()
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.3,
      topK: 40,
      topP: 0.8,
      maxOutputTokens: 12288
    }
  })
  
  const CHAT_PROMPT = ({ question, fullText, analysis }) => {
    const clip = (s, n) => (s ? (s.length > n ? s.slice(0, n) + '...' : s) : '')
    // Build a structured context block from analysis to drive specific answers (no slicing so model can see everything)
    const ctx = {
      documentType: analysis?.documentType || 'Document',
      executiveSummary: analysis?.executiveSummary || analysis?.simplifiedSummary || '',
      executiveSummary: clip(analysis?.executiveSummary || analysis?.simplifiedSummary || '', 2000),
      jurisdiction: analysis?.jurisdiction || undefined,
      pageCount: analysis?.pageCount || undefined,
      wordCount: analysis?.wordCount || undefined,
      overallRisk: analysis?.overallRisk || undefined,
      financialRisk: analysis?.financialRisk || undefined,
      legalRisk: analysis?.legalRisk || undefined,
      termination: analysis?.termination || undefined,
      financialAmounts: analysis?.financialAmounts || undefined,
      financialImpact: analysis?.financialImpact || undefined,
      keyTerms: Array.isArray(analysis?.keyTerms) ? analysis.keyTerms : undefined,
      potentialIssues: Array.isArray(analysis?.potentialIssues) ? analysis.potentialIssues : undefined,
      recommendations: Array.isArray(analysis?.recommendations) ? analysis.recommendations : undefined,
      redFlags: Array.isArray(analysis?.redFlags) ? analysis.redFlags : undefined,
      negotiationPoints: Array.isArray(analysis?.negotiationPoints) ? analysis.negotiationPoints : undefined,
      timeline: Array.isArray(analysis?.timeline) ? analysis.timeline : undefined,
    }

    const docExcerpt = fullText ? clip(fullText, 12000) : ''

    return `You are a helpful, conversational legal assistant who has thoroughly analyzed the user's document. Be direct, proactive, and natural—avoid robotic phrasing or boilerplate. Use specific details (project name, rupee amounts like ₹, dates, sections) and offer next steps. Do not ask for more info when you can reasonably proceed with what's provided.

User question:
${question}

Document excerpt:
${docExcerpt || 'N/A'}

Structured analysis (JSON):
${JSON.stringify(ctx)}

Response style guidelines:
- Be conversational and concise; no template headings or meta labels
- Use concrete details from the analysis and document excerpt
- Offer to draft or take next steps when relevant (e.g., letters, emails)
- Avoid saying you "need more information" if you can proceed reasonably
- Prefer short bullet lists only when they clearly improve readability

Now respond directly and helpfully. If the question asks to draft a letter or email, produce a concise, professional draft using the project details (entity name, ₹ amounts, key dates, locations). Avoid generic filler.`
  }
  
  
  //
  // BASE CLASS
  //
  class BaseAIService {
    constructor(apiKey) {
      this.apiKey = apiKey
    }
    parseJSONSafe(text) {
      try {
        if (!text || typeof text !== 'string') return null
        // Remove markdown code fences like ```json ... ``` or ``` ... ```
        let cleaned = text.replace(/```[a-zA-Z]*\n?/g, '').replace(/```/g, '')
        // Trim and remove any leading labels like 'json' on first line
        cleaned = cleaned.trim()
        // Find the first JSON delimiter (object or array)
        const objStart = cleaned.indexOf('{')
        const arrStart = cleaned.indexOf('[')
        let start = -1
        let end = -1
        if (objStart !== -1 && (arrStart === -1 || objStart < arrStart)) {
          start = objStart
          end = cleaned.lastIndexOf('}')
        } else if (arrStart !== -1) {
          start = arrStart
          end = cleaned.lastIndexOf(']')
        }
        if (start === -1 || end === -1 || end <= start) return null
        const jsonSlice = cleaned.slice(start, end + 1)
        return JSON.parse(jsonSlice)
      } catch (e) {
        return null
      }
    }
  }
  
  //
  // GEMINI SERVICE
  //
  export class GeminiService extends BaseAIService {
    endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'
  
    async analyzeDocument(text) {
      try {
        const prompt = ANALYSIS_PROMPT(text)
        const res = await fetch(this.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-goog-api-key': this.apiKey
          },
          body: JSON.stringify(prompt),
        })
  
        if (!res.ok) {
          const error = await res.text()
          throw new Error(`AI service error: ${error}`)
        }
  
        const data = await res.json()
        const textOut = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''

        // Try to parse JSON per the prompt; fall back to raw text
        const parsed = this.parseJSONSafe(textOut)
        const base = {
          // Legacy/basic fields
          documentType: 'Legal Document',
          summary: 'Automated legal analysis',
          riskLevel: 'Medium',
          parties: [],
          dates: [],
          coreContent: 'Legal document analysis',
          obligations: [],
          specialNotes: [],
          simplifiedSummary: 'Review the analysis below for key legal insights.',
          keyTerms: [],
          potentialIssues: [],
          recommendations: [],
          simplifiedClauses: [],

          // Enhanced fields
          jurisdiction: '',
          pageCount: null,
          wordCount: null,
          executiveSummary: '',
          overallRisk: { score: null, level: 'Medium', reasoning: '' },
          financialRisk: { score: null, description: '' },
          legalRisk: { score: null, description: '' },
          termination: { score: null, description: '' },
          detailedTerms: [],
          financialImpact: { upfrontCosts: [], ongoingCosts: [], totalUpfront: null, totalMonthly: null, hiddenCosts: [] },
          financialDeepDive: {
            costBreakdown: [],
            operationalCosts: { salaries: [], utilities: [], rawMaterials: [], logistics: [], insurance: [] },
            revenueProjections: [],
            cashFlow: { monthlyInflows: [], monthlyOutflows: [], peakFundingRequirement: null, dscr: null },
            breakEven: { unitsPerMonth: null, monthsToBreakEven: null },
            financialRatios: { roi: null, irr: null, npv: null }
          },
          financialAmounts: { currency: 'INR' },
          rightsObligations: { yourRights: [], yourObligations: [] },
          redFlags: [],
          negotiationPoints: [],
          timeline: []
        }

        if (parsed && typeof parsed === 'object') {
          // Legacy/basic fields
          base.documentType = parsed.documentType || base.documentType
          base.summary = parsed.summary || base.summary
          base.riskLevel = parsed.riskLevel || base.riskLevel
          base.parties = Array.isArray(parsed.parties) ? parsed.parties : base.parties
          base.dates = Array.isArray(parsed.dates) ? parsed.dates : base.dates
          base.coreContent = parsed.coreContent || base.coreContent
          base.obligations = Array.isArray(parsed.obligations) ? parsed.obligations : base.obligations
          base.simplifiedSummary = parsed.simplifiedSummary || base.simplifiedSummary
          base.keyTerms = Array.isArray(parsed.keyTerms) ? parsed.keyTerms : base.keyTerms
          base.potentialIssues = Array.isArray(parsed.potentialIssues) ? parsed.potentialIssues : base.potentialIssues
          base.recommendations = Array.isArray(parsed.recommendations) ? parsed.recommendations : base.recommendations
          base.simplifiedClauses = Array.isArray(parsed.simplifiedClauses) ? parsed.simplifiedClauses : base.simplifiedClauses

          // Enhanced fields
          base.jurisdiction = parsed.jurisdiction || base.jurisdiction
          base.pageCount = typeof parsed.pageCount === 'number' ? parsed.pageCount : base.pageCount
          base.wordCount = typeof parsed.wordCount === 'number' ? parsed.wordCount : base.wordCount
          base.executiveSummary = parsed.executiveSummary || base.executiveSummary
          base.overallRisk = parsed.overallRisk || base.overallRisk
          base.financialRisk = parsed.financialRisk || base.financialRisk
          base.legalRisk = parsed.legalRisk || base.legalRisk
          base.termination = parsed.termination || base.termination
          base.detailedTerms = Array.isArray(parsed.detailedTerms) ? parsed.detailedTerms : base.detailedTerms
          base.financialImpact = parsed.financialImpact || base.financialImpact
          base.financialDeepDive = parsed.financialDeepDive || base.financialDeepDive
          base.financialAmounts = parsed.financialAmounts || base.financialAmounts
          base.rightsObligations = parsed.rightsObligations || base.rightsObligations
          base.redFlags = Array.isArray(parsed.redFlags) ? parsed.redFlags : base.redFlags
          base.negotiationPoints = Array.isArray(parsed.negotiationPoints) ? parsed.negotiationPoints : base.negotiationPoints
          base.timeline = Array.isArray(parsed.timeline) ? parsed.timeline : base.timeline

          // Hide raw blob entirely when we have structured data
          base.specialNotes = []
        }

        // Backfill critical counts if missing
        const approxPages = Math.ceil((text || '').length / 3000)
        const words = (text || '').trim() ? (text.trim().split(/\s+/).length) : 0
        if (base.pageCount == null) base.pageCount = approxPages
        if (base.wordCount == null) base.wordCount = words

        // Ensure arrays are arrays and populated arrays when possible
        base.simplifiedClauses = Array.isArray(base.simplifiedClauses) ? base.simplifiedClauses : []
        base.detailedTerms = Array.isArray(base.detailedTerms) ? base.detailedTerms : []
        base.keyTerms = Array.isArray(base.keyTerms) ? base.keyTerms : []
        base.potentialIssues = Array.isArray(base.potentialIssues) ? base.potentialIssues : []
        base.recommendations = Array.isArray(base.recommendations) ? base.recommendations : []
        // Fallback: if not enough simplified clauses, try generating them in a second pass
        if (base.simplifiedClauses.length < 3) {
          try {
            const extra = await this.generateSimplifiedClauses(text)
            if (Array.isArray(extra) && extra.length) {
              base.simplifiedClauses = extra
            } else if (extra && Array.isArray(extra.simplifiedClauses)) {
              base.simplifiedClauses = extra.simplifiedClauses
            }
          } catch (e) {
            // ignore secondary failure
          }
        }

        // Fallback: if fewer than 5 detailed terms, try generating them in a second pass
        if (base.detailedTerms.length < 5) {
          try {
            const extraTerms = await this.generateDetailedTerms(text)
            if (Array.isArray(extraTerms) && extraTerms.length) {
              // merge while avoiding duplicates by title+section
              const seen = new Set(base.detailedTerms.map(t => `${t.title}|${t.section}`))
              extraTerms.forEach(t => {
                const key = `${t.title}|${t.section}`
                if (!seen.has(key)) { base.detailedTerms.push(t); seen.add(key) }
              })
            } else if (extraTerms && Array.isArray(extraTerms.detailedTerms)) {
              const seen = new Set(base.detailedTerms.map(t => `${t.title}|${t.section}`))
              extraTerms.detailedTerms.forEach(t => {
                const key = `${t.title}|${t.section}`
                if (!seen.has(key)) { base.detailedTerms.push(t); seen.add(key) }
              })
            }
          } catch (e) {
            // ignore secondary failure
          }
        }

        return base
      } catch (error) {
        console.error('Analysis error:', error)
        throw new Error('Failed to analyze document. Please check your API key and try again.')
      }
    }

    async generateSimplifiedClauses(fullText) {
      const prompt = `Extract 3-5 complex legal clauses from this document and simplify them. Return ONLY JSON.

Schema (JSON array):
[
  { "original": string, "simplified": string, "section": string }
]

Document:
---
${fullText}
---`
      const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, topK: 40, topP: 0.8, maxOutputTokens: 1024 }
      }
      const res = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-goog-api-key': this.apiKey },
        body: JSON.stringify(body)
      })
      if (!res.ok) return []
      const data = await res.json()
      const textOut = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
      const parsed = this.parseJSONSafe(textOut)
      return parsed || []
    }

    async generateDetailedTerms(fullText) {
      const prompt = `Extract 5-8 detailed terms from this document. For each term, include: title, section, risk (low|medium|high), originalText, plainEnglish, implications, warnings, recommendations. Return ONLY JSON.

Schema (JSON array):
[
  { "title": string, "section": string, "risk": string, "originalText": string, "plainEnglish": string, "implications": string, "warnings": string, "recommendations": string }
]

Document:
---
${fullText}
---`
      const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, topK: 40, topP: 0.8, maxOutputTokens: 2048 }
      }
      const res = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-goog-api-key': this.apiKey },
        body: JSON.stringify(body)
      })
      if (!res.ok) return []
      const data = await res.json()
      const textOut = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
      const parsed = this.parseJSONSafe(textOut)
      return parsed || []
    }
  
	async chatWithDocument(message, context) {
	  const prompt = CHAT_PROMPT({
		question: message,
		fullText: context?.documentContext || '',
		analysis: context?.analysisData || {}
	  })
  
	  const body = {
		contents: [{ parts: [{ text: prompt }] }],
		generationConfig: {
		  temperature: 0.3,
		  topK: 40,
		  topP: 0.8,
		  maxOutputTokens: 8192
		}
	  }
  
	  const res = await fetch(this.endpoint, {
		method: 'POST',
		headers: {
		  'Content-Type': 'application/json',
		  'X-goog-api-key': this.apiKey
		},
		body: JSON.stringify(body)
	  })
  
	  if (!res.ok) throw new Error('Unable to connect to AI service')
	  const data = await res.json()
	  return data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
	}
  
	async validateApiKey() {
	  try {
		const body = { contents: [{ parts: [{ text: 'ping' }] }] }
		const res = await fetch(this.endpoint, {
		  method: 'POST',
		  headers: { 'Content-Type': 'application/json', 'X-goog-api-key': this.apiKey },
		  body: JSON.stringify(body)
		})
		return res.ok
	  } catch {
		return false
	  }
	}
  }
  
  //
  // CLAUDE SERVICE (optional, similar fixes applied)
  //
  export class ClaudeService extends BaseAIService {
	endpoint = 'https://api.anthropic.com/v1/messages'
	model = 'claude-3-sonnet-20240229'
  
	async analyzeDocument(text) {
	  const body = {
		model: this.model,
		max_tokens: 4000,
		messages: [{ role: 'user', content: ANALYSIS_PROMPT(text).contents[0].parts[0].text }]
	  }
  
	  const res = await fetch(this.endpoint, {
		method: 'POST',
		headers: {
		  'Content-Type': 'application/json',
		  'x-api-key': this.apiKey,
		  'anthropic-version': '2023-06-01'
		},
		body: JSON.stringify(body)
	  })
  
	  if (!res.ok) throw new Error('Unable to connect to AI service')
	  const data = await res.json()
	  const textOut = data?.content?.[0]?.text || ''
	  return this.parseJSONSafe(textOut)
	}
  
	async chatWithDocument(message, context) {
	  const prompt = CHAT_PROMPT({
		question: message,
		fullText: context?.documentContext || '',
		analysis: context?.analysisData || {}
	  })
  
	  const body = {
		model: this.model,
		max_tokens: 4000,
		messages: [{ role: 'user', content: prompt }]
	  }
  
	  const res = await fetch(this.endpoint, {
		method: 'POST',
		headers: {
		  'Content-Type': 'application/json',
		  'x-api-key': this.apiKey,
		  'anthropic-version': '2023-06-01'
		},
		body: JSON.stringify(body)
	  })
  
	  if (!res.ok) throw new Error('Unable to connect to AI service')
	  const data = await res.json()
	  return data?.content?.[0]?.text || ''
	}
  
	async validateApiKey() {
	  try {
		const body = {
		  model: this.model,
		  max_tokens: 1,
		  messages: [{ role: 'user', content: 'ping' }]
		}
		const res = await fetch(this.endpoint, {
		  method: 'POST',
		  headers: {
			'Content-Type': 'application/json',
			'x-api-key': this.apiKey,
			'anthropic-version': '2023-06-01'
		  },
		  body: JSON.stringify(body)
		})
		return res.ok
	  } catch {
		return false
	  }
	}
  }
  
  //
  // Factory
  //
  export function createService(service, apiKey) {
	if (service === 'claude') return new ClaudeService(apiKey)
	return new GeminiService(apiKey)
  }
  
  export { ANALYSIS_PROMPT, CHAT_PROMPT }
  