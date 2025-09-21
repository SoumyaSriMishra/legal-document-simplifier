import React from 'react'
import { getRiskColor } from './utils'

export default function DetailedTermsAnalysis({ analysis }) {
  const items = analysis?.detailedTerms || []
  if (!items.length) return null
  return (
    <section className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-indigo-900 mb-4">Detailed Terms Analysis</h2>
      {items.map((term, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-gray-900">{term.title}</h3>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded text-xs ${getRiskColor(term.risk)}`}>{String(term.risk || '').toUpperCase()} RISK</span>
              {term.section && <span className="text-xs text-gray-500">Section {term.section}</span>}
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Original Legal Text:</h4>
              <div className="bg-gray-100 p-3 rounded text-sm italic">"{term.originalText}"</div>
            </div>
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Plain English Translation:</h4>
              <div className="bg-blue-50 p-3 rounded text-sm">{term.plainEnglish}</div>
            </div>
          </div>
          {term.implications && (
            <div className="mt-3">
              <h4 className="font-medium text-gray-700 mb-2">What This Means For You:</h4>
              <p className="text-sm text-gray-600">{term.implications}</p>
            </div>
          )}
          {term.warnings && (
            <div className="mt-3 bg-red-50 border border-red-200 p-3 rounded">
              <h4 className="font-medium text-red-800 mb-1">⚠️ Important Warning:</h4>
              <p className="text-sm text-red-700">{term.warnings}</p>
            </div>
          )}
          {term.recommendations && (
            <div className="mt-3 bg-green-50 border border-green-200 p-3 rounded">
              <h4 className="font-medium text-green-800 mb-1">💡 Recommendation:</h4>
              <p className="text-sm text-green-700">{term.recommendations}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  )
}
