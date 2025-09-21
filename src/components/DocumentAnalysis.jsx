import { Clipboard, ChevronDown, Users, Calendar, FileText, AlertTriangle, CheckCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import DocumentOverview from './analysis/DocumentOverview.jsx'
import RiskDashboard from './analysis/RiskDashboard.jsx'
import DetailedTermsAnalysis from './analysis/DetailedTermsAnalysis.jsx'
import FinancialImpactAnalysis from './analysis/FinancialImpactAnalysis.jsx'
import RightsObligationsSection from './analysis/RightsObligationsSection.jsx'
import RedFlagsSection from './analysis/RedFlagsSection.jsx'
import NegotiationPointsSection from './analysis/NegotiationPointsSection.jsx'
import TimelineSection from './analysis/TimelineSection.jsx'
import SimplifiedClausesSection from './analysis/SimplifiedClausesSection.jsx'
import KeyTermsSection from './analysis/KeyTermsSection.jsx'
import IssuesRecommendationsSection from './analysis/IssuesRecommendationsSection.jsx'

function RiskBadge({ level }) {
	const tone = level === 'High' ? 'bg-risk-high' : level === 'Medium' ? 'bg-risk-medium' : 'bg-risk-low'
	return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium text-white ${tone}`}>{level || 'Low'}</span>
}

export default function DocumentAnalysis({ analysisData, documentInfo, isAnalyzing = false }) {
	const [expanded, setExpanded] = useState({ overview: true, terms: true, issues: true, recs: true, clauses: true })

	// Debug: verify we receive the full AI analysis
	useEffect(() => {
		if (analysisData) {
			// eslint-disable-next-line no-console
			console.log('AI Analysis Result:', analysisData)
		}
	}, [analysisData])
	if (isAnalyzing && !analysisData) {
		return (
			<div className="space-y-4">
				{/* Skeleton: Overview */}
				<div className="bg-white rounded-2xl border border-gray-100 p-6 shadow animate-pulse">
					<div className="h-5 w-48 bg-gray-200 rounded mb-4" />
					<div className="h-3 w-full bg-gray-100 rounded mb-2" />
					<div className="h-3 w-5/6 bg-gray-100 rounded mb-2" />
					<div className="h-3 w-2/3 bg-gray-100 rounded" />
				</div>
				{/* Skeleton: Risk Dashboard */}
				<div className="bg-white rounded-2xl border border-gray-100 p-6 shadow animate-pulse">
					<div className="h-5 w-56 bg-gray-200 rounded mb-4" />
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						{Array.from({ length: 4 }).map((_, i) => (
							<div key={i} className="border border-gray-100 rounded-xl p-4">
								<div className="h-10 w-10 bg-gray-100 rounded-full mb-3" />
								<div className="h-4 w-24 bg-gray-100 rounded mb-2" />
								<div className="h-2 w-full bg-gray-100 rounded" />
							</div>
						))}
					</div>
				</div>
				{/* Skeleton: Financials */}
				<div className="bg-white rounded-2xl border border-gray-100 p-6 shadow animate-pulse">
					<div className="h-5 w-56 bg-gray-200 rounded mb-4" />
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							{Array.from({ length: 5 }).map((_, i) => (<div key={i} className="h-3 bg-gray-100 rounded" />))}
						</div>
						<div className="space-y-2">
							{Array.from({ length: 5 }).map((_, i) => (<div key={i} className="h-3 bg-gray-100 rounded" />))}
						</div>
					</div>
				</div>
			</div>
		)
	}

	if (!analysisData) {
		return (
			<div>
				<p className="text-sm text-indigo-900/70">No analysis yet.</p>
			</div>
		)
	}

	const copy = async (text) => {
		try { await navigator.clipboard.writeText(text) } catch {}
	}

	return (
		<div>
			{/* Enhanced sections */}
			<DocumentOverview analysis={analysisData} />
			<RiskDashboard analysis={analysisData} />
			<DetailedTermsAnalysis analysis={analysisData} />
			<FinancialImpactAnalysis analysis={analysisData} />
			<RightsObligationsSection analysis={analysisData} />
			<RedFlagsSection analysis={analysisData} />
			<NegotiationPointsSection analysis={analysisData} />
			<TimelineSection analysis={analysisData} />

			{/* Legacy collapsible details as supplemental info */}
			<div className="divide-y divide-indigo-100 mt-8">
				<div className="pb-4">
					<button className="inline-flex items-center gap-2 text-sm font-medium text-indigo-900 mb-3" onClick={() => setExpanded(v => ({ ...v, overview: !v.overview }))}>
						<ChevronDown className={`h-4 w-4 transition ${expanded.overview ? 'rotate-180' : ''}`} /> Additional Overview Details
					</button>
					{expanded.overview && (
						<div className="space-y-4">
							{analysisData.parties && analysisData.parties.length > 0 && (
								<div className="rounded-xl border border-indigo-100 bg-white/70 p-3">
									<div className="flex items-center gap-2 text-sm font-medium text-indigo-900 mb-2">
										<Users className="h-4 w-4" /> Parties Involved
									</div>
									<ul className="text-sm text-indigo-900/80 space-y-1">
										{analysisData.parties.map((party, i) => <li key={i}>• {party}</li>)}
									</ul>
								</div>
							)}
							{analysisData.dates && analysisData.dates.length > 0 && (
								<div className="rounded-xl border border-indigo-100 bg-white/70 p-3">
									<div className="flex items-center gap-2 text-sm font-medium text-indigo-900 mb-2">
										<Calendar className="h-4 w-4" /> Important Dates
									</div>
									<ul className="text-sm text-indigo-900/80 space-y-1">
										{analysisData.dates.map((date, i) => <li key={i}>• {date}</li>)}
									</ul>
								</div>
							)}
							{analysisData.coreContent && analysisData.coreContent !== 'Legal document analysis' && (
								<div className="rounded-xl border border-indigo-100 bg-white/70 p-3">
									<div className="flex items-center gap-2 text-sm font-medium text-indigo-900 mb-2">
										<FileText className="h-4 w-4" /> Core Content
									</div>
									<p className="text-sm text-indigo-900/80">{analysisData.coreContent}</p>
								</div>
							)}
							{analysisData.obligations && analysisData.obligations.length > 0 && (
								<div className="rounded-xl border border-indigo-100 bg-white/70 p-3">
									<div className="flex items-center gap-2 text-sm font-medium text-indigo-900 mb-2">
										<CheckCircle className="h-4 w-4" /> Legal Obligations
									</div>
									<ul className="text-sm text-indigo-900/80 space-y-1">
										{analysisData.obligations.map((obligation, i) => <li key={i}>• {obligation}</li>)}
									</ul>
								</div>
							)}
							{analysisData.specialNotes && analysisData.specialNotes.length > 0 && (
								<div className="rounded-xl border border-indigo-100 bg-white/70 p-3">
									<div className="flex items-center gap-2 text-sm font-medium text-indigo-900 mb-2">
										<AlertTriangle className="h-4 w-4" /> Special Notes
									</div>
									<ul className="text-sm text-indigo-900/80 space-y-1">
										{analysisData.specialNotes.map((note, i) => <li key={i}>• {note}</li>)}
									</ul>
								</div>
							)}
							{analysisData.simplifiedSummary && (
								<div className="rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-sky-50 p-4">
									<div className="text-sm font-medium text-indigo-900 mb-2">📋 Simplified Summary</div>
									<p className="text-sm text-indigo-900/80 leading-relaxed">{analysisData.simplifiedSummary}</p>
								</div>
							)}
						</div>
					)}
				</div>

				{/* New rich Key Terms section */}
				<KeyTermsSection analysis={analysisData} />

				{/* New: Simplified Clauses rich section */}
				<SimplifiedClausesSection analysis={analysisData} />

				{/* New Issues and Recommendations sections */}
				<IssuesRecommendationsSection analysis={analysisData} />
			</div>
		</div>
	)
}
