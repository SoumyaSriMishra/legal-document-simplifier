import { jsPDF } from 'jspdf'
import { Document, Packer, Paragraph, HeadingLevel, TextRun } from 'docx'

export function generatePDFReport(analysisData = {}, documentInfo = {}, prefs = {}) {
    const doc = new jsPDF()
    let y = 20

    const addLine = (text = '', size = 11, indent = 0) => {
        doc.setFontSize(size)
        const x = 14 + indent
        const lines = doc.splitTextToSize(String(text), 180 - indent)
        lines.forEach((ln) => {
            if (y > 280) { doc.addPage(); y = 20 }
            doc.text(ln, x, y)
            y += 6
        })
    }

    const addHeading = (text) => { addLine(text, 16); y += 2 }
    const addSubHeading = (text) => { addLine(text, 13); }
    const addBullet = (text) => { addLine(`• ${text}`, 11, 4) }

    // Title
    addHeading(prefs.brandTitle || 'Legal Document Analysis Report')

    const inc = {
        overview: true,
        risks: true,
        terms: true,
        financial: true,
        rights: true,
        flags: true,
        negotiation: true,
        timeline: true,
        ...(prefs.includeSections || {})
    }

    // Overview
    if (inc.overview) {
        addSubHeading('Document Overview & Classification')
        addLine(`Type: ${analysisData.documentType || 'N/A'}`)
        if (analysisData.jurisdiction) addLine(`Jurisdiction: ${analysisData.jurisdiction}`)
        if (analysisData.pageCount != null || analysisData.wordCount != null) {
            addLine(`Length: ${analysisData.pageCount ?? '—'} pages, ${analysisData.wordCount ?? '—'} words`)
        }
        if (analysisData.executiveSummary || analysisData.simplifiedSummary) {
            addLine('Executive Summary:', 12)
            addLine(analysisData.executiveSummary || analysisData.simplifiedSummary, 11, 4)
        }
    }

    // Risks
    if (inc.risks) {
        y += 2
        addSubHeading('Risk Assessment Dashboard')
        const or = analysisData.overallRisk || {}
        addLine(`Overall Risk: ${or.score ?? '—'}/10 (${or.level || '—'})`)
        if (or.reasoning) addLine(`Reasoning: ${or.reasoning}`, 11, 4)
        const fr = analysisData.financialRisk || {}
        addLine(`Financial Risk: ${fr.score ?? '—'}/10`)
        if (fr.description) addLine(fr.description, 11, 4)
        const lr = analysisData.legalRisk || {}
        addLine(`Legal Risk: ${lr.score ?? '—'}/10`)
        if (lr.description) addLine(lr.description, 11, 4)
        const tr = analysisData.termination || {}
        addLine(`Exit Difficulty: ${tr.score ?? '—'}/10`)
        if (tr.description) addLine(tr.description, 11, 4)
    }

    // Detailed Terms
    if (inc.terms) {
        y += 2
        addSubHeading('Detailed Terms Analysis')
        ;(analysisData.detailedTerms || []).forEach((t, i) => {
            addLine(`${i + 1}. ${t.title || 'Untitled'}${t.section ? ` (Section ${t.section})` : ''}`)
            if (t.risk) addLine(`Risk: ${String(t.risk).toUpperCase()}`, 11, 4)
            if (t.originalText) { addLine('Original:', 11, 4); addLine(`"${t.originalText}"`, 10, 6) }
            if (t.plainEnglish) { addLine('Plain English:', 11, 4); addLine(t.plainEnglish, 10, 6) }
            if (t.implications) { addLine('Implications:', 11, 4); addLine(t.implications, 10, 6) }
            if (t.warnings) { addLine('Warning:', 11, 4); addLine(t.warnings, 10, 6) }
            if (t.recommendations) { addLine('Recommendation:', 11, 4); addLine(t.recommendations, 10, 6) }
            y += 2
        })
    }

    // Financial Impact
    if (inc.financial) {
        y += 2
        addSubHeading('Financial Impact Analysis')
        const fi = analysisData.financialImpact || {}
        const currency = (analysisData.financialAmounts && analysisData.financialAmounts.currency) || 'INR'
        const sym = currency === 'INR' ? '₹' : currency === 'USD' ? '$' : ''
        if (Array.isArray(fi.upfrontCosts)) {
            addLine('Upfront Costs:', 12)
            fi.upfrontCosts.forEach(c => addBullet(`${c.item}: ${sym}${c.amount}`))
            if (fi.totalUpfront != null) addLine(`Total Upfront: ${sym}${fi.totalUpfront}`)
        }
        if (Array.isArray(fi.ongoingCosts)) {
            addLine('Ongoing Costs:', 12)
            fi.ongoingCosts.forEach(c => addBullet(`${c.item}: ${sym}${c.amount}/month`))
            if (fi.totalMonthly != null) addLine(`Monthly Total: ${sym}${fi.totalMonthly}`)
        }
        if (Array.isArray(fi.hiddenCosts) && fi.hiddenCosts.length) {
            addLine('Potential Hidden Costs:', 12)
            fi.hiddenCosts.forEach(c => addBullet(c))
        }

        // Deep Financials
        const fd = analysisData.financialDeepDive || {}
        if (Array.isArray(fd.costBreakdown) && fd.costBreakdown.length) {
            addLine('Comprehensive Cost Breakdown:', 12)
            fd.costBreakdown.forEach(r => addBullet(`${r.item}: ${sym}${r.amount}`))
        }
        if (fd.operationalCosts) {
            addLine('Operational Financials (Monthly):', 12)
            const sal = fd.operationalCosts.salaries || []
            if (sal.length) addLine('Salaries:', 11, 2)
            sal.forEach(s => addBullet(`${s.role}: ${sym}${s.monthly}`))
            const util = fd.operationalCosts.utilities || []
            if (util.length) addLine('Utilities:', 11, 2)
            util.forEach(u => addBullet(`${u.type}: ${sym}${u.monthly}`))
            const rm = fd.operationalCosts.rawMaterials || []
            if (rm.length) addLine('Raw Materials:', 11, 2)
            rm.forEach(r => addBullet(`${r.name}: ${sym}${r.monthly}`))
            const lg = fd.operationalCosts.logistics || []
            if (lg.length) addLine('Logistics:', 11, 2)
            lg.forEach(l => addBullet(`${l.name}: ${sym}${l.monthly}`))
            const ins = fd.operationalCosts.insurance || []
            if (ins.length) addLine('Insurance:', 11, 2)
            ins.forEach(i => addBullet(`${i.name}: ${sym}${i.monthly}`))
        }
        if (Array.isArray(fd.revenueProjections) && fd.revenueProjections.length) {
            addLine('Revenue Projections:', 12)
            fd.revenueProjections.forEach(p => addBullet(`${p.period}: ${sym}${p.revenue}`))
        }
        if (fd.cashFlow) {
            addLine('Cash Flow:', 12)
            const infl = fd.cashFlow.monthlyInflows || []
            const out = fd.cashFlow.monthlyOutflows || []
            if (infl.length) addLine('Inflows:', 11, 2)
            infl.forEach(i => addBullet(`${i.month}: ${sym}${i.amount}`))
            if (out.length) addLine('Outflows:', 11, 2)
            out.forEach(o => addBullet(`${o.month}: ${sym}${o.amount}`))
            if (fd.cashFlow.peakFundingRequirement != null) addLine(`Peak Funding Requirement: ${sym}${fd.cashFlow.peakFundingRequirement}`)
            if (fd.cashFlow.dscr != null) addLine(`DSCR: ${fd.cashFlow.dscr}`)
        }
        if (fd.breakEven || fd.financialRatios) {
            addLine('Break-even & Financial Ratios:', 12)
            if (fd.breakEven) {
                if (fd.breakEven.unitsPerMonth != null) addBullet(`Break-even Units / Month: ${fd.breakEven.unitsPerMonth}`)
                if (fd.breakEven.monthsToBreakEven != null) addBullet(`Months to Break-even: ${fd.breakEven.monthsToBreakEven}`)
            }
            if (fd.financialRatios) {
                if (fd.financialRatios.roi != null) addBullet(`ROI: ${fd.financialRatios.roi}%`)
                if (fd.financialRatios.irr != null) addBullet(`IRR: ${fd.financialRatios.irr}%`)
                if (fd.financialRatios.npv != null) addBullet(`NPV: ${sym}${fd.financialRatios.npv}`)
            }
        }
    }

    // Rights & Obligations
    if (inc.rights) {
        y += 2
        addSubHeading('Your Rights & Obligations')
        const ro = analysisData.rightsObligations || {}
        if (Array.isArray(ro.yourRights) && ro.yourRights.length) {
            addLine('Your Rights:', 12)
            ro.yourRights.forEach(r => addBullet(`${r.title}: ${r.description}${r.legalBasis ? ` (Legal basis: ${r.legalBasis})` : ''}`))
        }
        if (Array.isArray(ro.yourObligations) && ro.yourObligations.length) {
            addLine('Your Obligations:', 12)
            ro.yourObligations.forEach(o => addBullet(`${o.title}: ${o.description}${o.consequences ? ` (If violated: ${o.consequences})` : ''}`))
        }
    }

    // Red Flags
    if (inc.flags) {
        y += 2
        addSubHeading('Red Flags & Deal Breakers')
        ;(analysisData.redFlags || []).forEach(f => {
            addLine(`${String(f.severity || '').toUpperCase()}: ${f.title}`)
            if (f.description) addLine(f.description, 11, 4)
            if (f.location) addLine(`Found in: ${f.location}`, 10, 4)
            if (f.actionRequired) addLine(`Action Required: ${f.actionRequired}`, 10, 4)
            y += 1
        })
    }

    // Negotiation Points
    if (inc.negotiation) {
        y += 2
        addSubHeading('Negotiation Opportunities')
        ;(analysisData.negotiationPoints || []).forEach(p => {
            addLine(`${String(p.priority || '').toUpperCase()} PRIORITY: ${p.title}`)
            if (p.rationale) addLine(p.rationale, 11, 4)
            if (p.suggestedLanguage) addLine(`Suggested: "${p.suggestedLanguage}"`, 10, 4)
            if (Array.isArray(p.fallbackOptions)) p.fallbackOptions.forEach(opt => addBullet(opt))
            y += 1
        })
    }

    // Timeline
    if (inc.timeline) {
        y += 2
        addSubHeading('Important Dates & Timeline')
        ;(analysisData.timeline || []).forEach(e => {
            addLine(`${e.when || '—'} ${e.date ? `(${e.date})` : ''}: ${e.title}`)
            if (e.description) addLine(e.description, 11, 4)
            if (e.action) addLine(`Action: ${e.action}`, 10, 4)
            if (e.critical) addLine('CRITICAL', 10, 4)
            y += 1
        })
    }

    // Add page numbers footer
    const pageCount = doc.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(9)
        doc.setTextColor(120)
        doc.text(`Page ${i} of ${pageCount}`, 200 - 14, 290)
    }

    const title = (documentInfo?.name || documentInfo?.fileName || analysisData?.documentType || 'Legal Document')
      .toString()
      .replace(/[^a-z0-9]/gi, '-')
      .toLowerCase()
    doc.save(`legal-analysis-${title}.pdf`)
    return null
}

export function generateWordDocument(analysisData = {}, documentInfo = {}, prefs = {}) {
    const p = []
    const H1 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_1 })
    const H2 = (t) => new Paragraph({ text: t, heading: HeadingLevel.HEADING_2 })
    const T = (t) => new Paragraph(String(t || ''))

    p.push(H1('Legal Document Analysis Report'))

    const inc = {
        overview: true,
        risks: true,
        terms: true,
        financial: true,
        rights: true,
        flags: true,
        negotiation: true,
        timeline: true,
        ...(prefs.includeSections || {})
    }

    // Overview
    if (inc.overview) {
        p.push(H2('Document Overview & Classification'))
        p.push(T(`Type: ${analysisData.documentType || 'N/A'}`))
        if (analysisData.jurisdiction) p.push(T(`Jurisdiction: ${analysisData.jurisdiction}`))
        if (analysisData.pageCount != null || analysisData.wordCount != null) p.push(T(`Length: ${analysisData.pageCount ?? '—'} pages, ${analysisData.wordCount ?? '—'} words`))
        if (analysisData.executiveSummary || analysisData.simplifiedSummary) p.push(T(`Executive Summary: ${analysisData.executiveSummary || analysisData.simplifiedSummary}`))
    }

    // Risks
    if (inc.risks) p.push(H2('Risk Assessment Dashboard'))
    const or = analysisData.overallRisk || {}
    if (inc.risks) {
        p.push(T(`Overall Risk: ${or.score ?? '—'}/10 (${or.level || '—'})`))
        if (or.reasoning) p.push(T(`Reasoning: ${or.reasoning}`))
    }
    const fr = analysisData.financialRisk || {}
    if (inc.risks) {
        p.push(T(`Financial Risk: ${fr.score ?? '—'}/10`))
        if (fr.description) p.push(T(fr.description))
    }
    const lr = analysisData.legalRisk || {}
    if (inc.risks) {
        p.push(T(`Legal Risk: ${lr.score ?? '—'}/10`))
        if (lr.description) p.push(T(lr.description))
    }
    const tr = analysisData.termination || {}
    if (inc.risks) {
        p.push(T(`Exit Difficulty: ${tr.score ?? '—'}/10`))
        if (tr.description) p.push(T(tr.description))
    }

    // Detailed Terms
    if (inc.terms) p.push(H2('Detailed Terms Analysis'))
    if (inc.terms) (analysisData.detailedTerms || []).forEach((t, i) => {
        p.push(T(`${i + 1}. ${t.title || 'Untitled'}${t.section ? ` (Section ${t.section})` : ''}`))
        if (t.risk) p.push(T(`Risk: ${String(t.risk).toUpperCase()}`))
        if (t.originalText) p.push(T(`Original: "${t.originalText}"`))
        if (t.plainEnglish) p.push(T(`Plain English: ${t.plainEnglish}`))
        if (t.implications) p.push(T(`Implications: ${t.implications}`))
        if (t.warnings) p.push(T(`Warning: ${t.warnings}`))
        if (t.recommendations) p.push(T(`Recommendation: ${t.recommendations}`))
    })

    // Financial Impact
    if (inc.financial) p.push(H2('Financial Impact Analysis'))
    const fi = analysisData.financialImpact || {}
    if (inc.financial && Array.isArray(fi.upfrontCosts)) {
        p.push(T('Upfront Costs:'))
        fi.upfrontCosts.forEach(c => p.push(T(`- ${c.item}: $${c.amount}`)))
        if (fi.totalUpfront != null) p.push(T(`Total Upfront: $${fi.totalUpfront}`))
    }
    if (inc.financial && Array.isArray(fi.ongoingCosts)) {
        p.push(T('Ongoing Costs:'))
        fi.ongoingCosts.forEach(c => p.push(T(`- ${c.item}: $${c.amount}/month`)))
        if (fi.totalMonthly != null) p.push(T(`Monthly Total: $${fi.totalMonthly}`))
    }
    if (inc.financial && Array.isArray(fi.hiddenCosts) && fi.hiddenCosts.length) {
        p.push(T('Potential Hidden Costs:'))
        fi.hiddenCosts.forEach(c => p.push(T(`- ${c}`)))
    }

    // Rights & Obligations
    if (inc.rights) p.push(H2('Your Rights & Obligations'))
    const ro = analysisData.rightsObligations || {}
    if (inc.rights && Array.isArray(ro.yourRights) && ro.yourRights.length) {
        p.push(T('Your Rights:'))
        ro.yourRights.forEach(r => p.push(T(`- ${r.title}: ${r.description}${r.legalBasis ? ` (Legal basis: ${r.legalBasis})` : ''}`)))
    }
    if (inc.rights && Array.isArray(ro.yourObligations) && ro.yourObligations.length) {
        p.push(T('Your Obligations:'))
        ro.yourObligations.forEach(o => p.push(T(`- ${o.title}: ${o.description}${o.consequences ? ` (If violated: ${o.consequences})` : ''}`)))
    }

    // Red Flags
    if (inc.flags) p.push(H2('Red Flags & Deal Breakers'))
    if (inc.flags) (analysisData.redFlags || []).forEach(f => {
        p.push(T(`${String(f.severity || '').toUpperCase()}: ${f.title}`))
        if (f.description) p.push(T(f.description))
        if (f.location) p.push(T(`Found in: ${f.location}`))
        if (f.actionRequired) p.push(T(`Action Required: ${f.actionRequired}`))
    })

    // Negotiation Points
    if (inc.negotiation) p.push(H2('Negotiation Opportunities'))
    if (inc.negotiation) (analysisData.negotiationPoints || []).forEach(n => {
        p.push(T(`${String(n.priority || '').toUpperCase()} PRIORITY: ${n.title}`))
        if (n.rationale) p.push(T(n.rationale))
        if (n.suggestedLanguage) p.push(T(`Suggested: "${n.suggestedLanguage}"`))
        if (Array.isArray(n.fallbackOptions)) n.fallbackOptions.forEach(opt => p.push(T(`- ${opt}`)))
    })

    // Timeline
    if (inc.timeline) p.push(H2('Important Dates & Timeline'))
    if (inc.timeline) (analysisData.timeline || []).forEach(e => {
        p.push(T(`${e.when || '—'} ${e.date ? `(${e.date})` : ''}: ${e.title}`))
        if (e.description) p.push(T(e.description))
        if (e.action) p.push(T(`Action: ${e.action}`))
        if (e.critical) p.push(T('CRITICAL'))
    })

    const doc = new Document({ sections: [{ properties: {}, children: p }] })
    return Packer.toBlob(doc)
}

export function generateTextSummary(analysisData = {}, prefs = {}) {
    let out = ''
    const add = (s = '') => { out += s + '\n' }
    const addH = (s) => { add(`\n=== ${s} ===`) }

    add('Legal Document Analysis Report')
    const inc = {
        overview: true,
        risks: true,
        terms: true,
        financial: true,
        rights: true,
        flags: true,
        negotiation: true,
        timeline: true,
        ...(prefs.includeSections || {})
    }

    if (inc.overview) {
        addH('Document Overview & Classification')
        add(`Type: ${analysisData.documentType || 'N/A'}`)
        if (analysisData.jurisdiction) add(`Jurisdiction: ${analysisData.jurisdiction}`)
        if (analysisData.pageCount != null || analysisData.wordCount != null) add(`Length: ${analysisData.pageCount ?? '—'} pages, ${analysisData.wordCount ?? '—'} words`)
        if (analysisData.executiveSummary || analysisData.simplifiedSummary) add(`Executive Summary: ${analysisData.executiveSummary || analysisData.simplifiedSummary}`)
    }

    if (inc.risks) {
        addH('Risk Assessment Dashboard')
        const or = analysisData.overallRisk || {}
        add(`Overall Risk: ${or.score ?? '—'}/10 (${or.level || '—'})`)
        if (or.reasoning) add(`Reasoning: ${or.reasoning}`)
        const fr = analysisData.financialRisk || {}
        add(`Financial Risk: ${fr.score ?? '—'}/10`)
        if (fr.description) add(fr.description)
        const lr = analysisData.legalRisk || {}
        add(`Legal Risk: ${lr.score ?? '—'}/10`)
        if (lr.description) add(lr.description)
        const tr = analysisData.termination || {}
        add(`Exit Difficulty: ${tr.score ?? '—'}/10`)
        if (tr.description) add(tr.description)
    }

    if (inc.terms) addH('Detailed Terms Analysis')
    if (inc.terms) (analysisData.detailedTerms || []).forEach((t, i) => {
        add(`${i + 1}. ${t.title || 'Untitled'}${t.section ? ` (Section ${t.section})` : ''}`)
        if (t.risk) add(`Risk: ${String(t.risk).toUpperCase()}`)
        if (t.originalText) add(`Original: "${t.originalText}"`)
        if (t.plainEnglish) add(`Plain English: ${t.plainEnglish}`)
        if (t.implications) add(`Implications: ${t.implications}`)
        if (t.warnings) add(`Warning: ${t.warnings}`)
        if (t.recommendations) add(`Recommendation: ${t.recommendations}`)
    })

    if (inc.financial) addH('Financial Impact Analysis')
    const fi = analysisData.financialImpact || {}
    if (inc.financial && Array.isArray(fi.upfrontCosts)) {
        add('Upfront Costs:')
        fi.upfrontCosts.forEach(c => add(`- ${c.item}: $${c.amount}`))
        if (fi.totalUpfront != null) add(`Total Upfront: $${fi.totalUpfront}`)
    }
    if (inc.financial && Array.isArray(fi.ongoingCosts)) {
        add('Ongoing Costs:')
        fi.ongoingCosts.forEach(c => add(`- ${c.item}: $${c.amount}/month`))
        if (fi.totalMonthly != null) add(`Monthly Total: $${fi.totalMonthly}`)
    }
    if (inc.financial && Array.isArray(fi.hiddenCosts) && fi.hiddenCosts.length) {
        add('Potential Hidden Costs:')
        fi.hiddenCosts.forEach(c => add(`- ${c}`))
    }

    if (inc.rights) addH('Your Rights & Obligations')
    const ro = analysisData.rightsObligations || {}
    if (inc.rights && Array.isArray(ro.yourRights) && ro.yourRights.length) {
        add('Your Rights:')
        ro.yourRights.forEach(r => add(`- ${r.title}: ${r.description}${r.legalBasis ? ` (Legal basis: ${r.legalBasis})` : ''}`))
    }
    if (inc.rights && Array.isArray(ro.yourObligations) && ro.yourObligations.length) {
        add('Your Obligations:')
        ro.yourObligations.forEach(o => add(`- ${o.title}: ${o.description}${o.consequences ? ` (If violated: ${o.consequences})` : ''}`))
    }

    if (inc.flags) addH('Red Flags & Deal Breakers')
    if (inc.flags) (analysisData.redFlags || []).forEach(f => {
        add(`${String(f.severity || '').toUpperCase()}: ${f.title}`)
        if (f.description) add(f.description)
        if (f.location) add(`Found in: ${f.location}`)
        if (f.actionRequired) add(`Action Required: ${f.actionRequired}`)
    })

    if (inc.negotiation) addH('Negotiation Opportunities')
    if (inc.negotiation) (analysisData.negotiationPoints || []).forEach(n => {
        add(`${String(n.priority || '').toUpperCase()} PRIORITY: ${n.title}`)
        if (n.rationale) add(n.rationale)
        if (n.suggestedLanguage) add(`Suggested: "${n.suggestedLanguage}"`)
        if (Array.isArray(n.fallbackOptions)) n.fallbackOptions.forEach(opt => add(`- ${opt}`))
    })

    if (inc.timeline) addH('Important Dates & Timeline')
    if (inc.timeline) (analysisData.timeline || []).forEach(e => {
        add(`${e.when || '—'} ${e.date ? `(${e.date})` : ''}: ${e.title}`)
        if (e.description) add(e.description)
        if (e.action) add(`Action: ${e.action}`)
        if (e.critical) add('CRITICAL')
    })

    return out
}

export function generateJSONExport(analysisData = {}) {
    return JSON.stringify(analysisData, null, 2)
}
export async function emailReport(reportBlob, recipientEmail) {
	try {
		// Placeholder for EmailJS usage; requires service setup by user
		return false
	} catch { return false }
}
