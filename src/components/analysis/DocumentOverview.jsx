import React from 'react'

export default function DocumentOverview({ analysis }) {
  if (!analysis) return null
  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">Document Classification & Summary</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-blue-50 p-4 rounded">
          <h3 className="text-sm font-medium text-blue-900">Document Type</h3>
          <p className="text-blue-800 text-sm mt-1">{analysis.documentType || '—'}</p>
          <small className="text-blue-700/70">e.g., Residential Lease Agreement</small>
        </div>

        <div className="bg-green-50 p-4 rounded">
          <h3 className="text-sm font-medium text-green-900">Jurisdiction</h3>
          <p className="text-green-800 text-sm mt-1">{analysis.jurisdiction || '—'}</p>
          <small className="text-green-700/70">Governing state/country laws</small>
        </div>

        <div className="bg-yellow-50 p-4 rounded">
          <h3 className="text-sm font-medium text-yellow-900">Document Length</h3>
          <p className="text-yellow-800 text-sm mt-1">{analysis.pageCount ?? '—'} pages, {analysis.wordCount ?? '—'} words</p>
          <small className="text-yellow-700/70">Complexity indicator</small>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded">
        <h3 className="text-sm font-medium text-gray-800">Executive Summary</h3>
        <p className="text-sm text-gray-700 mt-1">{analysis.executiveSummary || analysis.simplifiedSummary || '—'}</p>
      </div>
    </section>
  )
}
